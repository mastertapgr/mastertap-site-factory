import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  const filePath = path.join(process.cwd(), 'src', 'data', 'chatbot-rules.json');
  const fileData = fs.readFileSync(filePath, 'utf8');
  return NextResponse.json(JSON.parse(fileData));
}

export async function POST(request) {
  const data = await request.json();
  const filePath = path.join(process.cwd(), 'src', 'data', 'chatbot-rules.json');
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  return NextResponse.json({ success: true });
}
