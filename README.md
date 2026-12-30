# Mission Success — Complete Production Website (Azimabad, Balasore)

Zero-backend, mobile-first website built for **Mission Success** (SSC, Railway & UPSC Coaching, Azimabad, Balasore – 756001). Works anywhere — GitHub Pages, Netlify, Vercel, or normal shared hosting — with **no build step or package installs needed**.

## Files Overview
- `index.html` — Full website layout (Home, Notice Board, Courses, Batches, Study Materials, Full 18-Q Mock Test, Faculty, Results, Gallery, Reviews, FAQ, Contact, Staff Desk)
- `config.js` — **Single config file**! Update phone, WhatsApp, fees, timings, batches, notices, faculty, toppers, gallery photos, and FAQs in one place.
- `data-questions.js` — **18 verified MCQs** across SSC (6), Railway (6), and Odisha & India GK (6), plus automatic 18-Q Full Mock mode.
- `styles.css` — Responsive design + A4 print stylesheet for Fee Receipts & Study Sheets.
- `app.js` — Interactive logic (EN/ଓଡ଼ିଆ toggle, live open/closed status, filters, modals, mock test engine with question palette & review sheet, `localStorage` lead saver + CSV export, admission/fee receipt generator).

## 2-Minute Owner Customization
Open `config.js` and edit:
1. `institute.phoneDisplay`, `institute.phoneRaw`, `institute.whatsappRaw`, `institute.email`
2. `institute.mapsLink` & social links
3. `courses` (replace `"Fee at Center"` and `feeNumeric` with real fees)
4. `batches` (update live batch times and seat availability)
5. `notices` (pin latest exam alerts & dates)
6. `faculty`, `results`, `gallery` (put real images inside an `assets/` folder and set `photo: "assets/..."` or `image: "assets/..."`)
7. `materials` (link real PDFs with `pdfUrl: "assets/notes/..."` — blank entries use built-in preview + download sheet)

## Staff Desk (Leads & Fee Receipts)
Click **Staff Desk** in the top bar or footer to:
- View every **Enquiry Form** and **Free Demo Booking** saved locally in `localStorage`
- Update lead status (`New` → `Contacted` → `Demo Done` → `Admitted`), search, add manually, or **Export CSV**
- Generate & print **Official Admission / Fee Receipts** (`MS-2026-0001` auto-numbered) with receipt history

> **Important Note:** Since this is a static website (no backend server), saved leads & receipts are stored in the **same device/browser's `localStorage`**. Export CSV regularly as backup! When the owner is ready for multi-device cloud sync (Google Sheets / Firebase / Node API), enquiries can be connected easily.

## Suggested Domain
Because `missionsuccess.co.in` belongs to an unrelated coaching institute in West Bengal, register:
- `missionsuccessbalasore.in`
- `missionsuccessbls.com`

## Free Hosting Steps (Netlify / Vercel / GitHub Pages)
1. Drag & drop the entire `mission-success-website` folder into [Netlify Drop](https://app.netlify.com/drop) — live URL ready in ~30 seconds.
2. Connect your custom domain (`missionsuccessbalasore.in`) in Domain Settings (free HTTPS SSL included).
3. Submit the live URL to Google Search Console & add it to your **Google Business Profile** in Balasore.
