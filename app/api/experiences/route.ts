import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ExperienceListItemSchema } from '@/lib/validations';
import type { Experience, Image, Slot } from '@prisma/client';

/**
 * GET /api/experiences
 * Returns list of all experiences with basic info
 */
export async function GET() {
  try {
    const experiences = await prisma.experience.findMany({
      include: {
        images: {
          orderBy: { order: 'asc' },
          take: 1,
        },
        slots: {
          where: {
            isActive: true,
            date: {
              gte: new Date(),
            },
            seatsAvailable: {
              gt: 0,
            },
          },
          orderBy: {
            date: 'asc',
          },
          take: 1,
        },
      },
      orderBy: [
        { featured: 'desc' },
        { rating: 'desc' },
      ],
    });

    const result = experiences.map((exp: (Experience & { images: Image[]; slots: Slot[] })) => ({
      id: exp.id,
      title: exp.title,
      slug: exp.slug,
      shortDesc: exp.shortDesc,
      price: exp.price,
      rating: exp.rating,
      images: exp.images.map((img: Image) => ({
        url: img.url,
        alt: img.alt,
      })),
      nextAvailableDate: exp.slots[0]?.date.toISOString().split('T')[0] || null,
    }));

    // Validate response
    const validated = result.map((item: unknown) => ExperienceListItemSchema.parse(item));

    return NextResponse.json(validated);
  } catch (error) {
    console.error('Error fetching experiences:', error);
    return NextResponse.json(
      { error: 'Failed to fetch experiences' },
      { status: 500 }
    );
  }
}
