# Algich Enterprise website

Needs Node.js 22 or newer. Do the steps in order.

## 1. Domain (Truehost)
Buy algichenterprise.co.ke (cheapest) or .com at truehost.co.ke. Buy the domain only; no hosting needed.

## 2. Database and accounts (Supabase)
1. Create a project at supabase.com.
2. SQL Editor: paste supabase/schema.sql and run it once.
3. Copy `.env.example` to `.env`. Fill in the Project URL and the public anon  (publishable) key. Never use the service_role/secret key here.
4. Authentication > URL Configuration: set Site URL to https://YOUR-DOMAIN. Add https://YOUR-DOMAIN, your workers.dev address and http://localhost:5173 to Redirect URLs.

## 3. Google and Facebook sign-in
In Supabase, Authentication > Providers shows a callback URL for each provider.
- Google: console.cloud.google.com > new project > OAuth consent screen > Credentials > OAuth client ID (Web). Add the callback URL as an authorised redirect URI. Paste the client ID and secret into Supabase. Publish the consent screen.
- Facebook: developers.facebook.com > create app > Facebook Login. Add the callback URL, allow the email permission, paste the app ID and secret into Supabase, and switch the app to Live. Use https://YOUR-DOMAIN/privacy.html for privacy and deletion instructions.

Before launch, add your own SMTP email service under Authentication (the built-in one is heavily rate limited).

## 4. Test, then put online (Cloudflare)
    npm install
    npm run dev                 # http://localhost:5173
    npx wrangler@4 login
    npm run deploy

## 5. Connect the domain
1. Cloudflare dashboard: add your domain (Free plan) and copy the two nameservers.
2. Truehost: replace the domain's nameservers with those two.
3. Once active: Workers & Pages > algich-website > Settings > Domains & Routes > add the custom domain.

## Where customer data is
Supabase Table Editor: `quotes` (change `status` to update a customer's request) and `profiles`.

## Not included yet
Payments (M-Pesa), email alerts to staff, a staff dashboard, live tracking and newsletter sign-up. Also replace sample reviews, rates, phone numbers and photos, and confirm accreditations.
Handling personal data in Kenya falls under the Data Protection Act; check whether you must register with the ODPC.
