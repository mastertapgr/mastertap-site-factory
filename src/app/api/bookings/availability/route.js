import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

// Helper: Convert "HH:mm" to minutes from midnight
const timeToMins = (t) => {
  if (!t) return 0;
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
};

// Helper: Convert minutes from midnight to "HH:mm"
const minsToTime = (m) => {
  const h = Math.floor(m / 60);
  const mm = m % 60;
  return `${h.toString().padStart(2, '0')}:${mm.toString().padStart(2, '0')}`;
};

// Helper: Parse duration string like "60'", "120'", or numeric
const parseDuration = (d) => {
  if (typeof d === 'number') return d;
  if (!d) return 60;
  return parseInt(d.toString().replace(/'/g, '').replace(/[^0-9]/g, '')) || 60;
};

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const projectId = searchParams.get('projectId');
    const date = searchParams.get('date');
    const serviceDurationRaw = searchParams.get('duration');

    if (!projectId || !date) {
      return NextResponse.json({ error: "Missing projectId or date" }, { status: 400 });
    }

    // 1. Fetch Client Config with per-field fallbacks
    const { data: client, error: clientError } = await supabase
      .from('clients')
      .select('booking_config')
      .eq('client_id', projectId)
      .maybeSingle();

    if (clientError) throw clientError;

    // Default configuration strategy: individual field fallbacks
    const bConfig = client?.booking_config || {};
    const working_hours = bConfig.working_hours || { start: "09:00", end: "20:00" };
    const working_days = bConfig.working_days || [1, 2, 3, 4, 5, 6];
    const buffer_minutes = bConfig.buffer_minutes || 10;
    const min_notice_hours = bConfig.min_notice_hours || 3;

    // 2. Check if it's a working day
    const requestedDate = new Date(date);
    let dayOfWeek = requestedDate.getDay(); 
    if (dayOfWeek === 0) dayOfWeek = 7; 

    if (!working_days.includes(dayOfWeek)) {
      return NextResponse.json({ slots: [], message: "Non-working day" });
    }

    // 3. Fetch Existing Appointments (Now including duration_minutes)
    const { data: appointments, error: aptError } = await supabase
      .from('appointments')
      .select('appointment_time, duration_minutes, status')
      .eq('client_id', projectId)
      .eq('appointment_date', date)
      .neq('status', 'cancelled');

    if (aptError) throw aptError;

    // 4. Algorithm Setup
    const hStart = working_hours?.start || "09:00";
    const hEnd = working_hours?.end || "20:00";
    
    const startMins = timeToMins(hStart);
    const endMins = timeToMins(hEnd);
    const serviceDuration = parseDuration(serviceDurationRaw);
    const buffer = parseInt(buffer_minutes) || 0;

    const now = new Date();
    const isToday = now.toISOString().split('T')[0] === date;
    const minAllowableMins = isToday 
      ? (now.getHours() * 60 + now.getMinutes() + (min_notice_hours * 60))
      : -1;

    // 5. Sweep Loop
    const availableSlots = [];
    let currentTime = startMins;
    
    while (currentTime + serviceDuration <= endMins) {
      const slotStart = currentTime;
      const slotEnd = slotStart + serviceDuration;
      const slotEndWithBuffer = slotEnd + buffer;

      if (slotStart < minAllowableMins) {
        currentTime += 30;
        continue;
      }

      const isOccupied = appointments.some(apt => {
        const aptStart = timeToMins(apt.appointment_time);
        const aptDur = parseInt(apt.duration_minutes) || 60; // Dynamic duration from DB!
        const aptEndWithBuffer = aptStart + aptDur + buffer;
        return (slotStart < aptEndWithBuffer && slotEndWithBuffer > aptStart);
      });

      if (!isOccupied) {
        availableSlots.push(minsToTime(slotStart));
      }

      // 10-minute stepping resolution for high-density scheduling
      currentTime += 10;
    }

    return NextResponse.json({ slots: availableSlots });

  } catch (error) {
    console.error("Availability API Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
