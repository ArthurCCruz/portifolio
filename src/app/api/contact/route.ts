import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate required fields
    if (!body.name || !body.email || !body.message) {
      return NextResponse.json({
        success: false,
        error: 'All fields are required',
        details: [
          !body.name && 'Name is required',
          !body.email && 'Email is required',
          !body.message && 'Message is required'
        ].filter(Boolean)
      }, { status: 400 });
    }

    const sendContactMessageUrl = process.env.SEND_CONTACT_MESSAGE_URL;
    
    if (!sendContactMessageUrl) {
      return NextResponse.json({
        success: false,
        error: 'Contact service not configured'
      }, { status: 500 });
    }

    const response = await fetch(sendContactMessageUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: body.name,
        email: body.email,
        message: body.message,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      // Return the error response from the API
      return NextResponse.json(data, { status: response.status });
    }
    
    return NextResponse.json(data);
  } catch (error) {
    console.error('Contact API error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to send message. Please try again later.'
    }, { status: 500 });
  }
}
