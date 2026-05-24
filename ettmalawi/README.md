# ETT Malawi — Management App
**Ujamaa Pamodzi Africa**

## Project Structure

```
ettmalawi/
├── index.html              ← Entry point — open this in a browser
├── css/
│   └── styles.css          ← All app styles & CSS variables
├── js/
│   ├── app.js              ← Constants, shared components, Root App
│   ├── auth.js             ← Login & registration (LoginPage)
│   └── dashboard.js        ← All page components
├── assets/
│   ├── images/             ← Place images here
│   └── icons/
│       └── africalogo.svg  ← App logo (place your SVG here)
└── data/
    └── sample-data.json    ← Reference data (not loaded at runtime)
```

## Quick Start

### Option 1 — Local dev server (recommended)
Because the app loads JS files via `<script src="...">` with Babel,
you need a local HTTP server (not just `file://`).

```bash
# Using Python (built into most systems)
cd ettmalawi
python3 -m http.server 8080
# Then open: http://localhost:8080

# OR using Node.js / npx
npx serve .
# Then open the URL shown in the terminal
```

### Option 2 — VS Code Live Server
Install the **Live Server** extension, right-click `index.html` → **Open with Live Server**.

---

## Demo Login Credentials

| Role                  | Email                  | Password   |
|-----------------------|------------------------|------------|
| National Admin        | admin@ujamaa.mw        | admin123   |
| Trainer of Trainers   | tot@ujamaa.mw          | tot123     |
| Data Entry Officer    | entry@ujamaa.mw        | entry123   |
| District Coordinator  | coord@ujamaa.mw        | coord123   |
| Viewer                | viewer@ujamaa.mw       | view123    |

You can also use **View Public Dashboard** without logging in.

---

## Logo

Place your `africalogo.svg` file in `assets/icons/africalogo.svg`.
The app references it at that path. If the file is missing the logo
container will still render (just empty).

---

## Production Build

Currently the app uses Babel standalone for JSX transpilation in the browser.
For a production deployment, replace this with a proper build step:

```bash
npm init -y
npm install --save-dev @babel/core @babel/cli @babel/preset-react
npx babel js/ --out-dir dist/js --presets @babel/preset-react
```

Then update `index.html` to load scripts without `type="text/babel"`.

---

## Emergency Contacts (always visible)
- **Child Helpline:** 116
- **VSU Police:** 997
- **Email:** info@ujamaa.mw

---

© 2026 Ujamaa Pamodzi Africa. All rights reserved.
