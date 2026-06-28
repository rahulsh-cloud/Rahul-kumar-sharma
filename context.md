# 📁 Portfolio Project — Context File
> **Auto-updated after every prompt.**  
> Last Updated: 2026-06-25

---

## 👤 Owner Information

| Field | Value |
|-------|-------|
| **Full Name** | Rahul Kumar Sharma |
| **Role/Title** | Aspiring Data Scientist |
| **Degree** | B.Tech — Computer Science Engineering |
| **University** | Jaypee University Anoopshahr |
| **Duration** | 2024–2028 |
| **CGPA** | 7.2 |
| **Email** | rahul.sharma15855@gmail.com |
| **Phone** | +91 76680XXXXX |
| **Location** | Greater Noida, Uttar Pradesh, India |

---

## 📂 Project File Structure

```
/Users/rahulsharma/portfolio/
├── index.html      ← Main portfolio HTML (all sections)
├── style.css       ← Full dark-theme CSS (glassmorphism, animations)
├── script.js       ← JavaScript (particles, typed text, scroll animations)
└── context.md      ← This file (project context, updated per prompt)
```

---

## 🎨 Design System

### Theme
- **Mode**: Dark
- **Primary Background**: `#030712` (near-black)
- **Secondary Background**: `#0d1117`
- **Glass/Card**: `rgba(255,255,255,0.04)` — glassmorphism

### Color Palette
| Token | Value | Use |
|-------|-------|-----|
| `--accent-purple` | `#7c3aed` | Primary accent |
| `--accent-cyan` | `#06b6d4` | Secondary accent / highlights |
| `--accent-violet` | `#8b5cf6` | Tags, links |
| `--gradient-primary` | `135deg, #7c3aed → #06b6d4` | Buttons, headings |
| `--text-primary` | `#f1f5f9` | Main text |
| `--text-secondary` | `#94a3b8` | Body text |
| `--text-muted` | `#475569` | Labels, hints |

### Typography
- **Main font**: `Outfit` (Google Fonts) — weights 300–900
- **Mono font**: `JetBrains Mono` — code, labels, logo

### Effects
- Glassmorphism cards with `backdrop-filter: blur`
- Custom glow cursor (follows mouse)
- 3D parallax galaxy starfield background
- Scroll-reveal animations (IntersectionObserver)
- Orbit animation on hero avatar
- Typed text effect in hero
- Counter animations for CGPA/Projects/Certs stats
- Smooth gradient scrollbar

---

## 🗂️ Sections Implemented

| # | Section ID | Content |
|---|-----------|---------|
| 1 | `#hero` | Name, typed title, bio, contact meta, avatar with orbit, stat cards |
| 2 | `#about` | Summary text, education card, personal info cards |
| 3 | `#skills` | 7 skill categories with color-coded tags by proficiency |
| 4 | `#projects` | 1 featured project card — AI Dashboard Productivity |
| 5 | `#certificates` | 13 certificate cards (5 original + 8 new: C++ Bootcamp, Python Bootcamp, AWS Workshop, The Big Shift 1.0, Algo-Chase, Deloitte, TCS NQT, ToughUE AI Quiz) |
| 6 | `#achievements` | 9 achievement cards (Added Club Member & Joint Secretary) |
| 7 | `#languages-section` | English + Hindi with animated progress bars |
| 8 | `#contact` | Contact info cards + working form (simulated send) |
| Footer | `#footer` | Logo, credit, copyright, back-to-top |

---

## ⚙️ Skills Data

### Programming Languages
`C` (Intermediate) · `C++` (Intermediate) · `Python` (Advanced)

### Front-End
`HTML` (Advanced) · `CSS` (Intermediate) · `JavaScript` (Intermediate)

### Back-End
`Python` (Intermediate)

### Database
`MySQL` (Intermediate) · `DBMS` (Intermediate)

### DSA
`Data Structures` (Intermediate) · `Algorithms` (Intermediate) · `Problem Solving` (Beginner)

### Tools
`GitHub` (Intermediate) · `VS Code` (Advanced) · `Canva` (Intermediate)

### AI Tools
`ChatGPT` (Advanced) · `Gemini` (Advanced) · `GitHub Copilot` (Intermediate)

---

## 🧩 JavaScript Features

| Feature | Implementation |
|---------|---------------|
| Typed text | Custom typewriter, 5 strings, delete + retype |
| Galaxy Motion | 3D parallax starfield with variable speeds and glow |
| Cursor glow | `mousemove` radial gradient follower |
| Scroll reveal | `IntersectionObserver` on cards/sections |
| Orbit animation | `requestAnimationFrame`, 3 dots, 360° orbit |
| Counter animation | Smooth number count-up on scroll |
| Language bars | Width animation triggered by IntersectionObserver |
| Contact form | Validation + simulated async send with feedback |
| Active nav | Highlights current section's nav link on scroll |
| Mobile nav | Hamburger toggle with slide-in panel |

---

## 📱 Responsive Breakpoints

| Breakpoint | Changes |
|-----------|---------|
| ≤ 1024px | About grid → 1 column; contact grid → 1 column |
| ≤ 768px | Hero stacked vertically; mobile nav drawer; single-col grids |
| ≤ 480px | Skills → 1 col; hero meta stacked; language cards full-width |

---

## 🔧 Technologies Used

- **HTML5** — Semantic markup, SEO meta tags, ARIA labels
- **CSS3** — Custom properties, Grid, Flexbox, animations, `@keyframes`
- **Vanilla JavaScript (ES6+)** — No libraries or frameworks

---

## 📝 Changelog

### v1.6.0 — 2026-06-27 (Prompt 7)
**Visual Overhaul**
- Replaced the "RKS" initials avatar with the uploaded profile photo.
- Replaced the network particle background with a "Galaxy Live Motion" 3D parallax starfield background.
- Context file updated.

---

### v1.5.0 — 2026-06-27 (Prompt 6)
**Achievements Update**
- Replaced "Club Memberships" with "Club Member" title.
- Added "Joint Secretary of Social Works Club" detail to the description.

---

### v1.4.0 — 2026-06-27 (Prompt 5)
**Various Profile Updates**
- Masked phone number to +91 76680XXXXX for privacy
- Updated location from Bulandshahr to Greater Noida
- Moved JavaScript from Programming Languages and Back-End to Front-End
- Removed Vercel from Tools
- Added new achievement: "Club Memberships" (Member of coding clubs and social club in college)
- Total achievements increased to 9
- Context file updated

---

### v1.3.0 — 2026-06-27 (Prompt 4)
**Achievements Section — Replaced 2 Cards with 4 New Cards**
- Removed "Hackathon Participant" and "AI Tools Power User"
- Added "Self-Learning Projects" (Completed multiple self-learning projects in AI, Web Development, and Programming.)
- Added "DSA Skill Development" (Consistently improving Data Structures & Algorithms skills.)
- Added "Tech Exploration" (Exploring Data Science and AI technologies through hands-on projects.)
- Added "Internship Offers" (Selected for internship opportunities from two companies (Offer Letters).)
- Total achievement cards increased from 6 to 8.

---

### v1.2.0 — 2026-06-25 (Prompt 3)
**Certificates Section — Added 8 New Certificates**
- ⚡ C++ Bootcamp (Bootcamp / Online)
- 🐍 Python Bootcamp (Bootcamp / Online)
- ☁️ AWS Training Workshop (Amazon Web Services)
- 🚀 The Big Shift 1.0 (Tech Event — gold 🏅 ribbon)
- 🧩 Algo-Chase (Competitive Programming — gold 🏅 ribbon)
- 📈 Data Analytics Job Simulation by Deloitte (Forage)
- 💻 4-Week Course on TCS NQT by GeeksforGeeks
- 🤖 Coding Quiz — ToughUE AI by Unstop (gold 🏅 ribbon)
- Added `cert-ribbon--event` CSS class (gold gradient) to distinguish participation events from verified courses
- Total certificates: **13**
- Context file updated

---

### v1.1.0 — 2026-06-25 (Prompt 2)
**Projects Section — Replaced with AI Dashboard Productivity**
- Removed: Personal Portfolio Website, Data Analysis Dashboard, ML Prediction Model
- Added: **AI Dashboard Productivity** — single featured wide card
- New `project-card--featured` CSS class with gradient border on hover
- Added `project-highlights` row (4 feature pills: AI Insights, Data Viz, Automation, Responsive)
- Tech stack updated: Python, JavaScript, ChatGPT API, Gemini API, HTML/CSS, MySQL
- `projects-grid--single` layout: centered, max-width 820px
- Context file updated

---

### v1.0.0 — 2026-06-25 (Prompt 1)
**Initial Build**
- Created full portfolio from scratch
- All 8 sections implemented
- Dark theme with purple-cyan gradient palette
- Custom cursor glow
- Particle canvas background
- Typed text hero
- Orbit animation on avatar
- Scroll reveal with IntersectionObserver
- Counter animations on hero stats
- 7 skill categories with proficiency levels
- 3 project cards
- 5 certificate cards with ribbon
- 6 achievement cards
- Language bars with animated width
- Contact form with simulated send
- Fully responsive (mobile + desktop)
- SEO meta tags included
- Context file created

---

## 🔮 Pending / Future Prompts
*(will be updated as user requests changes)*

- [ ] Add real project GitHub/demo links
- [ ] Add real certificate verification links
- [ ] Add social media links (LinkedIn, GitHub profile)
- [ ] Add resume/CV download button
- [ ] Potentially add a blog/notes section
