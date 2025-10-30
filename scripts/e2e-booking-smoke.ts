import axios from 'axios';

async function run() {
  const baseURL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  const api = axios.create({ baseURL, headers: { 'Content-Type': 'application/json' }});

  console.log('Fetching experiences...');
  const exps = await api.get('/api/experiences').then(r => r.data);
  if (!Array.isArray(exps) || exps.length === 0) {
    throw new Error('No experiences available');
  }
  const exp = exps[0];
  console.log('Picked experience:', exp.title, exp.id);

  console.log('Fetching experience detail...');
  const detail = await api.get(`/api/experiences/${exp.id}`).then(r => r.data);
  if (!Array.isArray(detail.slots) || detail.slots.length === 0) {
    throw new Error('No slots available');
  }
  const day = detail.slots[0];
  if (!Array.isArray(day.times) || day.times.length === 0) {
    throw new Error('No time slots for first day');
  }
  const time = day.times[0];
  console.log('Using slot date/time:', day.date, time.time);

  const slotId = time.slotId as string;
  const seatsBefore = time.seatsAvailable as number;
  console.log('Seats before:', seatsBefore);

  // Optional: validate promo (WELCOME10)
  try {
    const promo = await api.post('/api/promo/validate', { code: 'WELCOME10', experienceId: exp.id, price: exp.price }).then(r => r.data);
    console.log('Promo validation:', promo);
  } catch (e) {
    console.log('Promo validate failed (ignored for booking smoke):', (e as any).message);
  }

  console.log('Creating booking...');
  const booking = await api.post('/api/bookings', {
    experienceId: exp.id,
    slotId,
    date: day.date,
    time: time.time,
    user: {
      name: 'E2E Test User',
      email: `test_${Date.now()}@example.com`
    },
    promoCode: 'WELCOME10'
  }).then(r => r.data);

  console.log('Booking response:', booking);
  if (!booking.success) {
    throw new Error('Booking not successful');
  }

  console.log('Re-fetching experience detail to check seats...');
  const detailAfter = await api.get(`/api/experiences/${exp.id}`).then(r => r.data);
  const dayAfter = detailAfter.slots.find((d: any) => d.date === day.date);
  const timeAfter = dayAfter?.times.find((t: any) => t.slotId === slotId);
  const seatsAfter = timeAfter?.seatsAvailable;
  console.log('Seats after:', seatsAfter);

  if (typeof seatsAfter === 'number' && seatsAfter === seatsBefore - 1) {
    console.log('PASS: seats decremented correctly');
  } else {
    console.log('FAIL: seats did not decrement as expected');
    process.exitCode = 1;
  }
}

run().catch((e) => {
  console.error('E2E booking smoke failed:', e);
  process.exit(1);
});
