# 🎬 User Flow & Feature Demonstration

## Complete Booking Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                         1. HOME PAGE                             │
│  http://localhost:3000                                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ╔═══════════════════════════════════════════════════════════╗ │
│  ║  🎯 Book Unforgettable Experiences                       ║ │
│  ║  Discover and book unique adventures...                  ║ │
│  ╚═══════════════════════════════════════════════════════════╝ │
│                                                                  │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐               │
│  │ [Image]    │  │ [Image]    │  │ [Image]    │               │
│  │ Kayaking   │  │ Photo Tour │  │ Wine Tasting│              │
│  │ ⭐ 4.8     │  │ ⭐ 4.9     │  │ ⭐ 4.7     │               │
│  │ $89.99     │  │ $75.00     │  │ $120.00    │               │
│  │ Next: Nov 1│  │ Next: Nov 1│  │ Next: Nov 2│               │
│  └────────────┘  └────────────┘  └────────────┘               │
│                                                                  │
│  👆 Click any card to view details                              │
└─────────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────────┐
│                   2. EXPERIENCE DETAIL PAGE                      │
│  http://localhost:3000/experiences/[id]                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ← Back to Experiences                                          │
│                                                                  │
│  LEFT SIDE:                    RIGHT SIDE:                      │
│  ┌──────────────────────┐     ┌─────────────────────────┐      │
│  │  [Large Image]       │     │ Select Date & Time       │      │
│  │                      │     │                          │      │
│  │  [Thumbnail Gallery] │     │  📅 November 2025       │      │
│  └──────────────────────┘     │  S  M  T  W  T  F  S    │      │
│                                │  1  2  3  4  5  6  7    │      │
│  Sunset Kayaking Adventure     │  8  9  10 11 12 13 14   │      │
│  ⭐ 4.8        $89.99          │  (Available dates       │      │
│                                │   highlighted)          │      │
│  Experience the magic of       │                          │      │
│  a sunset from the water...    │  Select Time:           │      │
│                                │  [ 9:00 AM - 10 seats ] │      │
│  Terms & Conditions:           │  [2:00 PM - 8 seats ]   │      │
│  Must be 12+ years old...      │  [6:00 PM - 5 seats ]   │      │
│                                │                          │      │
│                                │  ┌─────────────────────┐│      │
│                                │  │ Your Selection:     ││      │
│                                │  │ Date: Nov 15, 2025  ││      │
│                                │  │ Time: 9:00 AM       ││      │
│                                │  │ Price: $89.99       ││      │
│                                │  └─────────────────────┘│      │
│                                │                          │      │
│                                │  [  Book Now  ]         │      │
│                                └─────────────────────────┘      │
│                                                                  │
│  👆 Select date → Select time → Click "Book Now"                │
└─────────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────────┐
│                      3. CHECKOUT PAGE                            │
│  http://localhost:3000/checkout                                 │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ← Back                                                          │
│  Checkout                                                        │
│                                                                  │
│  LEFT (Form):                  RIGHT (Summary):                 │
│  ┌──────────────────────┐     ┌─────────────────────────┐      │
│  │ Contact Information  │     │ Booking Summary          │      │
│  │                      │     │                          │      │
│  │ Full Name *          │     │ Sunset Kayaking          │      │
│  │ [John Doe        ]   │     │ 📅 Nov 15, 2025          │      │
│  │                      │     │ 🕐 9:00 AM               │      │
│  │ Email Address *      │     │                          │      │
│  │ [john@example.com]   │     │ Subtotal:    $89.99     │      │
│  │                      │     │ Discount:    -$9.00     │      │
│  │ Phone (Optional)     │     │ Tax (8%):    $7.20      │      │
│  │ [+1 555-1234    ]    │     │ ──────────────────      │      │
│  │                      │     │ Total:       $88.19     │      │
│  │ Promo Code           │     │                          │      │
│  │ [WELCOME10  ][Apply] │     └─────────────────────────┘      │
│  │ ✅ 10% discount      │                                       │
│  │    applied!          │                                       │
│  │                      │                                       │
│  │ [Complete Booking]   │                                       │
│  └──────────────────────┘                                       │
│                                                                  │
│  👆 Fill form → Try promo code → Complete booking               │
└─────────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────────┐
│                   4. BOOKING RESULT PAGE                         │
│  http://localhost:3000/booking-result?id=[bookingNumber]       │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│                         ✅                                       │
│                  Booking Confirmed!                              │
│         Your experience has been successfully booked.            │
│                                                                  │
│  ┌───────────────────────────────────────────────────┐          │
│  │           Booking Number                           │          │
│  │           clxABC123XYZ456                         │          │
│  └───────────────────────────────────────────────────┘          │
│                                                                  │
│  Booking Details                                                │
│  ─────────────────                                              │
│  Experience:  Sunset Kayaking Adventure                         │
│  Date:        Wednesday, Nov 15, 2025                           │
│  Time:        9:00 AM                                           │
│                                                                  │
│  Contact Information                                            │
│  John Doe                                                       │
│  john@example.com                                               │
│  +1 555-1234                                                    │
│                                                                  │
│  ┌───────────────────────────────────────────────────┐          │
│  │  Amount Paid:             $88.19                  │          │
│  │  Discount Applied:        -$9.00                  │          │
│  └───────────────────────────────────────────────────┘          │
│                                                                  │
│  ℹ️ Confirmation Email Sent                                     │
│  We've sent a confirmation email with all the details           │
│  to john@example.com                                            │
│                                                                  │
│  [Book Another Experience]  [Print Confirmation]                │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

## Feature Highlights

### 🎨 Visual States

#### Loading State
```
┌─────────────────┐
│                 │
│    ⟳ Loading    │
│                 │
└─────────────────┘
```

#### Sold Out Slot
```
┌──────────────┐
│  6:00 PM     │  (Grayed out, disabled)
│  Sold Out    │
└──────────────┘
```

#### Selected Slot
```
┌──────────────┐
│  ✓ 9:00 AM   │  (Blue highlight)
│  10 seats    │
└──────────────┘
```

#### Low Availability Warning
```
┌──────────────┐
│  2:00 PM     │
│  ⚠️ 2 seats  │  (Orange text)
└──────────────┘
```

### 💳 Promo Code Validation

**Valid Code:**
```
┌─────────────────────────────┐
│ [WELCOME10    ] [Apply]     │
│ ✅ 10% discount applied!    │
└─────────────────────────────┘
```

**Invalid Code:**
```
┌─────────────────────────────┐
│ [INVALID123   ] [Apply]     │
│ ❌ Invalid promo code       │
└─────────────────────────────┘
```

**Expired Code:**
```
┌─────────────────────────────┐
│ [EXPIRED      ] [Apply]     │
│ ❌ Promo code has expired   │
└─────────────────────────────┘
```

## API Testing Examples

### Test with cURL

#### 1. Get All Experiences
```bash
curl http://localhost:3000/api/experiences
```

#### 2. Get Experience Detail
```bash
curl http://localhost:3000/api/experiences/[EXPERIENCE_ID]
```

#### 3. Validate Promo Code
```bash
curl -X POST http://localhost:3000/api/promo/validate \
  -H "Content-Type: application/json" \
  -d '{
    "code": "WELCOME10",
    "price": 89.99
  }'
```

#### 4. Create Booking
```bash
curl -X POST http://localhost:3000/api/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "experienceId": "[EXP_ID]",
    "slotId": "[SLOT_ID]",
    "date": "2025-11-15",
    "time": "09:00",
    "user": {
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+1234567890"
    },
    "promoCode": "WELCOME10"
  }'
```

## Database Viewing

### Prisma Studio
```bash
npm run prisma:studio
# Opens http://localhost:5555
```

**What you can do:**
- View all tables
- Browse bookings
- Check slot availability
- Edit promo codes
- View user contacts

## Test Scenarios

### Scenario 1: Happy Path
1. ✅ View experiences on home page
2. ✅ Click "Sunset Kayaking"
3. ✅ Select date: Nov 15
4. ✅ Select time: 9:00 AM
5. ✅ Click "Book Now"
6. ✅ Fill in name, email
7. ✅ Enter promo "WELCOME10"
8. ✅ Click "Apply" → See discount
9. ✅ Click "Complete Booking"
10. ✅ See confirmation page

### Scenario 2: Sold Out Handling
1. ✅ Select a popular experience
2. ✅ Find date with low availability
3. ✅ Notice "2 seats" warning
4. ✅ If sold out, slot is disabled
5. ✅ Can't proceed without available slot

### Scenario 3: Invalid Promo
1. ✅ Go to checkout
2. ✅ Enter "INVALID123"
3. ✅ Click "Apply"
4. ✅ See error message
5. ✅ Can still complete without promo

### Scenario 4: Form Validation
1. ✅ Leave name blank → Error
2. ✅ Enter invalid email → Error
3. ✅ Valid inputs → Success

### Scenario 5: Race Condition Test
1. Open two browser tabs
2. Go to same experience & slot
3. Start booking in both tabs
4. Try to complete both simultaneously
5. ✅ Only ONE should succeed
6. ✅ Other should get "No seats available" error

## Mobile Responsive Views

```
MOBILE (< 768px):
┌─────────────────┐
│   [Header]      │
│                 │
│ ┌─────────────┐ │
│ │ Experience  │ │
│ │   Card 1    │ │
│ └─────────────┘ │
│                 │
│ ┌─────────────┐ │
│ │ Experience  │ │
│ │   Card 2    │ │
│ └─────────────┘ │
└─────────────────┘

TABLET (768px - 1024px):
┌───────────────────────────┐
│      [Header]             │
│                           │
│ ┌──────────┐ ┌──────────┐│
│ │Experience│ │Experience││
│ │  Card 1  │ │  Card 2  ││
│ └──────────┘ └──────────┘│
└───────────────────────────┘

DESKTOP (> 1024px):
┌──────────────────────────────────┐
│         [Header]                 │
│                                  │
│ ┌──────┐ ┌──────┐ ┌──────┐     │
│ │Exp 1 │ │Exp 2 │ │Exp 3 │     │
│ └──────┘ └──────┘ └──────┘     │
└──────────────────────────────────┘
```

## Keyboard Navigation

- `Tab` - Navigate between elements
- `Enter` - Select date/time/button
- `Esc` - Close modals (future feature)
- Arrow keys - Navigate calendar

## Accessibility Features

- ✅ Semantic HTML (header, main, footer, article)
- ✅ ARIA labels on buttons
- ✅ Focus indicators on all interactive elements
- ✅ Alt text on images
- ✅ Color contrast meets WCAG AA
- ✅ Screen reader friendly

## Performance Metrics

**Expected Load Times:**
- Home page: < 1s
- Experience detail: < 1s
- Checkout submission: < 2s
- API responses: < 500ms

**Optimization:**
- Next.js Image optimization
- Lazy loading
- Database indexes
- Efficient queries

---

## 🎉 Ready to Explore!

Start with:
```bash
npm run dev
```

Then visit http://localhost:3000 and follow the flow above!
