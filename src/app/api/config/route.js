import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const project = searchParams.get('project');
  
  // Default base directory is the current folder. 
  // If project is specified, we look for it in the sibling directory.
  const localDemos = {
    'juliakoz': 'juliakoz.json',
    'luxe_config': 'luxe_config.json',
    'medicare_config': 'medicare_config.json',
    'techpro_config': 'techpro_config.json'
  };
  
  const isLocalDemo = localDemos[project];
  const baseDir = (project && !isLocalDemo) ? path.join(process.cwd(), '..', project) : process.cwd();
  
  const filePath = isLocalDemo 
    ? path.join(baseDir, 'src', 'data', localDemos[project])
    : path.join(baseDir, 'src', 'data', 'config.json');
  
  // Safety check: If the project config doesn't exist, fallback to local default
  let targetPath = filePath;
  if (!fs.existsSync(filePath)) {
    targetPath = path.join(process.cwd(), 'src', 'data', 'config.json');
  }

  const fileData = fs.readFileSync(targetPath, 'utf8');
  return NextResponse.json(JSON.parse(fileData));
}

export async function POST(request) {
  try {
    const data = await request.json();
    const { searchParams } = new URL(request.url);
    const project = searchParams.get('project');

    const localDemos = {
      'juliakoz': 'juliakoz.json',
      'luxe_config': 'luxe_config.json',
      'medicare_config': 'medicare_config.json',
      'techpro_config': 'techpro_config.json'
    };
    
    const isLocalDemo = localDemos[project];
    const baseDir = (project && !isLocalDemo) ? path.join(process.cwd(), '..', project) : process.cwd();
    
    const filePath = isLocalDemo 
      ? path.join(baseDir, 'src', 'data', localDemos[project])
      : path.join(baseDir, 'src', 'data', 'config.json');
    
    // Ensure directory exists (basic safety)
    if (project && !isLocalDemo && !fs.existsSync(baseDir)) {
       throw new Error(`Project directory ${project} not found.`);
    }

    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
