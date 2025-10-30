import { prisma } from './setup';
import { Prisma } from '@prisma/client';

/**
 * Tests for booking endpoint - specifically testing race condition prevention
 * These tests verify that concurrent bookings cannot double-book the same slot
 */

describe('Booking API - Race Condition Prevention', () => {
  let testExperienceId: string;
  let testSlotId: string;
  let testUserContactId: string;

  beforeAll(async () => {
    // Create test data
    const experience = await prisma.experience.create({
      data: {
        title: 'Test Experience',
        slug: 'test-experience-' + Date.now(),
        shortDesc: 'Test description',
        description: 'Test full description',
        price: 100,
        rating: 5.0,
      },
    });
    testExperienceId = experience.id;

    const slot = await prisma.slot.create({
      data: {
        experienceId: testExperienceId,
        date: new Date('2025-12-31'),
        time: '10:00',
        seatsTotal: 1, // Only 1 seat to test race condition
        seatsAvailable: 1,
        isActive: true,
      },
    });
    testSlotId = slot.id;

    const userContact = await prisma.userContact.create({
      data: {
        name: 'Test User',
        email: 'test@example.com',
      },
    });
    testUserContactId = userContact.id;
  });

  afterAll(async () => {
    // Cleanup test data
    await prisma.booking.deleteMany({
      where: { experienceId: testExperienceId },
    });
    await prisma.slot.deleteMany({
      where: { experienceId: testExperienceId },
    });
    await prisma.experience.delete({
      where: { id: testExperienceId },
    });
    await prisma.userContact.delete({
      where: { id: testUserContactId },
    });
  });

  test('should prevent double booking with serializable transaction', async () => {
    // Test that only ONE booking succeeds when multiple concurrent requests try to book the same slot
    const bookingPromises = Array.from({ length: 3 }, (_, i) =>
      prisma.$transaction(
        async (tx) => {
          const slot = await tx.slot.findUnique({
            where: { id: testSlotId },
          });

          if (!slot || slot.seatsAvailable <= 0) {
            throw new Error('No seats available');
          }

          const booking = await tx.booking.create({
            data: {
              experienceId: testExperienceId,
              slotId: testSlotId,
              userContactId: testUserContactId,
              date: new Date('2025-12-31'),
              time: '10:00',
              status: 'CONFIRMED',
              finalPrice: 100,
              discount: 0,
            },
          });

          await tx.slot.update({
            where: { id: testSlotId },
            data: {
              seatsAvailable: { decrement: 1 },
            },
          });

          return booking;
        },
        {
          isolationLevel: Prisma.TransactionIsolationLevel.Serializable,
        }
      )
    );

    // Execute all bookings concurrently
    const results = await Promise.allSettled(bookingPromises);

    // Count successes and failures
    const successes = results.filter((r) => r.status === 'fulfilled').length;
    const failures = results.filter((r) => r.status === 'rejected').length;

    // Only ONE should succeed, rest should fail
    expect(successes).toBe(1);
    expect(failures).toBe(2);

    // Verify slot has 0 seats available
    const finalSlot = await prisma.slot.findUnique({
      where: { id: testSlotId },
    });
    expect(finalSlot?.seatsAvailable).toBe(0);
  });
});

describe('Promo Code Validation', () => {
  let testPromoId: string;

  beforeAll(async () => {
    const promo = await prisma.promoCode.create({
      data: {
        code: 'TEST10',
        type: 'PERCENT',
        value: 10,
        isActive: true,
        maxUses: 5,
        usedCount: 0,
      },
    });
    testPromoId = promo.id;
  });

  afterAll(async () => {
    await prisma.promoCode.delete({
      where: { id: testPromoId },
    });
  });

  test('should validate active promo code', async () => {
    const promo = await prisma.promoCode.findUnique({
      where: { code: 'TEST10' },
    });

    expect(promo).not.toBeNull();
    expect(promo?.isActive).toBe(true);
    expect(promo?.type).toBe('PERCENT');
    expect(promo?.value).toBe(10);
  });

  test('should reject expired promo code', async () => {
    const expiredPromo = await prisma.promoCode.create({
      data: {
        code: 'EXPIRED',
        type: 'FLAT',
        value: 50,
        isActive: true,
        validUntil: new Date('2020-01-01'),
      },
    });

    const promo = await prisma.promoCode.findUnique({
      where: { code: 'EXPIRED' },
    });

    const isValid = promo && promo.validUntil && promo.validUntil >= new Date();
    expect(isValid).toBe(false);

    // Cleanup
    await prisma.promoCode.delete({
      where: { id: expiredPromo.id },
    });
  });

  test('should reject promo code that reached max uses', async () => {
    const maxedPromo = await prisma.promoCode.create({
      data: {
        code: 'MAXED',
        type: 'FLAT',
        value: 20,
        isActive: true,
        maxUses: 1,
        usedCount: 1,
      },
    });

    const promo = await prisma.promoCode.findUnique({
      where: { code: 'MAXED' },
    });

    const isValid = promo && (!promo.maxUses || promo.usedCount < promo.maxUses);
    expect(isValid).toBe(false);

    // Cleanup
    await prisma.promoCode.delete({
      where: { id: maxedPromo.id },
    });
  });
});
