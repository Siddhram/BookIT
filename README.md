# BookIt: Experiences & SlotsThis is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).



A production-ready Next.js + TypeScript application for booking experiences and managing time slots with real-time availability tracking.## Getting Started



## FeaturesFirst, run the development server:



- 🎯 **Experience Listings**: Browse and search available experiences```bash

- 📅 **Dynamic Slot Booking**: Interactive calendar with real-time availabilitynpm run dev

- 💳 **Checkout Flow**: Complete booking process with promo code support# or

- 🔒 **Race Condition Prevention**: Serializable transactions prevent double-bookingyarn dev

- ☁️ **Cloudinary Integration**: Client-side image upload functionality# or

- 📱 **Responsive Design**: Mobile-first UI with TailwindCSSpnpm dev

- ✅ **Form Validation**: Client & server-side validation with Zod# or

- 🗄️ **PostgreSQL + Prisma**: Type-safe database accessbun dev

```

## Tech Stack

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

- **Frontend**: Next.js 16, React 19, TypeScript, TailwindCSS

- **Backend**: Next.js API Routes, Prisma ORMYou can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

- **Database**: PostgreSQL (Neon DB recommended)

- **File Storage**: CloudinaryThis project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

- **Validation**: Zod

- **HTTP Client**: Axios## Learn More

- **Testing**: Jest

To learn more about Next.js, take a look at the following resources:

## Prerequisites

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.

- Node.js 18+ and npm/yarn- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

- PostgreSQL database (or Neon DB account)

- Cloudinary accountYou can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!



## Environment Variables## Deploy on Vercel



Create a `.env` file in the root directory with the following variables:The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.



```envCheck out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

# Database (Use Neon DB or local PostgreSQL)
DATABASE_URL="postgresql://user:password@localhost:5432/bookit?schema=public"

# Cloudinary Configuration
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your_cloud_name"
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET="your_unsigned_preset"
CLOUDINARY_API_KEY="your_api_key"
CLOUDINARY_API_SECRET="your_api_secret"

# App Configuration
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NODE_ENV="development"
```

### Setting up Cloudinary

1. Sign up at [cloudinary.com](https://cloudinary.com)
2. Go to Settings > Upload > Add upload preset
3. Set preset name and mode to "Unsigned"
4. Copy your cloud name and preset name to `.env`

### Setting up Neon DB (Recommended)

1. Sign up at [neon.tech](https://neon.tech)
2. Create a new project
3. Copy the connection string to `DATABASE_URL` in `.env`

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd internshala
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your credentials
   ```

4. **Initialize Prisma**
   ```bash
   npm run prisma:generate
   ```

5. **Run database migrations**
   ```bash
   npm run prisma:migrate
   ```

6. **Seed the database**
   ```bash
   npm run prisma:seed
   ```

## Development

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Useful Commands

```bash
# Development
npm run dev                 # Start dev server
npm run build              # Build for production
npm run start              # Start production server
npm run lint               # Run ESLint

# Prisma
npm run prisma:generate    # Generate Prisma Client
npm run prisma:migrate     # Run migrations
npm run prisma:studio      # Open Prisma Studio (DB GUI)
npm run prisma:seed        # Seed database with sample data

# Testing
npm run test              # Run tests in watch mode
npm run test:ci           # Run tests once (for CI)
```

## Project Structure

```
.
├── app/                          # Next.js App Router
│   ├── api/                      # API routes
│   │   ├── experiences/          # Experience endpoints
│   │   ├── bookings/             # Booking endpoint
│   │   └── promo/                # Promo validation
│   ├── experiences/[id]/         # Experience detail page
│   ├── checkout/                 # Checkout page
│   ├── booking-result/           # Booking confirmation page
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Home page
│   └── globals.css               # Global styles
├── components/                   # React components
│   ├── ExperienceCard.tsx        # Experience list item
│   ├── DatePicker.tsx            # Calendar component
│   ├── SlotSelector.tsx          # Time slot selector
│   ├── PromoCodeInput.tsx        # Promo code input with validation
│   ├── Button.tsx                # Reusable button component
│   └── LoadingSpinner.tsx        # Loading indicator
├── lib/                          # Utilities and configs
│   ├── prisma.ts                 # Prisma client singleton
│   ├── validations.ts            # Zod schemas
│   ├── api-client.ts             # API client functions
│   ├── cloudinary.ts             # Cloudinary upload utility
│   └── utils.ts                  # Helper functions
├── prisma/                       # Database
│   ├── schema.prisma             # Database schema
│   └── seed.ts                   # Seed script
├── __tests__/                    # Test files
│   ├── setup.ts                  # Test configuration
│   └── booking.test.ts           # Booking tests
├── public/                       # Static assets
├── .env.example                  # Environment variables template
├── package.json                  # Dependencies and scripts
├── tailwind.config.ts            # Tailwind configuration
├── tsconfig.json                 # TypeScript configuration
└── README.md                     # This file
```

## API Endpoints

### GET `/api/experiences`
Returns list of all experiences with basic info and next available date.

**Response:**
```json
[
  {
    "id": "clx...",
    "title": "Sunset Kayaking Adventure",
    "slug": "sunset-kayaking-adventure",
    "shortDesc": "Paddle through serene waters...",
    "price": 89.99,
    "rating": 4.8,
    "images": [{ "url": "...", "alt": "..." }],
    "nextAvailableDate": "2025-11-15"
  }
]
```

### GET `/api/experiences/:id`
Returns detailed experience info including available slots grouped by date.

**Response:**
```json
{
  "id": "clx...",
  "title": "Sunset Kayaking Adventure",
  "description": "Experience the magic...",
  "price": 89.99,
  "rating": 4.8,
  "images": [...],
  "slots": [
    {
      "date": "2025-11-15",
      "times": [
        { "time": "09:00", "slotId": "...", "seatsAvailable": 10 },
        { "time": "14:00", "slotId": "...", "seatsAvailable": 8 }
      ]
    }
  ],
  "terms": "Must be 12+ years old..."
}
```

### POST `/api/bookings`
Creates a new booking with transaction safety to prevent double-booking.

**Request:**
```json
{
  "experienceId": "clx...",
  "slotId": "clx...",
  "date": "2025-11-15",
  "time": "09:00",
  "user": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890"
  },
  "promoCode": "WELCOME10"
}
```

**Response (Success):**
```json
{
  "success": true,
  "bookingId": "clx...",
  "bookingNumber": "clx...",
  "details": {
    "experience": "Sunset Kayaking Adventure",
    "date": "2025-11-15",
    "time": "09:00",
    "user": { "name": "John Doe", "email": "john@example.com" },
    "finalPrice": 80.99,
    "discount": 9.00
  }
}
```

**Response (Failure):**
```json
{
  "success": false,
  "error": "No seats available for this slot"
}
```

### POST `/api/promo/validate`
Validates promo code and returns discount information.

**Request:**
```json
{
  "code": "WELCOME10",
  "experienceId": "clx...",
  "price": 89.99
}
```

**Response:**
```json
{
  "valid": true,
  "type": "PERCENT",
  "value": 10,
  "discount": 9.00,
  "message": "10% discount applied!"
}
```

## Database Schema

The application uses the following main models:

- **Experience**: Core experience data (title, description, price, rating)
- **Image**: Experience images stored on Cloudinary
- **Slot**: Available time slots with seat tracking
- **Booking**: Confirmed bookings linking users, experiences, and slots
- **UserContact**: User information (name, email, phone)
- **PromoCode**: Discount codes (percent or flat, with usage limits)

See `prisma/schema.prisma` for complete schema definition.

## Race Condition Prevention

The booking endpoint uses **Prisma transactions with Serializable isolation level** to prevent double-booking:

```typescript
await prisma.$transaction(async (tx) => {
  // 1. Lock and check slot availability
  const slot = await tx.slot.findUnique({ where: { id: slotId } });
  
  if (slot.seatsAvailable <= 0) {
    throw new Error('No seats available');
  }
  
  // 2. Create booking
  await tx.booking.create({ data: {...} });
  
  // 3. Decrement availability
  await tx.slot.update({
    where: { id: slotId },
    data: { seatsAvailable: { decrement: 1 } }
  });
}, {
  isolationLevel: Prisma.TransactionIsolationLevel.Serializable
});
```

This ensures that concurrent requests cannot both see available seats and book simultaneously.

## Testing

Run the test suite:

```bash
npm run test:ci
```

Tests cover:
- **Race condition prevention**: Verifies only one booking succeeds when multiple concurrent requests target the same slot
- **Promo code validation**: Tests active, expired, and max-usage scenarios

## Cloudinary Client-Side Upload

Example usage of the Cloudinary upload utility:

```typescript
import { uploadToCloudinary } from '@/lib/cloudinary';

const handleFileUpload = async (file: File) => {
  try {
    const result = await uploadToCloudinary(file);
    console.log('Uploaded:', result.secure_url);
    
    // Save URL to database via API
    await fetch('/api/experiences/images', {
      method: 'POST',
      body: JSON.stringify({ url: result.secure_url, publicId: result.public_id })
    });
  } catch (error) {
    console.error('Upload failed:', error);
  }
};
```

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

### Environment Variables for Production

Make sure to set all environment variables from `.env.example` in your hosting platform.

## Seeded Data

The seed script creates:
- 5 sample experiences (kayaking, photography tour, wine tasting, hiking, cooking class)
- 60+ time slots per experience (next 30 days, 2-3 times per day)
- 2 promo codes: `WELCOME10` (10% off) and `FLAT50` ($50 off orders $200+)

## Accessibility

- Keyboard navigation support
- ARIA labels on interactive elements
- Focus states on all inputs and buttons
- Screen reader friendly

## Future Enhancements

- [ ] User authentication
- [ ] Booking history
- [ ] Email notifications
- [ ] Payment integration (Stripe)
- [ ] Review system
- [ ] Admin dashboard
- [ ] Multi-language support

## License

MIT

## Support

For issues or questions, please open an issue on GitHub.
