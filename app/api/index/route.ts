// app/api/upload/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { writeFile } from 'fs/promises';
import path from 'path';
import { DocumentIndexer } from '@/helpers/indexing';

export async function POST(request: NextRequest) {
  try {
    // Get the form data from the request
    const formData = await request.formData();
    
    // Extract the file from form data
    const file = formData.get('file') as File;
    
    if (!file) {
      return NextResponse.json(
        { error: 'No file uploaded' },
        { status: 400 }
      );
    }


    console.log('File details:', {
      name: file.name,
      size: file.size,
      type: file.type,
    });

    // Convert file to buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Define upload path (make sure this directory exists)
    const uploadDir = path.join(process.cwd(), 'public', 'uploads');
    const filePath = path.join(uploadDir, file.name);

    // Save file to filesystem
    await writeFile(filePath, buffer);

    const indexing = new DocumentIndexer({
        apiKey: process.env.GEMINI_API_KEY,
        filePath,
        fileType: file.type
    });

    await indexing.run();

    return NextResponse.json({
        ok: true,
        fileType: file.type
    })

    // You can also process the file content here
    // For example, if it's a text file:
    if (file.type === 'text/plain') {
      const textContent = buffer.toString('utf-8');
      console.log('File content:', textContent);
    }

    // Return success response
    return NextResponse.json({
      success: true,
      fileName: file.name,
      fileSize: file.size,
      fileType: file.type,
      filePath: `/uploads/${file.name}`,
      
    });

  } catch (error) {
    console.error('Error processing upload:', error);
    return NextResponse.json(
      { error: 'Failed to process upload' },
      { status: 500 }
    );
  }
}

// // Alternative: Handle multiple files
// export async function PUT(request: NextRequest) {
//   try {
//     const formData = await request.formData();
    
//     // Get all files
//     const files = formData.getAll('files') as File[];
    
//     if (files.length === 0) {
//       return NextResponse.json(
//         { error: 'No files uploaded' },
//         { status: 400 }
//       );
//     }

//     const uploadedFiles = [];

//     for (const file of files) {
//       const bytes = await file.arrayBuffer();
//       const buffer = Buffer.from(bytes);
      
//       const filePath = path.join(process.cwd(), 'public', 'uploads', file.name);
//       await writeFile(filePath, buffer);
      
//       uploadedFiles.push({
//         name: file.name,
//         size: file.size,
//         type: file.type,
//         path: `/uploads/${file.name}`
//       });
//     }

//     return NextResponse.json({
//       success: true,
//       files: uploadedFiles
//     });

//   } catch (error) {
//     console.error('Error processing multiple uploads:', error);
//     return NextResponse.json(
//       { error: 'Failed to process uploads' },
//       { status: 500 }
//     );
//   }
// }