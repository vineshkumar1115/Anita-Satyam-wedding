# Anita & Satyam — Wedding Invitation Website

A bilingual Hindi + English wedding invitation website with a Royal Gold & Cream theme. Built with React, Vite, TypeScript and Tailwind CSS. It is a static site and can be hosted free on GitHub Pages.

## Run locally

1. Install Node.js 20 or newer.
2. Open this folder in a terminal.
3. Run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite.

## Deploy to GitHub Pages

1. Create a new GitHub repository, for example `anita-satyam-wedding`.
2. Upload/push all files in this folder to the repository's `main` branch.
3. On GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **GitHub Actions** as the source.
5. Open the **Actions** tab and wait for **Deploy wedding invitation to GitHub Pages** to finish.
6. Your public URL will be:

   `https://YOUR-GITHUB-USERNAME.github.io/REPOSITORY-NAME/`

Vite is configured with relative asset paths (`base: "./"`), which work for GitHub project pages regardless of the repository name.

## Replace the photo placeholders

The current photo areas are intentionally decorative placeholders, not real portraits.

To add actual photos later:
1. Put optimized images in `public/images/`, for example `bride.jpg`, `groom.jpg`, and `gallery-1.jpg`.
2. In `src/App.tsx`, find the `PhotoPlaceholder` components in the Couple and Gallery sections.
3. Replace each `<PhotoPlaceholder ... />` with an `<img src={`${import.meta.env.BASE_URL}images/bride.jpg`} ... />` element, using the matching filename.
4. Add suitable `alt` text and keep image dimensions/aspect ratios consistent.
5. Commit and push; GitHub Actions will redeploy automatically.

## Update wedding details

Edit the constants and content in `src/App.tsx`. The wedding facts currently follow the supplied invitation card:
- Anita and Satyam Saini
- Sunday, 28 February 2027
- Abhinandan Farm House, Mansurpur, Near NH-58, Shahpur Road, Muzaffarnagar, Uttar Pradesh
- Reception of Barat 6:00 PM, Welcome of Barat 7:00 PM, Dinner 8:00 PM, Vidai: Taron Ki Chhaon Mein

The countdown and calendar download use 28 February 2027 at 6:00 PM IST (the first listed wedding event).

## Features

- Responsive mobile-first design
- Bilingual headings and invitation text
- Live countdown
- Google Maps directions link
- WhatsApp/native share button
- Downloadable calendar invite (`.ics`)
- Replaceable couple and gallery photo placeholders
- GitHub Actions deployment workflow

No backend, database, paid API, or login is required.


### Wedding music
The invitation includes an original, royalty-free wedding-style instrumental called **Shubh Vivaah – Royal Shehnai Instrumental** in `public/music/wedding-song.mp3`. It starts when a guest clicks **Open Invitation** and can be paused or resumed with the music button. It is an original instrumental composition, not a Bollywood film song.


## Music and photos
- Your uploaded `Aaj Sajeya Goldie Sohel 128 Kbps.mp3` track is included as `public/music/wedding-song.mp3`.
- Music starts after a visitor clicks **Open Invitation** (browser autoplay rules require a user gesture); the music button can pause or resume it.
- Bride and groom photo areas remain elegant placeholders for adding their photos later.
- Before publishing publicly on GitHub Pages, make sure you have permission to distribute the copyrighted song; otherwise use a licensed or royalty-free track.
