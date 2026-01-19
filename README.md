# CoachFlow

CoachFlow is an all-in-one tool for solo coaches and consultants to accept bookings, collect payments, and manage appointments.

## Features

- **Coach Onboarding**: Create a profile, set services, and define availability.
- **Public Booking Page**: Share a link (e.g., `coachflow.com/c/johndoe`) for clients to book.
- **Stripe Integration**: Secure payments powered by Stripe Checkout.
- **Dashboard**: View upcoming bookings and manage your business.
- **Email Notifications**: Automatic confirmations for coaches and clients.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: SQLite (Local Dev) / PostgreSQL (Production) with Prisma
- **Auth**: NextAuth.js (v5)
- **Payments**: Stripe
- **Email**: Resend

## Getting Started

1.  **Clone details**:
    ```bash
    git clone https://github.com/troyb840/CoachFlow.git
    cd CoachFlow
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Environment Variables**:
    Create a `.env` file in the root:
    ```env
    DATABASE_URL="file:./dev.db"
    AUTH_SECRET="your_generated_secret"
    
    # Stripe (Test Mode)
    STRIPE_SECRET_KEY="sk_test_..."
    STRIPE_WEBHOOK_SECRET="whsec_..."
    NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."

    # Email
    RESEND_API_KEY="re_..."
    ```

4.  **Database Setup**:
    ```bash
    npx prisma migrate dev
    ```

5.  **Run Development Server**:
    ```bash
    npm run dev
    ```

    Open [http://localhost:3000](http://localhost:3000).

## Stripe Webhook Setup (Local)

To test webhooks locally:
1.  Install Stripe CLI.
2.  Run `stripe listen --forward-to localhost:3000/api/webhook/stripe`.
3.  Copy the webhook secret to `.env`.

## License

MIT
