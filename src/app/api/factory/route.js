import { NextResponse } from 'next/server';
import { exec } from 'child_process';
import path from 'path';
import util from 'util';

const execPromise = util.promisify(exec);

export async function POST(request) {
  try {
    const { clientName, template } = await request.json();
    
    if (!clientName) {
      return NextResponse.json({ error: 'Client name is required' }, { status: 400 });
    }

    const factoryScript = path.join(process.cwd(), 'factory.js');
    
    // Execute the factory script
    console.log(`Executing factory: node ${factoryScript} "${clientName}" "${template}"`);
    
    const { stdout, stderr } = await execPromise(`node "${factoryScript}" "${clientName}" "${template}"`);

    if (stderr && !stdout) {
      return NextResponse.json({ error: stderr }, { status: 500 });
    }

    return NextResponse.json({ 
      success: true, 
      message: 'Site generated successfully',
      output: stdout 
    });

  } catch (error) {
    console.error('Factory execution error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
