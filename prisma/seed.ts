import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting seed...');

  // Create promo codes
  const promo1 = await prisma.promoCode.upsert({
    where: { code: 'WELCOME10' },
    update: {},
    create: {
      code: 'WELCOME10',
      type: 'PERCENT',
      value: 10,
      isActive: true,
      maxUses: 100,
      usedCount: 0,
    },
  });

  const promo2 = await prisma.promoCode.upsert({
    where: { code: 'FLAT50' },
    update: {},
    create: {
      code: 'FLAT50',
      type: 'FLAT',
      value: 50,
      isActive: true,
      maxUses: 50,
      usedCount: 0,
      minPurchase: 200,
    },
  });

  console.log('Promo codes created:', promo1.code, promo2.code);

  // Create experiences
  const experiences = [
    {
      title: 'Sunset Kayaking Adventure',
      slug: 'sunset-kayaking-adventure',
      shortDesc: 'Paddle through serene waters as the sun sets over the horizon.',
      description: 'Experience the magic of a sunset from the water on this guided kayaking tour. Perfect for beginners and experienced paddlers alike. Includes all equipment, safety briefing, and a professional guide. Duration: 2.5 hours.',
      price: 89.99,
      rating: 4.8,
      featured: true,
      terms: 'Must be 12+ years old. Basic swimming ability required. Weather dependent - may be rescheduled.',
      images: [
        { url: 'https://res.cloudinary.com/demo/image/upload/v1312461204/sample.jpg', order: 0, alt: 'Kayaking at sunset' },
        { url: 'https://res.cloudinary.com/demo/image/upload/v1312461204/sample.jpg', order: 1, alt: 'Kayak equipment' },
      ],
    },
    {
      title: 'Urban Photography Walking Tour',
      slug: 'urban-photography-tour',
      shortDesc: 'Capture the city\'s hidden gems with a professional photographer.',
      description: 'Join us for a 3-hour photography tour through the city\'s most photogenic locations. Learn composition, lighting, and editing tips from a pro. Suitable for all camera types including smartphones. Small groups of max 8 people.',
      price: 75.00,
      rating: 4.9,
      featured: true,
      terms: 'Bring your own camera or smartphone. Comfortable walking shoes recommended. Tour covers 2-3 miles.',
      images: [
        { url: 'https://res.cloudinary.com/demo/image/upload/v1312461204/sample.jpg', order: 0, alt: 'Urban photography' },
      ],
    },
    {
      title: 'Wine Tasting & Vineyard Tour',
      slug: 'wine-tasting-vineyard-tour',
      shortDesc: 'Sample premium wines while touring a beautiful vineyard estate.',
      description: 'Indulge in an afternoon of wine tasting at a local boutique vineyard. Tour includes tastings of 5 wines, cheese pairing, vineyard walk, and insights into winemaking. Duration: 2 hours.',
      price: 120.00,
      rating: 4.7,
      featured: false,
      terms: 'Must be 21+ with valid ID. Designated driver recommended. Not suitable for pregnant guests.',
      images: [
        { url: 'https://res.cloudinary.com/demo/image/upload/v1312461204/sample.jpg', order: 0, alt: 'Wine tasting' },
        { url: 'https://res.cloudinary.com/demo/image/upload/v1312461204/sample.jpg', order: 1, alt: 'Vineyard view' },
      ],
    },
    {
      title: 'Mountain Hiking Experience',
      slug: 'mountain-hiking-experience',
      shortDesc: 'Explore scenic mountain trails with an experienced guide.',
      description: 'Join us for a moderate 4-hour hike through stunning mountain landscapes. Includes guide, trail snacks, and transportation to trailhead. See waterfalls, wildlife, and panoramic views.',
      price: 95.00,
      rating: 4.9,
      featured: true,
      terms: 'Moderate fitness level required. Wear hiking boots. Bring water and sunscreen. Ages 14+.',
      images: [
        { url: 'https://res.cloudinary.com/demo/image/upload/v1312461204/sample.jpg', order: 0, alt: 'Mountain trail' },
      ],
    },
    {
      title: 'Cooking Class: Italian Cuisine',
      slug: 'italian-cooking-class',
      shortDesc: 'Learn to make authentic Italian dishes from a master chef.',
      description: 'Hands-on cooking class where you\'ll prepare a full 3-course Italian meal. Includes all ingredients, recipes, and wine pairing. Take home new skills and a full belly! Duration: 3 hours.',
      price: 110.00,
      rating: 5.0,
      featured: false,
      terms: 'All skill levels welcome. Dietary restrictions can be accommodated with advance notice.',
      images: [
        { url: 'https://res.cloudinary.com/demo/image/upload/v1312461204/sample.jpg', order: 0, alt: 'Cooking class' },
        { url: 'https://res.cloudinary.com/demo/image/upload/v1312461204/sample.jpg', order: 1, alt: 'Italian food' },
      ],
    },
    {
      title: 'Beginner Surfing Lesson',
      slug: 'beginner-surfing-lesson',
      shortDesc: 'Catch your first wave with expert surf instructors.',
      description: 'Perfect for first-time surfers! Learn ocean safety, board handling, and wave riding techniques. Includes wetsuit, surfboard, and 2 hours of instruction on a beginner-friendly beach. Small groups of max 6 students per instructor.',
      price: 85.00,
      rating: 4.8,
      featured: true,
      terms: 'Must be able to swim. Ages 10+. All equipment provided. Wetsuit sizes available for all body types.',
      images: [
        { url: 'https://res.cloudinary.com/demo/image/upload/v1312461204/sample.jpg', order: 0, alt: 'Surfing lesson' },
        { url: 'https://res.cloudinary.com/demo/image/upload/v1312461204/sample.jpg', order: 1, alt: 'Surf instructor' },
      ],
    },
  ];

  for (const exp of experiences) {
    const { images, ...expData } = exp;
    
    const experience = await prisma.experience.upsert({
      where: { slug: exp.slug },
      update: {},
      create: {
        ...expData,
        images: {
          create: images,
        },
      },
    });

    // Create slots for the next 30 days
    const slots = [];
    const startDate = new Date();
    startDate.setHours(0, 0, 0, 0);

    for (let i = 1; i <= 30; i++) {
      const slotDate = new Date(startDate);
      slotDate.setDate(startDate.getDate() + i);

      // Morning slot
      slots.push({
        experienceId: experience.id,
        date: slotDate,
        time: '09:00',
        seatsTotal: 10,
        seatsAvailable: 10,
        isActive: true,
      });

      // Afternoon slot
      slots.push({
        experienceId: experience.id,
        date: slotDate,
        time: '14:00',
        seatsTotal: 10,
        seatsAvailable: 10,
        isActive: true,
      });

      // Evening slot
      if (['sunset-kayaking-adventure', 'wine-tasting-vineyard-tour'].includes(exp.slug)) {
        slots.push({
          experienceId: experience.id,
          date: slotDate,
          time: '18:00',
          seatsTotal: 8,
          seatsAvailable: 8,
          isActive: true,
        });
      }
    }

    await prisma.slot.createMany({
      data: slots,
      skipDuplicates: true,
    });

    console.log(`Created experience: ${experience.title} with ${slots.length} slots`);
  }

  console.log('Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('Error during seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
