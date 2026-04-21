async function runComprehensiveTest() {
  const projectId = 'site-juliakoz-beauty-studio';
  const testDate = '2026-05-20'; // Future date to avoid conflicts
  
  console.log(`--- STARTING 100% RELIABILITY TEST ---`);

  // Step 1: Initial Availability Check
  console.log(`1. Checking initial availability for 30m service...`);
  const res1 = await fetch(`http://localhost:3000/api/bookings/availability?projectId=${projectId}&date=${testDate}&duration=30`);
  const data1 = await res1.json();
  const initialSlots = data1.slots || [];
  console.log(`   Found ${initialSlots.length} initial slots. (First: ${initialSlots[0]})`);

  if (!initialSlots.includes("09:00")) {
    console.warn("   ⚠️ 09:00 not found in initial slots. Working hours might differ.");
  }

  // Step 2: Create a 30m booking at 09:00
  console.log(`2. Simulating a 30m Lash Lift booking at 09:00...`);
  const bookingRes = await fetch(`http://localhost:3000/api/bookings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      projectId,
      customerName: "Test Robot",
      customerPhone: "1234567890",
      serviceName: "Lash Lift (Test)",
      durationMinutes: 30,
      date: testDate,
      time: "09:00",
      lang: 'el'
    })
  });
  const bookingData = await bookingRes.json();
  console.log(`   Booking Result: ${bookingData.success ? "SUCCESS" : "FAILED"}`);

  // Step 3: Check availability again to verify 10m density
  console.log(`3. Re-checking availability. Will 09:40 be available? (30m + 10m buffer)`);
  const res2 = await fetch(`http://localhost:3000/api/bookings/availability?projectId=${projectId}&date=${testDate}&duration=30`);
  const data2 = await res2.json();
  const postSlots = data2.slots || [];

  if (postSlots.includes("09:40")) {
    console.log("   ✅ SUCCESS: 09:40 is available! The 10-minute resolution works.");
  } else {
    console.log("   ❌ FAILURE: 09:40 missing. Slots found near it:", postSlots.filter(s => s.startsWith("09:") || s.startsWith("10:")));
  }

  console.log(`--- TEST COMPLETE ---`);
}

runComprehensiveTest();
