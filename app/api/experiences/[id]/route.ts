import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ExperienceDetailSchema } from '@/lib/validations';
import type { Experience, Image, Slot } from '@prisma/client';

/**
 * GET /api/experiences/:id
 * Returns detailed experience info including slots grouped by date
 */
export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    const experience = await prisma.experience.findUnique({
      where: { id },
      include: {
        images: {
          orderBy: { order: 'asc' },
        },
        slots: {
          where: {
            isActive: true,
            date: {
              gte: new Date(),
            },
          },
          orderBy: [
            { date: 'asc' },
            { time: 'asc' },
          ],
        },
      },
    });

    if (!experience) {
      return NextResponse.json(
        { error: 'Experience not found' },
        { status: 404 }
      );
    }

    // Group slots by date
    const slotsByDate = (experience.slots as Slot[]).reduce((acc: Record<string, Array<{ time: string; slotId: string; seatsAvailable: number }>>, slot: Slot) => {
      const dateStr = slot.date.toISOString().split('T')[0];
      if (!acc[dateStr]) {
        acc[dateStr] = [];
      }
      acc[dateStr].push({
        time: slot.time,
        slotId: slot.id,
        seatsAvailable: slot.seatsAvailable,
      });
      return acc;
    }, {} as Record<string, Array<{ time: string; slotId: string; seatsAvailable: number }>>);

    const result = {
      id: experience.id,
      title: experience.title,
      slug: experience.slug,
      description: experience.description,
      shortDesc: experience.shortDesc,
      price: experience.price,
      rating: experience.rating,
      terms: experience.terms,
      images: (experience.images as Image[]).map((img: Image) => ({
        id: img.id,
        url: img.url,
        alt: img.alt,
        order: img.order,
      })),
      slots: Object.entries(slotsByDate).map(([date, times]) => ({
        date,
        times,
      })),
    };

    // Validate response
    const validated = ExperienceDetailSchema.parse(result);

    return NextResponse.json(validated);
  } catch (error) {
    console.error('Error fetching experience:', error);
    return NextResponse.json(
      { error: 'Failed to fetch experience' },
      { status: 500 }
    );
  }
}
