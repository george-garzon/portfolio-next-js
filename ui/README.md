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

## TV Easter eggs

Press **Z** outside a text field to preview the CRT screensaver, or visit
`/?idle=5` to open it after five idle seconds. Each opening picks the next
channel from a shuffled deck: the DVD logo, the Black Ops interrogation room,
the classic RuneScape login, the cruise balcony, or the WoW Classic login.
A channel never repeats
immediately, even across page navigation or refreshes in the same browser
tab. Returning after a brief absence retunes an already-open TV; a page
that was awake falls asleep when you return after 20 seconds away.

Move the mouse to look around the interrogation room's menu still; on touch,
drag across it; a stationary tap exits. The RuneScape braziers have live
canvas fire. Video channels use local, muted MP4 loops: the balcony is
0:00–1:00 from the supplied cruise video, and WoW Classic is 0:03–0:33 from
the supplied login video. Both are rendered into the same CRT canvas and
shader as the other channels, including the curved glass, fading edges and
power-off animation. There are no YouTube embeds or on-screen creator
credits. Clips load only when selected and pause when the TV closes or
the tab is hidden.

Escape or an ordinary click/tap returns to
the page. Reduced motion disables the screensaver.

On the DVD channel, loot, Pong, and purple portals appear in randomized order with 16–32 seconds
of quiet between events. Loot drops on a bounce; catch it with the pointer,
tap it, or press Enter/Space. Pong becomes eligible after six bounces. An AFK
reward becomes eligible after a minute of viewing and a Snack Run demo after
90 seconds. Unseen eligible events take priority; the AFK reward appears once
per TV session. Corner hits display randomized critical damage.

While the TV is on, **↑ ↑ ↓ ↓ ← → ← → B A** opens the hidden Player Two
channel. It returns to the DVD broadcast after 20 seconds.
Time in a hidden browser tab does not advance the event schedule.

Run the scheduler, interaction, collision, and rendering checks with:

```bash
npm run test:tv
```

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
