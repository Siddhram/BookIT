import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ValidatePromoSchema } from '@/lib/validations';

/**
 * POST /api/promo/validate
 * Validates promo code and returns discount information
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validatedInput = ValidatePromoSchema.parse(body);
    const { code, price } = validatedInput;

    const promo = await prisma.promoCode.findUnique({
      where: { code: code.toUpperCase() },
    });

    if (!promo) {
      return NextResponse.json({
        valid: false,
        message: 'Invalid promo code',
      });
    }

    if (!promo.isActive) {
      return NextResponse.json({
        valid: false,
        message: 'This promo code is no longer active',
      });
    }

    if (promo.validUntil && promo.validUntil < new Date()) {
      return NextResponse.json({
        valid: false,
        message: 'This promo code has expired',
      });
    }

    if (promo.maxUses && promo.usedCount >= promo.maxUses) {
      return NextResponse.json({
        valid: false,
        message: 'This promo code has reached its usage limit',
      });
    }

    if (price && promo.minPurchase && price < promo.minPurchase) {
      return NextResponse.json({
        valid: false,
        message: `Minimum purchase of $${promo.minPurchase.toFixed(2)} required`,
      });
    }

    // Calculate discount if price provided
    let discount = 0;
    if (price) {
      if (promo.type === 'PERCENT') {
        discount = (price * promo.value) / 100;
      } else {
        discount = Math.min(promo.value, price);
      }
    }

    return NextResponse.json({
      valid: true,
      type: promo.type,
      value: promo.value,
      discount: discount > 0 ? discount : undefined,
      message: promo.type === 'PERCENT' 
        ? `${promo.value}% discount applied!` 
        : `$${promo.value} discount applied!`,
    });
  } catch (error) {
    console.error('Promo validation error:', error);
    return NextResponse.json(
      {
        valid: false,
        message: 'Failed to validate promo code',
      },
      { status: 400 }
    );
  }
}
