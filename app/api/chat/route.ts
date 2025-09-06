// app/api/chat/route.js (App Router)
// OR pages/api/chat.js (Pages Router)

import { GoogleGenAI } from "@google/genai";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { QdrantVectorStore } from "@langchain/qdrant";

import { NextResponse } from "next/server";

// Initialize Gemini client
// const genAI = new  new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});
const History = []

// For App Router (app/api/chat/route.js)
export async function POST(request) {
    try {
        const { query } = await request.json();
        console.log(query)

        if (!query) {
            return NextResponse.json(
                { error: "Query is required" }, 
                { status: 400 }
            );
        }

        // Use Google's embedding model
        const embeddings = new GoogleGenerativeAIEmbeddings({
                    model: 'text-embedding-004', // Use the newer model
                    apiKey: process.env.GEMINI_API_KEY,
                });

        // Connect to Qdrant vector store
        const vectorStore = await QdrantVectorStore.fromExistingCollection(
            embeddings,
            {
                url: process.env.QDRANT_URL || 'http://localhost:6333',
                collectionName: 'notebook'
            }
        );

        // Search for relevant chunks
        const vectorSearcher = vectorStore.asRetriever({
            k: 3
        });

        const relevantChunk = await vectorSearcher.invoke(query);

        const SYSTEM_PROMPT = `
         You are an AI assistant who helps resolving user query based on the context available to you from a PDF file with the content and page number.

         Only answer based on the available context from file only.

         Context:
         ${JSON.stringify(relevantChunk)}
        `;

        const genAI = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});

        History.push({
            role: 'user',
            parts: [{text:query}]
        })

        const response = await genAI.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: History,
            config: {
                systemInstruction: SYSTEM_PROMPT
            }
        });

        History.push({
            role: 'model',
            parts: [{text: response.text}]
        })

        return NextResponse.json({
            success: true,
            response: response.text,
            relevantChunks: relevantChunk.length,
            query: query
        });

    } catch (error) {
        console.error('Error in chat API:', error);
        return NextResponse.json(
            { 
                success: false,
                error: "Internal server error",
                message: error.message 
            }, 
            { status: 500 }
        );
    }
}

