# Asad Ali Rustam — Portfolio Website

A cinematic, production-ready portfolio website built with the **MERN stack** (MongoDB, Express.js, React.js, Node.js) featuring 3D animations, smooth scrolling, and a premium dark-mode design system.

![Portfolio Preview](./client/public/og-image.jpg)

---

## 🚀 Tech Stack

### Frontend
- **React.js** (Vite) — Fast, modern build tooling
- **Tailwind CSS v3** — Custom design tokens, no default theme look
- **Framer Motion** — Page transitions, scroll reveals, micro-interactions
- **GSAP + ScrollTrigger** — Advanced scroll-based animations
- **Three.js / React Three Fiber** — 3D floating geometric shapes in hero
- **Lenis** — Smooth inertia scrolling
- **Lucide React** — Beautiful, consistent icons

### Backend
- **Node.js + Express.js** — RESTful API server
- **MongoDB Atlas + Mongoose** — Database for projects & contact submissions
- **Nodemailer** — Contact form email notifications
- **Security** — helmet, cors, express-rate-limit, express-validator

---

## 📁 Project Structure

```
Asad_Ali_Portfolio/
├── client/                 # React + Vite frontend
│   ├── public/assets/      # Photos, resume, project screenshots
│   ├── src/
│   │   ├── components/     # Reusable UI + layout + 3D components
│   │   ├── sections/       # Page sections (Hero, About, Skills, etc.)
│   │   ├── context/        # Theme + Toast contexts
│   │   ├── services/       # API service layer
│   │   ├── data/           # Fallback static data
│   │   └── hooks/          # Custom React hooks
│   └── tailwind.config.js  # Design system tokens
├── server/                 # Express + MongoDB backend
│   ├── config/             # DB connection
│   ├── models/             # Mongoose schemas
│   ├── routes/             # API routes
│   ├── middleware/         # Rate limiter
│   ├── utils/              # Email utility
│   └── seed.js             # Database seed script
└── README.md
```

---

## ⚡ Quick Start

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (free tier works)
- Gmail account (for Nodemailer)

### 1. Clone the Repository

```bash
git clone https://github.com/asadalirustam/Asad_Ali_Portfolio.git
cd Asad_Ali_Portfolio
```

### 2. Setup the Frontend

```bash
cd client
cp .env.example .env
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` and works standalone using fallback data.

### 3. Setup the Backend

```bash
cd server
cp .env.example .env
# Edit .env with your MongoDB URI and email credentials
npm install
npm run seed    # Seed the database with project data
npm run dev     # Start the dev server
```

The backend runs on `http://localhost:5000`.

### Environment Variables

#### Client (`client/.env`)
| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend API URL (default: `http://localhost:5000/api`) |

#### Server (`server/.env`)
| Variable | Description |
|---|---|
| `PORT` | Server port (default: `5000`) |
| `MONGO_URI` | MongoDB Atlas connection string |
| `CLIENT_URL` | Frontend URL for CORS (default: `http://localhost:5173`) |
| `EMAIL_USER` | Gmail address for sending contact emails |
| `EMAIL_PASS` | Gmail App Password ([how to create](https://support.google.com/accounts/answer/185833)) |
| `NODE_ENV` | `development` or `production` |

---

## 🎨 Customization

### Replacing Placeholder Assets

1. **Profile Photo**: Replace `client/public/assets/asad-photo.jpg`
2. **Resume PDF**: Add `client/public/assets/Asad_Ali_Rustam_Resume.pdf`
3. **Project Screenshots**: Add WebP images to `client/public/assets/projects/`:
   - `uni-lms.webp`
   - `school-lms.webp`
   - `merchant.webp`
   - `travelling-owl.webp`
4. **OG Image**: Replace `client/public/og-image.jpg` (1200x630px recommended)

### Color Palette

The custom palette is defined in `client/tailwind.config.js` and `client/src/index.css`:

| Role | Color | Hex |
|---|---|---|
| Primary Background | Charcoal Navy | `#0B0F14` |
| Card Background | Slate Charcoal | `#161B22` |
| Primary Accent | Steel Blue | `#7FA8C9` |
| Secondary Accent | Forest Green | `#3C5A45` |
| Highlight / CTA | Warm Gold | `#C9A24B` |
| Body Text | Off White | `#EDEFF2` |
| Muted Text | Cool Grey | `#9AA4B2` |

---

## 🌐 Deployment

### Frontend → Vercel
1. Import the `client` directory on [vercel.com](https://vercel.com)
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Add environment variable: `VITE_API_URL` = your deployed backend URL

### Backend → Render / Railway
1. Import the `server` directory
2. Set start command: `npm start`
3. Add all environment variables from `server/.env.example`
4. Run `npm run seed` via the shell to populate the database

### Database → MongoDB Atlas
1. Create a free cluster at [mongodb.com](https://www.mongodb.com/cloud/atlas)
2. Add your server IP to the network access whitelist (or allow `0.0.0.0/0` for Render)
3. Copy the connection string to `MONGO_URI`

---

## 📬 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/projects` | List all projects (sorted by order) |
| `GET` | `/api/projects/:id` | Get a single project |
| `POST` | `/api/contact` | Submit contact form (validated) |
| `GET` | `/api/health` | Health check |

---

## 📄 License

MIT © Asad Ali Rustam
