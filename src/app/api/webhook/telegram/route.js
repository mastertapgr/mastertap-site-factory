import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

// Telegram Webhook Handler
// This endpoint receives updates from Telegram (e.g., button clicks)
export async function POST(request) {
  try {
    const body = await request.json();
    
    // TODO: Webhook callbacks (Confirm/Cancel) δεν λειτουργούν σε localhost. Χρειάζεται deploy σε Vercel ή Ngrok για testing.
    
    console.log("Telegram Webhook received:", JSON.stringify(body, null, 2));

    // Handle Callback Queries (Confirm/Cancel buttons)
    if (body.callback_query) {
      const { data, message, from } = body.callback_query;
      const callbackQueryId = body.callback_query.id;
      
      // Expected data format: "confirm_UUID" or "cancel_UUID"
      const [action, appointmentId] = data.split('_');

      if (action === 'confirm' || action === 'cancel') {
        const newStatus = action === 'confirm' ? 'confirmed' : 'cancelled';
        
        // Update appointment in DB
        const { error } = await supabase
          .from('appointments')
          .update({ status: newStatus })
          .eq('id', appointmentId);

        if (error) throw error;

        // Answer callback to remove loading state from Telegram
        const botToken = request.headers.get('x-telegram-bot-token'); // We might need a better way to get the token here
        
        // Note: In production, you would fetch the client config to get the token 
        // linked to this chat_id or projectId.
        
        return NextResponse.json({ 
          success: true, 
          message: `Appointment ${newStatus} via Telegram` 
        });
      }
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Telegram Webhook Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ message: "Telegram Webhook Endpoint is Active" });
}
