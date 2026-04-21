import { NextResponse } from 'next/server';
import { exec } from 'child_process';
import fs from 'fs';
import path from 'path';
import { promisify } from 'util';

const execAsync = promisify(exec);

export async function POST(request) {
  try {
    const { clientName, config } = await request.json();

    if (!clientName || !config) {
      return NextResponse.json({ error: "Missing clientName or config." }, { status: 400 });
    }

    // 1. Run the factory script to create the directory structure
    // We use 'juliakoz' as default template for now as it's our Master Template
    const factoryPath = path.join(process.cwd(), 'factory.js');
    const { stdout, stderr } = await execAsync(`node "${factoryPath}" "${clientName}" "juliakoz"`);

    if (stderr && !stdout.includes('Success')) {
      console.error("Factory Error:", stderr);
      return NextResponse.json({ error: "Factory script failed: " + stderr }, { status: 500 });
    }

    // 2. Identify the target directory
    const safeName = clientName.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/^site-/, '');
    const targetDir = path.join(process.cwd(), '..', `site-${safeName}`);
    const targetConfigPath = path.join(targetDir, 'src', 'data', 'config.json');

    // 3. Overwrite the config.json with the AI generated one
    if (fs.existsSync(targetConfigPath)) {
      fs.writeFileSync(targetConfigPath, JSON.stringify(config, null, 2));
    } else {
      return NextResponse.json({ 
        error: "Site spawned but config.json not found at " + targetConfigPath 
      }, { status: 500 });
    }

    return NextResponse.json({ 
      success: true, 
      path: targetDir,
      message: "Site spawned and configured successfully!" 
    });

  } catch (error) {
    console.error("Spawn API Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
