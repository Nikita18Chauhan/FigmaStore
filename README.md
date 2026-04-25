# The Figma Store — React Assessment

A 3-page e-commerce clone built with React and React Router.

## Pages
- **/** — Homepage (hero banner, tagline, featured product, category cards, footer)
- **/products** — Category page (filter by Men's / Women's / Accessories)
- **/products/:id** — Single product page (thumbnails, size selector, quantity, buy / sold-out logic, contact form modal)

---

## Software You Need

| Tool | Download |
|------|----------|
| **Node.js** (v18+) | https://nodejs.org |
| **npm** (comes with Node) | — |
| **VS Code** (recommended editor) | https://code.visualstudio.com |
| **Git** (optional, for deploy) | https://git-scm.com |

---

## Run Locally — Step by Step

### Step 1 — Install Node.js
Download and install Node.js from https://nodejs.org (choose the LTS version).

Verify installation:
```bash
node -v    # should print v18.x.x or higher
npm -v     # should print 9.x.x or higher
```

### Step 2 — Open the project folder
```bash
cd figma-store
```

### Step 3 — Install dependencies
```bash
npm install
```
This downloads React, React Router, and other packages into `node_modules/`. Wait ~1 minute.

### Step 4 — Start the development server
```bash
npm start
```
Your browser will open at **http://localhost:3000** automatically.

---

## Project Structure

```
figma-store/
├── public/
│   └── index.html          ← HTML shell
├── src/
│   ├── data/
│   │   └── products.js     ← All product data (from Ecommercedata.json)
│   ├── components/
│   │   ├── Navbar.js/.css  ← Top navigation bar
│   │   └── Footer.js/.css  ← Footer with ticker
│   ├── pages/
│   │   ├── Homepage.js/.css      ← Route: /
│   │   ├── CategoryPage.js/.css  ← Route: /products
│   │   └── ProductPage.js/.css   ← Route: /products/:id
│   ├── App.js              ← Routing setup
│   ├── App.css             ← Global styles + Google Fonts
│   └── index.js            ← React entry point
└── package.json
```

---

## Deploy to Vercel (Free — Recommended)

### Step 1 — Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
# Create repo on github.com, then:
git remote add origin https://github.com/YOUR_USERNAME/figma-store.git
git push -u origin main
```

### Step 2 — Deploy on Vercel
1. Go to https://vercel.com and sign up with GitHub
2. Click **"Add New Project"**
3. Import your `figma-store` repository
4. Leave all settings as default (Vercel auto-detects Create React App)
5. Click **Deploy**
6. Your live URL will look like: `https://figma-store-xyz.vercel.app`

---

## Deploy to Netlify (Alternative)

### Option A — Drag and Drop
```bash
npm run build   # creates a /build folder
```
Go to https://app.netlify.com/drop and drag your `/build` folder.

### Option B — Git-based (auto-deploy on push)
1. Push to GitHub (same as above)
2. Go to https://app.netlify.com → New site from Git
3. Select repo → Build command: `npm run build` → Publish dir: `build`
4. Deploy!

---

## Features Implemented

| Feature | Status |
|---------|--------|
| Homepage hero banner | ✅ |
| Tagline section | ✅ |
| Featured product section | ✅ |
| Category cards (Women's, Accessories, Men's) | ✅ |
| Footer with ticker animation | ✅ |
| Category page with filter tabs | ✅ |
| Products grid from JSON data | ✅ |
| Single product page with thumbnails | ✅ |
| Size selector | ✅ |
| Quantity selector | ✅ |
| Disabled Buy button when quantity = 0 | ✅ |
| Contact form modal on Buy click | ✅ |
| Form fields: First Name, Last Name, Email, Phone, Address | ✅ |
| Success toast after form submit | ✅ |
| React Router navigation (3 pages) | ✅ |
