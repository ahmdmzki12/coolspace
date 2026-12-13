# Coolspace

Website resmi **Coolspace** (*Keep It Cool, Live Better*) — jasa cuci AC, perawatan berkala (maintenance), pengisian freon, dan bongkar pasang AC profesional di Depok & sekitarnya.

## Tech Stack

- **Framework:** Astro (`output: "static"`, `trailingSlash: "always"`)
- **Styling:** Tailwind CSS v4 + tema Modern SaaS & Liquid Glass
- **SEO & GSC:** Canonical trailing-slash konsisten, `robots.txt`, `sitemap.xml`, halaman `404.html` (`noindex`), serta JSON-LD (`WebSite`, `HVACBusiness`, `FAQPage`, `CollectionPage`, `Article`, `BreadcrumbList`)
- **Hosting Target:** Vercel (`vercel.json`)

## Perintah Lokal

```bash
npm install
npm run dev       # Jalankan server development di http://localhost:3055
npm run build     # Build produksi statis ke folder dist/
npm run start     # Jalankan static server produksi lokal di http://localhost:3055
```

## Deploy ke Vercel

1. Hubungkan repository ini di Vercel (**Add New → Project**).
2. Vercel otomatis membaca `vercel.json` (`framework: "astro"`, `buildCommand: "npm run build"`, `outputDirectory: "dist"`).
3. Pastikan Node.js Version di Project Settings minimal `22.x` / `24.x` (`>=22.23.4`).
4. Opsional: atur environment variable `PUBLIC_SITE_URL` bila memakai domain kustom selain `https://coolspace.my.id`.
