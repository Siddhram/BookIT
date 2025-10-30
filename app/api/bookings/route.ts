import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { CreateBookingSchema } from '@/lib/validations';
import { Prisma } from '@prisma/client';

/**
 * POST /api/bookings
 * Creates a new booking with transaction to prevent double-booking
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Validate input
    const validatedInput = CreateBookingSchema.parse(body);
    const { experienceId, slotId, date, time, user, promoCode } = validatedInput;

    // Use transaction to prevent race conditions
    const result = await prisma.$transaction(async (tx) => {
      // 1. Lock and check slot availability
      const slot = await tx.slot.findUnique({
        where: { id: slotId },
        include: {
          experience: true,
        },
      });

      if (!slot) {
        throw new Error('Slot not found');
      }

      if (slot.seatsAvailable <= 0) {
        throw new Error('No seats available for this slot');
      }

      if (!slot.isActive) {
        throw new Error('This slot is no longer available');
      }

      // 2. Verify slot matches the request
      const slotDate = slot.date.toISOString().split('T')[0];
      if (slotDate !== date || slot.time !== time) {
        throw new Error('Slot details do not match');
      }

      // 3. Validate promo code if provided
      let discount = 0;
      let promoCodeValue = null;
      
      if (promoCode) {
        const promo = await tx.promoCode.findUnique({
          where: { code: promoCode },
        });

        if (!promo || !promo.isActive) {
          throw new Error('Invalid promo code');
        }

        if (promo.validUntil && promo.validUntil < new Date()) {
          throw new Error('Promo code has expired');
        }

        if (promo.maxUses && promo.usedCount >= promo.maxUses) {
          throw new Error('Promo code usage limit reached');
        }

        if (promo.minPurchase && slot.experience.price < promo.minPurchase) {
          throw new Error(`Minimum purchase of $${promo.minPurchase} required for this promo`);
        }

        // Calculate discount
        if (promo.type === 'PERCENT') {
          discount = (slot.experience.price * promo.value) / 100;
        } else {
          discount = Math.min(promo.value, slot.experience.price);
        }

        promoCodeValue = promoCode;

        // Update promo usage count
        await tx.promoCode.update({
          where: { id: promo.id },
          data: { usedCount: { increment: 1 } },
        });
      }

      const finalPrice = slot.experience.price - discount;

      // 4. Create or find user contact
      let userContact = await tx.userContact.findFirst({
        where: { email: user.email },
      });

      if (!userContact) {
        userContact = await tx.userContact.create({
          data: {
            name: user.name,
            email: user.email,
            phone: user.phone || null,
          },
        });
      }

      // 5. Create booking
      const booking = await tx.booking.create({
        data: {
          experienceId,
          slotId,
          userContactId: userContact.id,
          date: new Date(date),
          time,
          status: 'CONFIRMED',
          promoCode: promoCodeValue,
          discount,
          finalPrice,
        },
      });

      // 6. Decrement slot availability
      await tx.slot.update({
        where: { id: slotId },
        data: {
          seatsAvailable: {
            decrement: 1,
          },
        },
      });

      return {
        booking,
        experience: slot.experience,
        userContact,
      };
    }, {
      isolationLevel: Prisma.TransactionIsolationLevel.Serializable,
      timeout: 10000,
    });

    return NextResponse.json({
      success: true,
      bookingId: result.booking.id,
      bookingNumber: result.booking.bookingNumber,
      details: {
        experience: result.experience.title,
        date,
        time,
        user: {
          name: result.userContact.name,
          email: result.userContact.email,
          phone: result.userContact.phone || undefined,
        },
        finalPrice: result.booking.finalPrice,
        discount: result.booking.discount,
      },
    });
  } catch (error) {
    console.error('Booking error:', error);
    
    const errorMessage = error instanceof Error ? error.message : 'Failed to create booking';
    
    return NextResponse.json(
      {
        success: false,
        error: errorMessage,
      },
      { status: 400 }
    );
  }
}
