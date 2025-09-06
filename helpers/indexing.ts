// import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
// import { Document as LangchainDocument } from "@langchain/core/documents";
// import { OpenAIEmbeddings } from "@langchain/openai";
// import { QdrantVectorStore } from "@langchain/qdrant";
// import { error } from "console";
// import {promises as fs} from "node:fs"
// import { GoogleGenerativeAIEmbeddings } from '@langchain/google-genai'
// import { TaskType } from '@google/generative-ai'

// interface IndexingProps {
//     apiKey: string;
//     filePath: string;
//     fileType: string;
//     textContent: string;
// }

// export class DocumentIndexer {
//     private apiKey: string;
//     private filePath: string;
//     private fileType: string;
//     private textContent: string;

//     constructor({ apiKey, filePath, fileType, textContent}: IndexingProps) {
//         this.apiKey = apiKey;
//         this.filePath = filePath;
//         this.fileType = fileType;
//         this.textContent = textContent
//     }

//     // main entry
//     public async run() {
//         const docs = await this.loadDocuments();

//         // const embeddings = new OpenAIEmbeddings({
//         //     apiKey: this.apiKey,
//         //     model: 'text-embedding-3-large'
//         // })

//         const embeddings = new GoogleGenerativeAIEmbeddings({
//     model: 'gemini-embedding-001',
//     taskType: TaskType.RETRIEVAL_DOCUMENT,
//     apiKey: this.apiKey
//   })

//         const vectorStore = await QdrantVectorStore.fromDocuments(docs, embeddings, {
//             url: process.env.QDRANT_URL,
//             apiKey: process.env.QDRANT_API_KEY,
//             collectionName: "notebook",
//         });


//         // cleanup uploaded file if exists
//         if(this.filePath) {
//             await fs.unlink(this.filePath).catch(() => {});
//         }

//         return vectorStore;
//     }

//     private async loadDocuments(): Promise<Document[]> {
//         // raw text indexing (e.g., Crawled websites)

//         if(this.textContent) {
//             return [new LangchainDocument({ pageContent: this.textContent})];
//         }

//         if (!this.filePath || !this.fileType) {
//             throw new Error("❌ Either textContent or filePath + fileType must be provided");
//         }

//         switch (this.fileType) {
//             case "application/pdf":
//                 return this.loadPDF();

//             default:
//                 throw new error(`Unsupported file type: ${this.fileType}`);
//         }
//     }


//     /** ---- PDF --- */
//     private async loadPDF() {
//         return await new PDFLoader(this.filePath!).load();
//     }
// }

















import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { Document as LangchainDocument } from "@langchain/core/documents";
import { OpenAIEmbeddings } from "@langchain/openai";
import { QdrantVectorStore } from "@langchain/qdrant";
import { error } from "console";
import {promises as fs} from "node:fs"
import { GoogleGenerativeAIEmbeddings } from '@langchain/google-genai'
import { TaskType } from '@google/generative-ai'

interface IndexingProps {
    apiKey: string;
    filePath: string;
    fileType: string;
    textContent: string;
}

export class DocumentIndexer {
    private apiKey: string;
    private filePath: string;
    private fileType: string;
    private textContent: string;

    constructor({ apiKey, filePath, fileType, textContent}: IndexingProps) {
        this.apiKey = apiKey;
        this.filePath = filePath;
        this.fileType = fileType;
        this.textContent = textContent
    }

    // main entry
    public async run() {
        const docs = await this.loadDocuments();

        // Validate that we have documents
        if (!docs || docs.length === 0) {
            throw new Error("❌ No documents loaded");
        }

        // Validate document content
        const validDocs = docs.filter(doc => doc.pageContent && doc.pageContent.trim().length > 0);
        if (validDocs.length === 0) {
            throw new Error("❌ No valid document content found");
        }

        console.log(`📄 Processing ${validDocs.length} documents`);

        // Use Google Gemini embeddings
        const embeddings = await this.createGoogleEmbeddings();

        try {
            // Test embeddings with a small sample first
            console.log("🧪 Testing embeddings...");
            const testText = validDocs[0].pageContent.substring(0, 100);
            const testEmbedding = await embeddings.embedQuery(testText);
            
            if (!testEmbedding || testEmbedding.length === 0) {
                throw new Error("❌ Embeddings test failed - received empty vector");
            }
            
            console.log(`✅ Embeddings working - dimension: ${testEmbedding.length}`);

            const vectorStore = await QdrantVectorStore.fromDocuments(validDocs, embeddings, {
                url: process.env.QDRANT_URL,
                apiKey: process.env.QDRANT_API_KEY,
                collectionName: "notebook",
            });

            console.log("✅ Vector store created successfully");

            // cleanup uploaded file if exists
            if(this.filePath) {
                await fs.unlink(this.filePath).catch(() => {});
            }

            return vectorStore;

        } catch (embeddingError) {
            console.error("❌ Embedding error:", embeddingError);
            
            // If Google embeddings fail, provide specific guidance
            console.error("❌ Google Gemini embeddings failed");
            console.error("🔧 Please check:");
            console.error("   - Your Google API key is valid and has Generative AI API enabled");
            console.error("   - The API key has proper permissions for embeddings");
            console.error("   - Your internet connection is stable");
            
            throw embeddingError;
        }
    }

    private async createGoogleEmbeddings() {
        // Validate API key
        if (!this.apiKey || this.apiKey.trim().length === 0) {
            throw new Error("❌ Google API key is required");
        }

        return new GoogleGenerativeAIEmbeddings({
            model: 'text-embedding-004', // Use the newer model
            taskType: TaskType.RETRIEVAL_DOCUMENT,
            apiKey: this.apiKey,
        });
    }

    private async runWithOpenAI(docs: LangchainDocument[]) {
        const openaiEmbeddings = new OpenAIEmbeddings({
            apiKey: process.env.OPENAI_API_KEY || this.apiKey,
            model: 'text-embedding-3-large'
        });

        const vectorStore = await QdrantVectorStore.fromDocuments(docs, openaiEmbeddings, {
            url: process.env.QDRANT_URL,
            apiKey: process.env.QDRANT_API_KEY,
            collectionName: "notebook",
        });

        // cleanup uploaded file if exists
        if(this.filePath) {
            await fs.unlink(this.filePath).catch(() => {});
        }

        return vectorStore;
    }

    private async loadDocuments(): Promise<LangchainDocument[]> {
        // raw text indexing (e.g., Crawled websites)
        if(this.textContent) {
            // Ensure text content is not empty
            const trimmedContent = this.textContent.trim();
            if (trimmedContent.length === 0) {
                throw new Error("❌ Text content is empty");
            }
            
            // Split large text content into smaller chunks if needed
            const maxChunkSize = 8000; // Adjust based on your needs
            const chunks: LangchainDocument[] = [];
            
            if (trimmedContent.length > maxChunkSize) {
                const numChunks = Math.ceil(trimmedContent.length / maxChunkSize);
                for (let i = 0; i < numChunks; i++) {
                    const start = i * maxChunkSize;
                    const end = Math.min(start + maxChunkSize, trimmedContent.length);
                    const chunk = trimmedContent.substring(start, end);
                    chunks.push(new LangchainDocument({ 
                        pageContent: chunk,
                        metadata: { chunkIndex: i, totalChunks: numChunks }
                    }));
                }
                return chunks;
            }
            
            return [new LangchainDocument({ pageContent: trimmedContent })];
        }

        if (!this.filePath || !this.fileType) {
            throw new Error("❌ Either textContent or filePath + fileType must be provided");
        }

        // Validate file exists
        try {
            await fs.access(this.filePath);
        } catch {
            throw new Error(`❌ File not found: ${this.filePath}`);
        }

        switch (this.fileType) {
            case "application/pdf":
                return this.loadPDF();

            default:
                throw new Error(`❌ Unsupported file type: ${this.fileType}`);
        }
    }

    /** ---- PDF --- */
    private async loadPDF() {
        try {
            const loader = new PDFLoader(this.filePath!);
            const docs = await loader.load();
            
            if (!docs || docs.length === 0) {
                throw new Error("❌ Failed to load PDF - no content extracted");
            }

            // Filter out empty pages
            const validDocs = docs.filter(doc => 
                doc.pageContent && doc.pageContent.trim().length > 0
            );

            if (validDocs.length === 0) {
                throw new Error("❌ PDF contains no readable text content");
            }

            console.log(`📄 Loaded ${validDocs.length} pages from PDF`);
            return validDocs;
            
        } catch (pdfError) {
            console.error("❌ PDF loading error:", pdfError);
            throw new Error(`❌ Failed to load PDF: ${pdfError.message}`);
        }
    }
}