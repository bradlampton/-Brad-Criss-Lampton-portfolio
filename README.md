# Brad Lampton portfolio

## Deploy to Vercel
1. Unzip, then upload the folder's contents to a new GitHub repository.
2. At vercel.com/new, import that repository and click Deploy. No settings need changing.

Or, with Node installed, run `npx vercel` inside the folder.

## Personalize
Edit `data/profile.ts`. Put your photo and resume in `public/`.

## Contact form
Create a free key at resend.com (sign up with the address that should receive messages).
In Vercel, under Settings > Environment Variables, add `RESEND_API_KEY` and `CONTACT_TO_EMAIL`, then redeploy.

## Run locally
`npm install && npm run dev`
