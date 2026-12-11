<p align="center">
  <img src="img/favicon.svg" width="72" height="72" alt="Cleenico logo">
</p>

<h1 align="center">Cleenico</h1>

<p align="center">
  <strong>Free clinic management software for doctors.</strong><br>
  Patient records, the full visit history and prescriptions on your own letterhead.<br>
  Offline on a Windows PC, or on your clinic's own server for every device.
</p>

<p align="center">
  <a href="https://cleenico.com"><strong>cleenico.com</strong></a> ·
  <a href="https://cleenico.com/download"><strong>Download for Windows</strong></a> ·
  <a href="#previews"><strong>Previews</strong></a> ·
  <a href="#whats-in-this-repository"><strong>Website code</strong></a>
</p>

<p align="center">
  <img alt="Free" src="https://img.shields.io/badge/price-free-0f766e">
  <img alt="Windows 10 and 11" src="https://img.shields.io/badge/Windows-10%20%7C%2011-0e7490">
  <img alt="Works offline" src="https://img.shields.io/badge/works-offline-0b5d56">
  <img alt="Static site" src="https://img.shields.io/badge/site-HTML%20%C2%B7%20CSS%20%C2%B7%20JS-1a3a6b">
  <img alt="No build step" src="https://img.shields.io/badge/build-none-1e1b4b">
</p>

<p align="center">
  <img src="img/cleenico-banner.jpg" alt="Cleenico - Free clinic management software for doctors" width="100%">
</p>

This repository is the **website of Cleenico**, served at **[cleenico.com](https://cleenico.com)**: the home page, the Windows download page and the legal pages. It is plain HTML, CSS and vanilla JavaScript, with no framework and no build step.

---

## What Cleenico does

Find the patient, write the prescription, print it on your letterhead. **The whole visit takes a minute.**

| | |
|---|---|
| 🗂️ **Every visit on one page** | Open a patient and their whole history is there, latest visit first: complaint, diagnosis, medicines and follow-up. |
| ✍️ **Prescriptions in a minute** | Dose, frequency like `1-0-1`, timing and duration. **Medicine suggestions** from the clinic's own past prescriptions; **Repeat last** copies the previous visit's medicines; follow-up in one tap. |
| 🌐 **Multi-language support** | Each user picks the app language; prescriptions print in English, Marathi or Hindi, letterhead and dates included. |
| 🖨️ **Your letterhead, your way** | Three templates, A5 or A4, three letterhead layouts, two clinic locations, live preview. Reprint any visit, even years old. |
| 🔒 **Your data stays with you** | No cloud and no online sign-up. Data lives on the clinic's own PC or server. |
| 👥 **Staff accounts, no fuss** | Add users, make them inactive, reset passwords. No roles to set up. |
| 💸 **Free** | The Windows app is free to download and use: no sign-up, no card, no trial that runs out. |

### Two ways to run it

| | 🖥️ Windows app | 🏥 On-premise |
|---|---|---|
| **Devices** | This computer only | Any PC, phone or tablet on the clinic network |
| **Users** | One at a time, each with their own login | Many at the same time |
| **Internet** | Not needed | Not needed on the clinic network |
| **Backups** | Automatic daily copy, plus one-click backup | On your server |
| **Setup** | EXE or MSI installer, no admin rights | Installed on a server the clinic buys |
| **Get it** | [cleenico.com/download](https://cleenico.com/download) | [Talk to us](https://cleenico.com/#contact) |

---

## Previews

> All names, phone numbers and cases below are demo data.

### Patient history
Every visit, latest first, with medicines and follow-up. One click opens the prescription of any visit.

<img src="img/screens/cleenico-patient-history.webp" alt="Patient history in Cleenico: every visit on one page, latest first" width="100%">

### New prescription
Visit, medicines, advice and follow-up on one screen. **Repeat last** fills in the previous visit's medicines.

<img src="img/screens/cleenico-new-prescription.webp" alt="Writing a new prescription in Cleenico" width="100%">

### Print or download
Built from the visit data every time, on your own letterhead, A5 or A4. On Windows the PDF goes straight to Downloads.

<img src="img/screens/cleenico-prescription-print.webp" alt="A prescription printed on the clinic's own letterhead" width="100%">

### Dashboard
Search any patient, today's visits and recently added patients at a glance.

<img src="img/screens/cleenico-dashboard.webp" alt="Cleenico dashboard" width="100%">

### Prescription template
Classic, Modern or Minimal, the letterhead layout and the paper size, with a live preview.

<img src="img/screens/cleenico-prescription-template.webp" alt="Prescription template settings with live preview" width="100%">

### On the phone
Fully responsive, with a bottom tab bar and bottom-sheet forms (on-premise).

<img src="img/screens/cleenico-mobile.webp" alt="Cleenico on a phone: dashboard, patient history, new prescription and new patient" width="100%">

<details>
<summary><strong>More previews</strong>: sign-in, patients, new patient, users, theme, dark mode</summary>

<br>

| | |
|---|---|
| <img src="img/screens/cleenico-sign-in.webp" alt="Sign-in page"><br><sub>Sign-in with the clinic's name</sub> | <img src="img/screens/cleenico-patient-list.webp" alt="Patient list"><br><sub>Patient list with live search</sub> |
| <img src="img/screens/cleenico-new-patient.webp" alt="New patient"><br><sub>New patient: age or date of birth</sub> | <img src="img/screens/cleenico-users.webp" alt="Users"><br><sub>Users: active or inactive, no roles</sub> |
| <img src="img/screens/cleenico-theme-settings.webp" alt="Theme settings"><br><sub>Theme colour</sub> | <img src="img/screens/cleenico-dashboard-dark-mode.webp" alt="Dashboard in dark mode"><br><sub>Dark mode</sub> |

<img src="img/screens/cleenico-patient-history-dark-mode.webp" alt="Patient history in dark mode" width="100%">

</details>

---

## What's in this repository

```
index.html              Home: product, patient history, platforms, prescriptions, security, FAQ, contact
previews/index.html     Previews: every app screenshot with captions, click to enlarge
download/index.html     Windows download page (reads /releases/latest.json)
terms/  privacy/  disclaimer/   Legal pages
css/style.css           All styles (hand-written, no framework)
js/main.js              Navbar, phone menu, FAQ animation, download info, cookie consent
fonts/                  Self-hosted fonts (Inter, IBM Plex Sans, JetBrains Mono, Roboto Condensed)
img/                    Logo, icons, share image (og.jpg), banner
img/screens/            App screenshots (WebP, demo data)
.htaccess               Clean URLs, HTTPS + non-www redirects, caching, file types
robots.txt  sitemap.xml  llms.txt  llms-full.txt  site.webmanifest  favicon.ico
releases/               Installers + latest.json (not in git, see below)
```

Every page is a folder with an `index.html`, served without the slash or the file name: `/download`, `/terms`, `/privacy`, `/disclaimer`. Typing `/download/` or `/download/index.html` redirects to `/download`.

## SEO and AEO

| | |
|---|---|
| **Head tags** | Unique title (`Cleenico - …`) and description per page, canonical URL, Open Graph and Twitter cards with `img/og.jpg` (1200×630), icons and web manifest |
| **Structured data** | JSON-LD `@graph`: Organization, WebSite, WebPage, SoftwareApplication (free offer, Windows 10/11, features, screenshots), FAQPage (mirrors the visible FAQ), BreadcrumbList on inner pages. No fake ratings or reviews |
| **Sitemap** | `sitemap.xml`: clean URLs with `lastmod`, plus image entries for the share image and screenshots |
| **Robots** | `robots.txt` welcomes search engines, AI search and answer engines (ChatGPT, Claude, Perplexity, Gemini and others) and link previews; only `/releases/` is skipped |
| **AI assistants** | `llms.txt` (short summary and links) and `llms-full.txt` (the whole site in Markdown, with screenshots and the FAQ) |
| **Images** | Descriptive file names (`cleenico-patient-history.webp`), WebP, alt text everywhere |

## Analytics and cookie consent

Google Analytics is in the `<head>` of every page with **Google Consent Mode v2**: analytics and ads are *denied* by default, so no cookie is set. The cookie card (bottom right, `js/main.js`) switches analytics to *granted* only when the visitor clicks **Accept**; ads always stay denied. **Cookie Settings** in the footer brings the card back. The Privacy Policy (section 3) describes exactly this.

## Changing CSS or JS

The site is behind Cloudflare, which caches `css/style.css` and `js/main.js`. Every page links them with a version, e.g. `/css/style.css?v=20261206`. **After changing either file, bump that number in all five pages** (today's date works), or visitors keep getting the old file.

## Run it locally

```bash
python -m http.server 8140
```

Then open http://localhost:8140. Clean URLs (`/download` without `index.html`) need Apache's `.htaccess`, so locally open `/download/` with the slash.

## Deploy (Hostinger)

1. Upload everything in this folder to `public_html` (keep `.htaccess`).
2. Copy the `releases/` folder next to it (see below).
3. Make sure Hostinger's free SSL is active: the site redirects to `https://cleenico.com`.
4. After big changes, submit `https://cleenico.com/sitemap.xml` again in Google Search Console and Bing Webmaster Tools.

## New Windows release

In the app repository run `pwsh desktop\releases.ps1`. It fills a `releases/` folder with the EXE, MSI and zip plus `latest.json` (version, date, sizes). Upload that folder to `public_html/releases/`: the download page picks up the new version, date, sizes and links by itself. Then update the version line in `llms-full.txt` and the `lastmod` of `/download` in `sitemap.xml`.

---

<p align="center">
  <img src="img/favicon.svg" width="28" height="28" alt=""><br>
  <sub><strong>Cleenico</strong> · Built for doctors · <a href="https://cleenico.com">cleenico.com</a></sub>
</p>
