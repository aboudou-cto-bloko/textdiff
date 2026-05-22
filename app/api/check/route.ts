import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const { text } = await request.json();

  if (!text || typeof text !== 'string' || text.trim().length === 0) {
    return NextResponse.json({ matches: [] });
  }

  const res = await fetch('https://api.languagetool.org/v2/check', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ text, language: 'fr' }),
  });

  if (!res.ok) {
    return NextResponse.json({ error: 'LanguageTool API error' }, { status: 502 });
  }

  const data = await res.json();
  return NextResponse.json(data);
}
