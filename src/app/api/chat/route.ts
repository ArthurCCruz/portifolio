import { NextRequest, NextResponse } from 'next/server';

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
    
    const response = await fetch(askQuestionUrl!, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ question: body.question }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    
    return NextResponse.json(data);
  } catch (error) {
    console.error('Chat API error:', error);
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
