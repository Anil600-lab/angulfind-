# AngulFind — Local Business Directory

A JustDial-style local business directory for Angul District, Odisha.
Built with **Next.js 14** (App Router).

---

## Pages

| Route | Page |
|---|---|
| `/` | Homepage with hero, categories, featured listings |
| `/search` | Search & filter with URL params |
| `/add-listing` | Submit a new business listing |
| `/login` | Phone + OTP login/register |

---

## Run Locally

**Requirements:** Node.js 18+ (download from https://nodejs.org)

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
http://localhost:3000
```

---

## Deploy to Vercel (Free — 5 minutes)

### Step 1: Push to GitHub

```bash
# If you haven't set up git yet:
git init
git add .
git commit -m "Initial commit"

# Create a repo on github.com, then:
git remote add origin https://github.com/YOUR_USERNAME/angulfind.git
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Go to **https://vercel.com** and sign up with GitHub
2. Click **"Add New Project"**
3. Select your `angulfind` repository
4. Click **Deploy** — no configuration needed ✅

Your site is live at `https://angulfind.vercel.app` in ~2 minutes!

### Step 3: Add Custom Domain (Optional)

1. Buy `angulfind.in` from GoDaddy / Namecheap (~₹700/year)
2. In Vercel → Project → Settings → Domains → Add domain
3. Follow DNS instructions → live in 10 minutes

---

## Project Structure

```
angulfind/
├── src/
│   ├── app/
│   │   ├── layout.js          ← Root layout + SEO metadata
│   │   ├── page.js            ← Homepage
│   │   ├── search/page.js     ← Search results
│   │   ├── add-listing/page.js← Add business form
│   │   └── login/page.js      ← Phone OTP login
│   ├── components/
│   │   ├── Navbar.js          ← Top navigation
│   │   ├── BusinessCard.js    ← Business listing card
│   │   └── Footer.js          ← Site footer
│   ├── data/
│   │   └── index.js           ← Sample data (replace with API/DB later)
│   └── styles/
│       └── globals.css        ← Global styles + CSS variables
├── package.json
├── next.config.js
└── README.md
```

---

## Next Steps

1. **Connect a real database** — use Supabase (free PostgreSQL)
2. **Replace sample data** — fetch from your API in each page
3. **Add business profile pages** — `/business/[id]` dynamic routes
4. **Owner dashboard** — manage listings, view enquiries, analytics
5. **Admin panel** — approve listings, manage categories

---

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** CSS Variables + inline styles (no extra dependency)
- **Fonts:** Google Fonts (DM Sans + Playfair Display)
- **Deployment:** Vercel (free)

---

Made with ❤️ for Angul, Odisha
