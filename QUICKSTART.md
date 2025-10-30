# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### 1. Setup Environment Variables

```bash
cp .env.example .env
```

Edit `.env` and add your database URL:

```env
DATABASE_URL="postgresql://user:password@host:5432/bookit"
```

For quick testing, you can use [Neon DB](https://neon.tech) free tier.

### 2. Install Dependencies (Already Done!)

```bash
npm install
```

### 3. Initialize Database

```bash
# Generate Prisma Client
npm run prisma:generate

# Create database tables
npm run prisma:migrate

# Seed with sample data
npm run prisma:seed
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

## 📋 What's Included

After seeding, you'll have:

- **5 Sample Experiences**:
  - Sunset Kayaking Adventure ($89.99)
  - Urban Photography Tour ($75.00)
  - Wine Tasting & Vineyard Tour ($120.00)
  - Mountain Hiking Experience ($95.00)
  - Italian Cooking Class ($110.00)

- **60+ Time Slots** per experience (next 30 days)

- **2 Promo Codes**:
  - `WELCOME10` - 10% off
  - `FLAT50` - $50 off (min $200)

## 🧪 Test the Flow

1. **Home Page** → Browse experiences
2. **Click any experience** → View details
3. **Select date & time** → Choose a slot
4. **Book Now** → Go to checkout
5. **Fill form** → Enter name, email
6. **Try promo code** → Enter `WELCOME10`
7. **Complete Booking** → See confirmation

## 🔧 Cloudinary Setup (Optional)

For image uploads:

1. Sign up at [cloudinary.com](https://cloudinary.com)
2. Get your Cloud Name and create an Unsigned Upload Preset
3. Add to `.env`:

```env
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your_cloud_name"
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET="your_preset"
```

## 📊 View Database

```bash
npm run prisma:studio
```

Opens Prisma Studio at [http://localhost:5555](http://localhost:5555)

## ✅ Run Tests

```bash
npm run test:ci
```

## 🐛 Common Issues

### "Can't find module '@prisma/client'"

Run:
```bash
npm run prisma:generate
```

### "Database connection failed"

Check your `DATABASE_URL` in `.env`

### "Port 3000 already in use"

Kill the process or use different port:
```bash
PORT=3001 npm run dev
```

## 📚 Next Steps

- Read the full [README.md](./README.md) for detailed documentation
- Check API endpoints in the README
- Explore the code structure
- Customize to your needs!

## 🎯 Key Features to Test

1. **Double-booking prevention**: Try booking the same slot twice
2. **Promo codes**: Test both WELCOME10 and FLAT50
3. **Form validation**: Try submitting with invalid email
4. **Sold out slots**: They're disabled in the UI
5. **Responsive design**: Test on mobile viewport

Enjoy building with BookIt! 🎉
