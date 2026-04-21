import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  try {
    const uploadDir = path.join(process.cwd(), 'public', 'uploads');
    
    // Ensure directory exists
    if (!fs.existsSync(uploadDir)) {
      return NextResponse.json([]);
    }

    const files = fs.readdirSync(uploadDir);
    
    // Support image extensions primarily
    const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg'];
    const mediaFiles = files
      .filter(f => imageExtensions.includes(path.extname(f).toLowerCase()))
      .map(f => ({
        name: f,
        url: `/uploads/${f}`,
        size: fs.statSync(path.join(uploadDir, f)).size
      }))
      .sort((a, b) => b.name.localeCompare(a.name)); // Newest-ish first

    return NextResponse.json(mediaFiles);

  } catch (error) {
    console.error("Media Fetch Error:", error);
    return NextResponse.json({ error: "Failed to fetch media library." }, { status: 500 });
  }
}
