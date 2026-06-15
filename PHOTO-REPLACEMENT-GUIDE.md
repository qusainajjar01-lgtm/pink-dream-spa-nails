# Pink Dream Spa & Nails — Photo Replacement Guide

The current project includes AI/placeholder-style images from v0. To make the website feel real and premium, replace these files with real salon photos using the same exact filenames:

- `public/images/hero-nails.png` — best hero photo, close-up of nails or a clean salon shot
- `public/images/about-salon.png` — interior/front desk/pedicure area photo
- `public/images/signature-pedicure.png` — real pedicure/service photo
- `public/images/signature-acrylic.png` — real nail set photo
- `public/images/signature-lash.png` — lash/beauty photo, or replace with another salon beauty service photo
- `public/images/gallery-1.png` through `public/images/gallery-6.png` — best nail work photos

Recommended photo style:

- Use vertical photos for hero and service cards when possible.
- Take photos near a window or under soft white light.
- Avoid messy tables, cords, towels, trash cans, and clutter in the background.
- Keep the color editing warm, soft, and slightly pink, but not fake.
- Crop photos before replacing: hero around 4:5 ratio, gallery photos can be square/vertical/horizontal.
- Real phone pictures are better than AI photos if they are clean and bright.

After replacing files, run:

```bash
npm run dev
```

Then refresh the browser. If the image does not update, hard refresh the page.
