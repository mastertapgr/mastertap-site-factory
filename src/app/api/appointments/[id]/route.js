import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

// PATCH: Update appointment status (Confirm/Cancel)
export async function PATCH(request, { params }) {
  // Await params for compatibility with modern Next.js
  const { id } = await params;
  
  if (!id || id === 'undefined') {
    return NextResponse.json({ error: "Invalid ID (undefined)" }, { status: 400 });
  }

  try {
    const body = await request.json();
    const { status } = body;

    if (!status || !['confirmed', 'cancelled', 'pending'].includes(status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }

    const { data: appointment, error } = await supabase
      .from('appointments')
      .update({ status })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      if (error.code === 'PGRST116') return NextResponse.json({ error: "Appointment not found" }, { status: 404 });
      throw error;
    }

    // Optional notification log
    if (status === 'confirmed' || status === 'cancelled') {
       console.log('[NOTIFICATION] Status: ' + status + ' for ' + appointment.customer_phone);
    }

    return NextResponse.json({ 
      success: true, 
      appointment,
      message: 'Updated successfully'
    });

  } catch (error) {
    console.error("PATCH Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// GET: Fetch single appointment
export async function GET(request, { params }) {
  const { id } = await params;
  try {
    const { data: appointment, error } = await supabase
      .from('appointments')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return NextResponse.json(appointment);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// DELETE: Permanently remove appointment
export async function DELETE(request, { params }) {
  const { id } = await params;
  if (!id || id === 'undefined') return NextResponse.json({ error: "Invalid ID" }, { status: 400 });

  try {
    const { error } = await supabase
      .from('appointments')
      .delete()
      .eq('id', id);

    if (error) throw error;

    return NextResponse.json({ success: true, message: 'Appointment deleted permanently' });
  } catch (error) {
    console.error("Delete Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
