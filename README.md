This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Candidate applications

Candidates submit their details and a PDF résumé (up to 5 MB) at `/apply`. The form confirms receipt with an application reference. The Node.js 22 server keeps submissions and CVs together in a private SQLite database. Docker Compose stores it in the `candidate-data` volume. When running directly, the server uses `.data` or `TALENTBRIDGE_DATA_DIR` if set. Mount and back up the data directory on a persistent filesystem for any deployment.

Staff with server access can list applications, look up a reference or download the associated PDF from the Docker service. Treat exported details and CVs as private candidate data.

```sh
docker compose exec -T web node scripts/candidates.mjs list
docker compose exec -T web node scripts/candidates.mjs show <reference>
docker compose exec -T web node scripts/candidates.mjs cv <reference> > candidate.pdf
```
