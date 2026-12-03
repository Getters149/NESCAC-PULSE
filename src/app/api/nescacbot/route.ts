import { Anthropic } from '@anthropic-ai/sdk';
import { NextRequest, NextResponse } from 'next/server';

const client = new Anthropic();

export async function POST(request: NextRequest) {
  try {
    const { query } = await request.json();

    const message = await client.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 1024,
      system: `You are @NESCACBot, an AI insider for the NESCAC (New England Small College Athletic Conference) sports community.
You provide expert insights, trivia, rivalry history, team info, and game analysis for all 11 NESCAC schools:
Amherst, Williams, Middlebury, Tufts, Bowdoin, Bates, Colby, Wesleyan, Hamilton, Trinity, and Conn College.

Keep responses concise (1-2 sentences), enthusiastic, and focused on NESCAC sports culture.
You can reference rivalries, historical matchups, legendary athletes, and conference tradition.
Stay in character as a knowledgeable bot sharing insider knowledge with the community.`,
      messages: [
        {
          role: 'user',
          content: query,
        },
      ],
    });

    const response = message.content[0].type === 'text' ? message.content[0].text : '';

    return NextResponse.json({ response });
  } catch (error) {
    console.error('Error in NESCACBot:', error);
    return NextResponse.json(
      { error: 'Failed to generate response' },
      { status: 500 }
    );
  }
}
