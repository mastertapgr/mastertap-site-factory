import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

// GET: Fetch client configuration
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const projectId = searchParams.get('projectId');

  if (!projectId) {
    return NextResponse.json({ error: "Missing projectId" }, { status: 400 });
  }

  try {
    const { data, error } = await supabase
      .from('clients')
      .select('*')
      .eq('client_id', projectId)
      .maybeSingle();

    if (error) throw error;
    return NextResponse.json(data || {});
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST/PUT: Update client configuration (Telegram tokens, manual_mode, etc)
export async function POST(request) {
  try {
    const body = await request.json();
    const { 
      projectId, 
      telegram_token, 
      telegram_chat_id, 
      booking_config 
    } = body;

    console.log('=== DEBUG ===');
    console.log('projectId:', projectId);
    console.log('booking_config received:', JSON.stringify(booking_config, null, 2));
    console.log('=============');

    if (!projectId) {
      return NextResponse.json({ error: "Missing projectId" }, { status: 400 });
    }

    const { data, error } = await supabase
      .from('clients')
      .upsert({ 
        client_id: projectId,
        telegram_token,
        telegram_chat_id,
        booking_config
      }, { onConflict: 'client_id' })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Client Config Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
