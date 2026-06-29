# Green Earth Bio Pack Website - Premium UI Update

## Run locally

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

## Enquiry email setup

Create `.env.local` in the project root:

```env
RESEND_API_KEY=your_resend_api_key_here
```

Restart the dev server after editing `.env.local`.

## Deploy updates

```bash
git add .
git commit -m "Premium UI update"
git push
```

Vercel will redeploy automatically.
