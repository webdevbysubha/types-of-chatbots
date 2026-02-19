<div align="center">

# 🤖 Subha's Chatbot Lab

**Learn Chatbots by Interacting, Not Just Reading**

A modern, educational web app that teaches different types of chatbots through **live, clickable demos** — built for students and faculty.

[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite)](https://vitejs.dev/)
[![React Router](https://img.shields.io/badge/React_Router-6-CA4245?style=flat-square&logo=react-router)](https://reactrouter.com/)

</div>

---

## ✨ What's Inside

- **Dark, modern UI** — Navy/charcoal theme with clear typography and smooth interactions  
- **6 chatbot types** — From rule-based to generative AI, each with a dedicated demo  
- **Live demos** — Real chat UIs you can use in class or for self-learning  
- **Educational blurbs** — Short “How this works” sections with student-friendly bullet points  
- **Fully responsive** — Mobile (messaging-style) and desktop (dashboard-style)  
- **About & Contact** — Lab intro and a contact form (optional backend for submissions)

---

## 🧩 Chatbot Types

| Type | Bot | Description | Demo |
|------|-----|-------------|------|
| **Rule-Based** | SubhaRules Bot | IF–ELSE rules and keywords; shows limitations of fixed logic | [Try Live Demo](/demo/rules) |
| **Menu-Based** | SubhaMenu Bot | WhatsApp-style buttons; guided flow with predefined options | [Try Live Demo](/demo/menu) |
| **AI-Powered** | SubhaAI Bot | ML/NLP to understand intent and improve conversations | [Try Live Demo](/demo/ai) |
| **Hybrid** | SubhaFusion Bot | Combines rules, menus, and NLP for flexible conversations | [Try Live Demo](/demo/fusion) |
| **Virtual Assistant** | SubhaVoice Bot | Voice-enabled assistant (external) | [Try Live Demo](https://virtualassistant-bysubha.netlify.app/) |
| **Generative AI** | SubhaGen Bot | LLM-powered, human-like responses (external) | [Try Live Demo](http://subhagpt.vercel.app/) |

*SubhaVoice and SubhaGen open in a new tab; the rest run inside this app.*

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ and **npm**

### Install & Run

```bash
# Clone (or navigate to) the project
cd ChatBot

# Install dependencies
npm install

# Start development server
npm run dev
```

Then open **http://localhost:5173** in your browser.

---

## 📜 Available Scripts

| Command | Description |
|--------|-------------|
| `npm run dev` | Start Vite dev server (default: port 5173) |
| `npm run build` | Production build (output in `dist/`) |
| `npm run preview` | Serve the production build locally |
| `npm run server` | Start optional Express API (port 3001) for contact form |

---

## 📁 Project Structure

```
ChatBot/
├── public/           # Static assets (e.g. bot.gif, hero image)
├── server/           # Optional Express API (contact form)
├── src/
│   ├── components/   # Layout, CardIcon, HeroIllustration, ChatWindow, DemoLayout
│   ├── data/        # chatbots.js (bot config: names, paths, external URLs)
│   ├── pages/       # Home, About, Contact + demos (Rules, Menu, AI, Fusion, etc.)
│   ├── styles/      # Global, Home, Demo, About, Contact, chat CSS
│   ├── App.jsx      # Routes and scroll behavior
│   └── main.jsx     # Entry point
├── package.json
└── README.md
```

---

## 🔧 Optional: Contact Form Backend

The contact page can submit to an API instead of (or in addition to) client-side handling.

1. In one terminal: `npm run server` (starts Express on port **3001**).  
2. In another: `npm run dev`.  
3. Vite proxies `/api` to the server. The server accepts **POST `/api/contact`** and returns success; it does **not** send email by default — you can plug in your own mailer.

**Production:** After `npm run build`, run `NODE_ENV=production node server/index.js` to serve the built app and the contact API together.

---

## 🛠 Tech Stack

| Layer | Tech |
|-------|------|
| **Frontend** | React 18, Vite 5, React Router 6 |
| **Styling** | Plain CSS (no UI framework) — custom dark theme and chat layouts |
| **Backend** | Node (Express) — optional; used for contact form API only |
| **Other** | EmailJS (browser) for optional client-side contact handling |

---

## 🖼 Hero & Assets

The hero section uses an image from `public/`. For a transparent background, replace the asset with a version processed in [remove.bg](https://www.remove.bg) or similar; keep the same filename and aspect ratio for consistent layout.

---

## 👤 Author

**Subha Mondal**  
Built for students and faculty to explore and demo chatbot types in class.

---

<div align="center">

*If you find this useful, consider giving it a ⭐.*

</div>
