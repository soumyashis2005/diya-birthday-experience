# 🎂 Happy Birthday Diya ❤️

A Beautiful Interactive Romantic Birthday Experience.

---

## Table of Contents

- [Project Overview](#-project-overview)
- [Features](#-features)
- [Technology Stack](#️-technology-stack)
- [Project Structure](#-project-structure)
- [Installation and Local Setup](#-installation-and-local-setup)
- [Deployment on Vercel](#-deployment-on-vercel)
- [Custom Domain Configuration](#-custom-domain-configuration)
- [Image and Asset Privacy](#-image-and-asset-privacy)
- [GitHub Contribution and Update Workflow](#-github-contribution-and-update-workflow)
- [Project Screenshots](#-project-screenshots)
- [Design and Accessibility](#-design-and-accessibility)
- [License](#-license)

---

## ✨ Project Overview

This repository contains a personalized static romantic birthday website created for **Diya**. Designed as an interactive digital love story rather than a static greeting page, it combines editorial typography (`Playfair Display`, `Great Vibes`, and `Poppins`) with real-time Canvas particle effects, 3D CSS transforms, personal photographs, relationship milestones, music controls, and interactive birthday surprises.

---

## 💖 Features

| Category | Implemented Features |
| :--- | :--- |
| **Opening & Hero** | • **Cinematic Loading Screen**: Warm ivory stage with golden dust Canvas particles, SVG floral drawing, glowing heart, and *"A Special Day For Someone Special"* transition<br>• **Animated Hero Section**: *"Happy Birthday, Diya"* with framed personal portrait, botanical florals, floating hearts, subtle parallax, and *"Enter Our Love Story"* CTA |
| **Countdown** | • **Live Birthday Countdown (`Asia/Kolkata`)**: Real-time Days, Hours, Minutes, and Seconds countdown to **22 December** (handling leap years and year rollovers without exposing full date of birth)<br>• **Celebration Preview**: Zero-hour celebration state (*"It's Your Special Day, Diya!"*) plus a manual **Preview Birthday Celebration** toggle |
| **Story & Memories** | • **Relationship Timeline**: Animated vertical timeline preserving original milestones (July 2025 – February 2026)<br>• **First Meeting Memories**: 15 March 2026 keepsake presentation preserving every original detail<br>• **Interactive Polaroid & Photo Gallery**: All 6 personal photographs with natural tilt, hover lift, heart reactions, full-screen lightbox, keyboard navigation, and mobile touch swipe<br>• **Digital Scrapbook**: 4-spread interactive album with 3D page-turn transitions and handwritten typography<br>• **Why I Love You**: All 9 original reasons in interactive glowing cards with floating heart reactions |
| **Letter & Surprises** | • **Interactive 3D Envelope & Handwritten Letter**: Golden heart wax seal breaking, 3D flap opening, emerging letter, gliding fountain-pen animation writing the original letter word-for-word, SVG heart signature, and Replay button<br>• **Interactive 3D Birthday Cake**: Layered cream-and-strawberry cake with 5 independently animated flames, **Blow Candles** with smoke trails, **Cut The Cake** knife animation, separated 3D cake slice revealing inner layers, confetti, and Replay/Reset<br>• **Magical 3D Gift Box**: Champagne-gold box with untying rose-pink ribbon, lifting bow, rotating 3D lid, golden light, *"Some gifts cannot be wrapped. You are my favourite gift."*, and close/reopen toggle<br>• **Secret Love Vault**: Glowing locked heart with turning golden key, sliding vault doors, secret message, floating hearts, and Lock & Replay |
| **Night Sky & Finale** | • **Our Love Constellation**: Interactive Canvas night sky with twinkling stars, gradually forming heart constellation lines, and clickable star memory popups<br>• **Our Future Dreams**: Editable future dream cards<br>• **Background Music Player**: User-initiated rotating vinyl player for `birthday.mp3` with visualizer, play/pause, mute/unmute, volume slider, and smooth fade-in/out<br>• **Ambient Particles, Hearts & Finale**: Canvas falling rose petals, glowing hearts, golden dust, twinkling stars, double-click heart reactions, physics fireworks, deep burgundy Grand Finale (*"I LOVE YOU FOREVER ❤️"*), and **Watch Our Story Again** reset |
| **UI & Responsiveness** | • **Premium Romantic UI Design**: Warm Ivory (`#FFF9F3`), Champagne Gold (`#E8D5B7`), Soft Blush (`#F5DDE2`), Dusty Rose (`#C98791`), Deep Burgundy (`#572B3A`), and Muted Sage (`#A8B5A0`)<br>• **Responsive Mobile Design**: Adaptive layouts across desktop, tablet, and mobile viewports with scroll progress indicator, back-to-top button, and mobile drawer menu |

---

## 🛠️ Technology Stack

| Layer | Technologies Used |
| :--- | :--- |
| **Markup & Styling** | HTML5, CSS3 (Custom Properties, Grid, Flexbox, 3D Transforms, Keyframes) |
| **Scripting & Motion** | Vanilla JavaScript (ES6+), SVG Animations, HTML5 Canvas, Web Animations API, `requestAnimationFrame`, `IntersectionObserver` |
| **Icons & Typography (CDN)** | [Lucide Icons](https://lucide.dev/), [Google Fonts](https://fonts.google.com/) (`Playfair Display`, `Great Vibes`, `Poppins`) |

---

## 📁 Project Structure

```text
birthday-website/
├── index.html                        # Root HTML document and all experience sections
├── README.md                         # Project documentation
└── assets/
    ├── audio/
    │   └── birthday.mp3              # Background birthday melody (user-triggered)
    ├── css/
    │   ├── animations.css            # Keyframes, scroll reveals, and reduced-motion rules
    │   ├── cake.css                  # 3D layered cake, candles, knife, and slice styles
    │   ├── gift-v4.css               # 3D champagne-gold gift box and ribbon styles
    │   ├── responsive.css            # Breakpoints for laptop, tablet, and mobile devices
    │   └── style.css                 # Design tokens, core layout, scrapbook, vault, constellation, letter, and finale
    ├── images/
    │   ├── gallery/
    │   │   ├── photo-1.webp          # Personal memory photograph 1
    │   │   ├── photo-2.webp          # Personal memory photograph 2
    │   │   ├── photo-3.webp          # Personal memory photograph 3
    │   │   ├── photo-4.webp          # Personal memory photograph 4
    │   │   ├── photo-5.webp          # Personal memory photograph 5
    │   │   └── photo-6.webp          # Personal memory photograph 6
    │   ├── hero/
    │   │   └── diya-hero.png         # Hero portrait photograph
    │   └── icons/
    │       └── favicon.png           # Site favicon
    └── js/
        ├── cake.js                   # Independent candle flames, blow logic, knife cut, and slice reset
        ├── effects.js                # Ambient particles, physics fireworks, confetti, cursor glow, double-click hearts
        ├── features.js               # Live IST countdown, 3D scrapbook, secret love vault, love constellation
        ├── gift-v4.js                # 3D gift box untying, lid rotation, and open/close state
        ├── main.js                   # Intro screen, navigation, parallax, 3D tilt, and full story replay
        └── ui.js                     # Progress bar, vinyl music player, lightbox, 3D envelope, fountain-pen letter, finale
```

Core source files: [index.html](index.html) · [style.css](assets/css/style.css) · [main.js](assets/js/main.js) · [features.js](assets/js/features.js) · [ui.js](assets/js/ui.js) · [effects.js](assets/js/effects.js) · [cake.js](assets/js/cake.js) · [gift-v4.js](assets/js/gift-v4.js)

---

## 💻 Installation and Local Setup

Because this is a pure static site with relative asset paths, no package installation or build step is required.

1. **Clone the repository**

   ```bash
   git clone https://github.com/<your-username>/<your-repo-name>.git
   ```

2. **Open the project folder**

   ```bash
   cd <your-repo-name>
   ```

3. **Run the website locally**

   - **Option A — VS Code Live Server**: Open the folder in VS Code, right-click [index.html](index.html), and select **Open with Live Server**.
   - **Option B — Python HTTP Server**:

     ```bash
     python -m http.server 5500
     ```

   - **Option C — Node.js Static Server**:

     ```bash
     npx serve .
     ```

4. **Access the website**

   Open `http://localhost:5500` (or the port shown by your local server) in your browser.

---

## 🚀 Deployment on Vercel

1. **Create a Vercel Account**: Sign up or log in at [Vercel](https://vercel.com/).
2. **Connect GitHub**: Link your GitHub account under **Account Settings → Git Integrations** (or during project import) and grant Vercel access to your repository.
3. **Import the Private Repository**: From the Vercel dashboard, click **Add New → Project** and import your private repository.
4. **Select Framework Preset**: Set **Framework Preset** to **Other** (static HTML/CSS/JS site).
5. **Configure Root Directory**: Keep **Root Directory** set to `./` (where `index.html` is located).
6. **Configure Build Settings**: Leave **Build Command** empty (no build step needed) and set **Output Directory** to `.` (or leave default for static root).
7. **Deploy the Website**: Click **Deploy**. Vercel will serve `index.html` and all `assets/` over HTTPS.
8. **Automatic Deployments**: Once connected, every new push to your production branch (such as `main`) automatically triggers a fresh deployment on Vercel.

---

## 🌐 Custom Domain Configuration

To attach an existing custom domain to your Vercel project:

1. **Add Domain in Vercel**: Open your project in the Vercel dashboard and go to **Settings → Domains**, then enter your domain name and click **Add**.
2. **Configure DNS Records**: Add the DNS records (`A` record for the root/apex domain and/or `CNAME` record for `www`) at your domain registrar exactly as displayed in your Vercel Domains panel.
3. **Verify DNS Propagation**: Wait for DNS changes to propagate; Vercel will automatically verify the records in **Settings → Domains** (check status until it shows **Valid Configuration**).
4. **Enable HTTPS**: Vercel automatically provisions and renews an SSL/TLS certificate for your domain once DNS verification succeeds, serving the site over HTTPS.
5. **Root and `www` Domain Setup**: Add both your root domain and `www` subdomain in **Settings → Domains**, then choose one as the primary domain and configure the other to redirect cleanly to it inside the Vercel domain settings.

---

## 🔒 Image and Asset Privacy

- **Local Repository Storage**: All personal photographs (`assets/images/hero/diya-hero.png`, `assets/images/gallery/photo-1.webp`–`photo-6.webp`) and audio (`assets/audio/birthday.mp3`) are stored locally inside the repository and referenced via relative paths. No external image hosting service is used.
- **`.gitignore` Behavior**: Any files or folders listed in a `.gitignore` file are excluded from Git tracking and therefore will not be pushed to GitHub or automatically deployed to Vercel unless uploaded separately.
- **No Exposed Secrets**: This static frontend site uses no API keys, environment variables, backend endpoints, or private credentials.
- **Public URL Visibility**: Even when hosted from a **private** GitHub repository, a deployed public Vercel URL is accessible to anyone who knows or receives the link. Avoid deploying sensitive personal details you do not want visible at that URL (for instance, the countdown intentionally displays only **22 December** without exposing a full birth date).

---

## 🔄 GitHub Contribution and Update Workflow

After editing content, dreams, styles, or assets locally, push your updates to GitHub:

```bash
git add .
git commit -m "Update birthday website"
git push origin main
```

When your repository is connected to Vercel, pushing to `main` automatically starts a new deployment so your live site stays up to date within seconds.

---

## 📸 Project Screenshots

Screenshots can be added to a `docs/` or `screenshots/` folder and linked below when available:

| Desktop Hero & Countdown | Polaroid Gallery & Scrapbook |
| :---: | :---: |
| *Screenshot placeholder — Hero & Live Countdown* | *Screenshot placeholder — Polaroid Wall & 3D Scrapbook* |

| Envelope, Cake & Gift Box | Constellation & Grand Finale |
| :---: | :---: |
| *Screenshot placeholder — Interactive Celebrations* | *Screenshot placeholder — Night Sky & Finale* |

---

## ♿ Design and Accessibility

- **Responsive Breakpoints**: [responsive.css](assets/css/responsive.css) adapts layouts cleanly at `1200px`, `992px`, `768px`, and `480px` with mobile drawer navigation, touch-friendly controls, mobile swipe support in the lightbox, and horizontal overflow prevention (`overflow-x: clip`).
- **Keyboard & Screen Reader Support**: Interactive controls (envelope, Polaroid triggers, lightbox navigation/Escape, scrapbook buttons, constellation stars, gift box, vault lock, and music controls) support keyboard activation and use `aria-label`, `aria-expanded`, `aria-pressed`, `aria-live`, and dialog attributes.
- **Performance & Motion Care**: Gallery and scrapbook images use `loading="lazy"`, animations run on CSS transforms/opacity and `requestAnimationFrame`, decorative animations pause when the tab is hidden (`visibilitychange`), and `@media (prefers-reduced-motion: reduce)` disables pointer-driven 3D card tilt and floral scroll parallax transforms.

---

## 📄 License

This project has **no open-source license**.

All personal photographs (`assets/images/`), private birthday letters, personal memories, audio (`assets/audio/birthday.mp3`), and custom content are private and belong exclusively to their creator. They may not be copied, redistributed, republished, or used in other projects without explicit permission.
