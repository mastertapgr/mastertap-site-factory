import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  try {
    // We look at the parent directory of the factory to find sibling sites
    const rootDir = path.join(process.cwd(), '..');
    const items = fs.readdirSync(rootDir, { withFileTypes: true });
    
    const projects = items
      .filter(item => item.isDirectory() && item.name.startsWith('site-'))
      .map(item => {
        const projectPath = path.join(rootDir, item.name);
        const stats = fs.statSync(projectPath);
        
        return {
          id: item.name,
          name: item.name.replace('site-', '').replace(/-/g, ' '),
          path: projectPath,
          createdAt: stats.birthtime,
          status: 'ready'
        };
      });

    return NextResponse.json({ projects });
  } catch (error) {
    console.error('Failed to list projects:', error);
    return NextResponse.json({ projects: [], error: error.message }, { status: 500 });
  }
}
