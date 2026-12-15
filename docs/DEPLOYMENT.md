# Deploy JerryCodes

Run `npm ci`, `npm run build`, and `npm start` on a Node.js host. Keep the Next.js server enabled for the enquiry endpoint and optimized image delivery.

Copy `.env.example` to `.env.local` for local configuration. Set `SITE_URL` to the deployed HTTPS origin before building so the sitemap, canonical URLs, and Open Graph metadata resolve publicly.

Set `RESEND_API_KEY` and `ENQUIRY_FROM` using a verified Resend sender domain. Set `ENQUIRY_TO` to the studio inbox that should receive enquiries. Keep the recipient and provider credentials in server-side configuration. Set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` for shared request limiting. On a reverse proxy, overwrite incoming client-IP headers with the address assigned by the proxy. The API uses Vercel's forwarded address, then the proxy's `x-real-ip`. Add hosted email and Redis credentials as deployment secrets.

After deploying, submit one test enquiry and verify receipt and reply-to handling. When credentials or the studio inbox are absent, the form reports that online enquiries are unavailable.

To run the browser verification locally, start Next.js on port 3010 and run `npm run verify`. Set `JERRY_ORIGIN` to test another port or host. Set `JERRY_TEST_UNCONFIGURED=1` to verify the missing-credentials response. The script uses Chrome by default and accepts `JERRY_BROWSER` for another installed Chromium channel.
