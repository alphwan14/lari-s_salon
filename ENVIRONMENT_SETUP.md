# Environment Setup Guide

## Required Environment Variables

Create a `.env.local` file in the root of your project with the following variables:

```bash
# Email notification environment variables
# Get your Resend API key from https://resend.com/api-keys
RESEND_API_KEY=your_resend_api_key_here

# Email address to receive click notifications
NOTIFY_EMAIL=alphwan14@gmail.com
```

## How to Get a Resend API Key

1. Go to [https://resend.com](https://resend.com)
2. Sign up for an account
3. Go to API Keys section
4. Create a new API key
5. Copy the key and add it to your `.env.local` file

## Testing Email Notifications

Once you've set up the environment variables:

1. Start the development server: `npm run dev`
2. Open your browser to `http://localhost:3000`
3. Click on any CTA button (Explore Services, Book Now, etc.)
4. Check your email at `alphwan14@gmail.com` for notifications

The email should contain:
- Page visited
- Timestamp
- Device type (mobile/tablet/desktop)
- User agent information


