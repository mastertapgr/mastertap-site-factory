import { NextResponse } from 'next/server';
import { exec } from 'child_process';
import { promisify } from 'util';
import fs from 'fs';
import path from 'path';

const execAsync = promisify(exec);

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ success: false, error: 'Λείπει το Project ID' }, { status: 400 });
    }

    // Χρήση απόλυτης διαδρομής για να μην υπάρχει καμία αμφιβολία
    const projectPath = path.join(process.cwd(), '..', id);

    console.log(`[FORCE DELETE] Targeting: ${projectPath}`);

    if (fs.existsSync(projectPath)) {
      // Στα Windows, η rmdir /s /q είναι η πιο ισχυρή εντολή. 
      // Την τρέχουμε μέσω cmd /c για να έχουμε πλήρη δικαιώματα κέλυφος.
      try {
        await execAsync(`cmd /c rmdir /s /q "${projectPath}"`);
        
        // Έλεγχος αν όντως σβήστηκε
        if (fs.existsSync(projectPath)) {
          // Αν υπάρχει ακόμα, δοκιμάζουμε τη μέθοδο του Node ως fallback
          fs.rmSync(projectPath, { recursive: true, force: true });
        }

        return NextResponse.json({ success: true });
      } catch (cmdError) {
        // Αν αποτύχει η rmdir, δοκιμάζουμε το fs.rmSync
        fs.rmSync(projectPath, { recursive: true, force: true });
        return NextResponse.json({ success: true });
      }
    } else {
      return NextResponse.json({ success: false, error: 'Ο φάκελος δεν βρέθηκε.' }, { status: 404 });
    }
  } catch (error) {
    console.error(`[DELETE ERROR]`, error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
