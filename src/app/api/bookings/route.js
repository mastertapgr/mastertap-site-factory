import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

// GET: Check availability or list bookings
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const projectId = searchParams.get('projectId');
  const date = searchParams.get('date');

  if (!projectId) {
    return NextResponse.json({ error: "Missing projectId" }, { status: 400 });
  }

  try {
    let query = supabase
      .from('appointments')
      .select('*')
      .eq('client_id', projectId);

    if (date) {
      query = query.eq('appointment_date', date);
    }

    const { data, error } = await query;

    if (error) throw error;

    return NextResponse.json(data);
  } catch (error) {
    console.error("Booking GET Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST: Create a new booking
export async function POST(request) {
  try {
    const body = await request.json();
    const { 
      projectId, 
      customerName, 
      customerPhone, 
      serviceName, 
      durationMinutes,
      date, 
      time,
      lang = 'el' 
    } = body;

    if (!projectId || !customerPhone || !date || !time) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // 1. Ensure Client exists in DB (Fetch or Create Default)
    let { data: client, error: clientError } = await supabase
      .from('clients')
      .select('*')
      .eq('client_id', projectId)
      .maybeSingle();

    if (!client) {
      // Auto-configure client if missing with defaults
      const { data: newClient, error: createError } = await supabase
        .from('clients')
        .insert([{ 
          client_id: projectId, 
          name: projectId,
          booking_config: { buffer_minutes: 10, min_notice_hours: 3, manual_mode: true }
        }])
        .select()
        .single();
      
      if (createError) throw createError;
      client = newClient;
    }

    const isManual = client.booking_config?.manual_mode !== false; // Default to true if not specified

    // 2. Insert Appointment
    const { data: appointment, error: insertError } = await supabase
      .from('appointments')
      .insert([
        {
          client_id: projectId,
          customer_name: customerName,
          customer_phone: customerPhone,
          service_name: serviceName,
          duration_minutes: durationMinutes || 60,
          appointment_date: date,
          appointment_time: time,
          status: isManual ? 'pending' : 'confirmed'
        }
      ])
      .select()
      .single();

    if (insertError) throw insertError;

    // 3. Trigger Telegram Notification
    if (client.telegram_token && client.telegram_chat_id) {
      try {
        const labels = {
          el: {
            pending: "ΕΚΚΡΕΜΕΙ ΕΠΙΒΕΒΑΙΩΣΗ",
            confirmed: "ΕΠΙΒΕΒΑΙΩΜΕΝΟ",
            customer: "👤 Πελάτης",
            phone: "📞 Τηλέφωνο",
            service: "🛠️ Υπηρεσία",
            date: "📅 Ημερομηνία",
            time: "⏰ Ώρα",
            prompt: "Παρακαλώ επιλέξτε αν θα επιβεβαιώσετε ή όχι το ραντεβού.",
            btnConfirm: "✅ ΕΠΙΒΕΒΑΙΩΣΗ",
            btnCancel: "❌ ΑΚΥΡΩΣΗ"
          },
          en: {
            pending: "PENDING CONFIRMATION",
            confirmed: "CONFIRMED",
            customer: "👤 Customer",
            phone: "📞 Phone",
            service: "🛠️ Service",
            date: "📅 Date",
            time: "⏰ Time",
            prompt: "Please choose whether to confirm or not.",
            btnConfirm: "✅ CONFIRM",
            btnCancel: "❌ CANCEL"
          },
          uk: {
            pending: "ОЧІКУЄ ПІДТВЕРДЖЕННЯ",
            confirmed: "ПІДТВЕРДЖЕНО",
            customer: "👤 Кλίєнт",
            phone: "📞 Телефон",
            service: "🛠️ Послуга",
            date: "📅 Дата",
            time: "⏰ Час",
            prompt: "Будь ласка, виберіть, підтверджувати запис чи ні.",
            btnConfirm: "✅ ПІДТВЕРДИТИ",
            btnCancel: "❌ СКАСУВАТИ"
          }
        };

        const notificationLang = client.booking_config?.notification_language || 'el';
        const t = labels[notificationLang] || labels.el;
        const statusEmoji = isManual ? "⏳" : "✅";
        const statusText = isManual ? t.pending : t.confirmed;
        
        const messageText = `🔔 **${statusText} ${statusEmoji}**
        
${t.customer}: ${customerName}
${t.phone}: ${customerPhone}
${t.service}: ${serviceName} (${durationMinutes}')
${t.date}: ${date}
${t.time}: ${time}

${isManual ? t.prompt : ""}`;

        const payload = {
          chat_id: client.telegram_chat_id,
          text: messageText,
          parse_mode: 'Markdown'
        };

        if (isManual) {
          payload.reply_markup = {
            inline_keyboard: [
              [
                { text: t.btnConfirm, callback_data: `confirm_${appointment.id}` },
                { text: t.btnCancel, callback_data: `cancel_${appointment.id}` }
              ]
            ]
          };
        }

        await fetch(`https://api.telegram.org/bot${client.telegram_token}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } catch (tgError) {
        console.error("Telegram Notify Error:", tgError);
      }
    }

    // 4. Return localized success message (RESTORE: use customer's 'lang' from body)
    const messages = {
      el: {
        pending: "Το αίτημά σας στάλθηκε! Αναμένετε επιβεβαίωση.",
        confirmed: "Το ραντεβού σας επιβεβαιώθηκε!"
      },
      en: {
        pending: "Your request has been sent! Please wait for confirmation.",
        confirmed: "Your appointment is confirmed!"
      },
      uk: {
        pending: "Ваш запит надіслано! Будь ласка, зачекайте підтвердження.",
        confirmed: "Ваш запис підтверджено!"
      }
    };

    const displayMessage = messages[lang]?.[isManual ? 'pending' : 'confirmed'] || messages.el[isManual ? 'pending' : 'confirmed'];

    return NextResponse.json({ 
      success: true, 
      appointment,
      message: displayMessage
    });

  } catch (error) {
    console.error("Booking POST Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
