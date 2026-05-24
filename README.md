# ⚡ ZenFlow — Premium Productivity & Focus Dashboard

ZenFlow is an elegant, modern, high-performance Single Page Application (SPA) designed to help developers and creatives attain peak alpha states and streamline their daily workflow. Combining a precision Pomodoro focus timer, a smart categorizable task manager, and a GitHub-contributions-style Habit Board, ZenFlow presents an ultra-premium, interactive dashboard that keeps your workspace responsive and alive.

---

## ✨ Key Features

- **🔮 Sleek Glassmorphic Aesthetic**: Curated theme styling featuring fluid, premium glass cards (`backdrop-filter`), vibrant responsive background blobs, and customized HSL color systems.
- **⏱️ SVG Circular Focus Ring**: Custom-drawn high-performance SVG progress ring mapping exactly to Pomodoro, Short Break, or Long Break countdown intervals.
- **🎵 Synthetic Web Audio Engine**: Integrated focus chime synthesiser built natively on the **HTML5 Web Audio API** (AudioContext). Absolutely 100% self-contained sound effects with zero external media files to load.
- **🟩 Habit Matrix Graph**: Interactive grid graphic tracking completions of habits across a rolling 4-week window, mimicking GitHub's commit contributions.
- **📊 Real-time Visual Analytics**: Clean, lightweight, animated CSS bar graphs evaluating focus stats, completed task percentages, and habit consistency dynamically.
- **🌓 Adaptive Theme Engine**: Instantly switch between glass-dark and light-contrast modes with persistent preferences loaded from local storage.
- **⚡ Zero Dependencies**: Handcrafted utilizing semantic HTML5, pure CSS custom variables, and Vanilla Javascript. Lightning fast load time.

---

## 🛠️ Architecture & Technology Stack

- **Structure**: Semantic HTML5 (Header, Aside, Main, Section, Nav, Footer, Label, Form, Input).
- **Styling**: Vanilla CSS3 Custom Property Token System, HSL Color Ranges, Glassmorphic variables, Flex & Grid layout grids, Transition matrices, and micro-animations.
- **Logic**: ES6+ Vanilla Javascript, event-driven state modules, reactive LocalStorage syncing, synthesized sound engines.
- **Icons**: Hand-optimized, inline SVG icons representing clear visual labels.
- **Fonts**: High-end modern Google Fonts integrations ("Outfit" and "Plus Jakarta Sans").

---

## 🚀 Getting Started

Since ZenFlow has zero compilation scripts or external dependencies, starting it is incredibly simple:

1. Clone or download the repository files.
2. Open `index.html` directly in any modern, HTML5-compliant web browser.
3. *Alternative (Recommended)*: Run any simple development server in the directory:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js
   npx serve .
   ```
4. Access `http://localhost:8000` or the corresponding address to start your session.

---

## 🎨 Design Principles & Aesthetics

- **Color Palettes**: Sleek deep space base color systems backed by electric purple, neon cyan, gold-amber, and coral-red HSL variables.
- **Responsive Fluidity**: Dynamic typography scaling and media-query grid adjustments shifting seamlessly between Ultra-Wide desktops, compact laptops, tablets, and mobile handsets.
- **Interactive Skew**: Background decorative blobs skew and float dynamically based on pointer coordinates (`mousemove`) to evoke premium, responsive layers.
