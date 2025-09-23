import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    if (!body.question) {
      return NextResponse.json(
        { error: 'Question is required' },
        { status: 400 }
      );
    }

    const askQuestionUrl = process.env.ASK_QUESTION_URL;
    
    if (!askQuestionUrl) {
      return NextResponse.json(
        { 
          answer: 'Chat service not configured',
          success: false,
          messageId: Date.now().toString(),
          error: 'Service configuration error'
        },
        { status: 500 }
      );
    }
    
    const response = await axios.post(askQuestionUrl, {
      question: body.question
    }, {
      headers: {
        'Content-Type': 'application/json',
      },
      responseType: 'stream'
    });

    // Create a readable stream that proxies the external API's SSE stream
    const stream = new ReadableStream({
      start(controller) {
        const decoder = new TextDecoder();
        const textEncoder = new TextEncoder();
        
        response.data.on('data', (chunk: Buffer) => {
          // Forward the raw SSE data directly to the client
          const chunkStr = decoder.decode(chunk, { stream: true });
          
          // Forward the chunk as-is to the client
          const chunkBytes = textEncoder.encode(chunkStr);
          controller.enqueue(chunkBytes);
        });
        
        response.data.on('end', () => {
          controller.close();
        });
        
        response.data.on('error', (error: Error) => {
          controller.error(error);
        });
      }
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Cache-Control',
      },
    });
  } catch {
    return NextResponse.json(
      { 
        answer: 'Sorry, I\'m having trouble connecting. Please try again later.',
        success: false,
        messageId: Date.now().toString(),
        error: 'Service temporarily unavailable'
      },
      { status: 500 }
    );
  }
}
