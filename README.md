<img src="docs/banner.png" alt="Portfolio Website: Full-stack portfolio with Next.js and FastAPI." width="100%">

A modern, full-stack portfolio website showcasing projects, experience, skills, and achievements. Built with Next.js 15, FastAPI, and Tailwind CSS v4.

![Portfolio](https://img.shields.io/badge/Next.js-15.5.0-black?style=flat&logo=next.js)
![FastAPI](https://img.shields.io/badge/FastAPI-Latest-009688?style=flat&logo=fastapi)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38B2AC?style=flat&logo=tailwind-css)

## ✨ Features

- **🎨 Modern UI/UX** - Clean, professional design with Tailwind CSS v4
- **📱 Fully Responsive** - Works seamlessly on all devices
- **🚀 Fast Performance** - Built with Next.js 15 and Turbopack
- **📊 Dynamic Content** - All data served from FastAPI backend
- **📧 Contact Form** - Email notifications via Gmail SMTP
- **🎓 Certifications** - Clickable certificate links to Google Drive
- **💼 Work Experience** - Timeline view with internship certificates
- **🔗 Live Projects** - Project showcase with images and links

## 🏗️ Tech Stack

### Frontend
- **Next.js 15.5.0** - React framework with Turbopack
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Styling
- **Lucide React** - Icons
- **Framer Motion** - Animations

### Backend
- **FastAPI** - Modern Python web framework
- **SQLAlchemy** - Database ORM
- **SQLite** - Database
- **Pydantic** - Data validation
- **Python SMTP** - Email notifications

## 📁 Project Structure

```
Portfolio_Saugnik/
├── src/                      # Frontend source code
│   ├── app/                  # Next.js app directory
│   │   ├── page.tsx         # Home page
│   │   ├── about/           # About page
│   │   ├── projects/        # Projects page
│   │   ├── experience/      # Experience page
│   │   ├── skills/          # Skills page
│   │   ├── blog/            # Blog page
│   │   └── contact/         # Contact page
│   ├── components/          # Reusable components
│   └── lib/                 # API client & utilities
├── backend/                 # Backend source code
│   ├── app/
│   │   ├── main.py         # FastAPI application
│   │   ├── models/         # Database models
│   │   ├── routers/        # API endpoints
│   │   ├── utils/          # Email service, etc.
│   │   └── config.py       # Configuration
│   ├── portfolio.db        # SQLite database
│   └── seed.py            # Database seeding script
└── public/                 # Static assets
    └── projects/           # Project images
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** 20+ and npm
- **Python** 3.9+
- **Git**

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/saugnik/Portfolio_Saugnik.git
cd Portfolio_Saugnik
```

### 2️⃣ Backend Setup

#### Install Python Dependencies

```bash
cd backend
pip install -r requirements.txt
```

#### Configure Environment Variables

Create a `.env` file in the `backend/` directory:

```env
# Database
DATABASE_URL=sqlite:///./portfolio.db

# JWT
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=15
REFRESH_TOKEN_EXPIRE_DAYS=7

# Email (Gmail SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-gmail-app-password
EMAIL_FROM=your-email@gmail.com

# Admin
ADMIN_EMAIL=your-email@gmail.com
ADMIN_PASSWORD=admin123

# CORS
FRONTEND_URL=http://localhost:3000
```

**📧 Gmail App Password Setup:**
1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Enable 2-Step Verification
3. Go to [App Passwords](https://myaccount.google.com/apppasswords)
4. Create an app password for "Portfolio"
5. Copy the 16-character password to `SMTP_PASSWORD`

#### Seed the Database

```bash
python seed.py
```

#### Start the Backend Server

```bash
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Backend will be available at: **http://localhost:8000**

API Documentation: **http://localhost:8000/docs**

### 3️⃣ Frontend Setup

#### Install Dependencies

```bash
cd ..  # Back to root directory
npm install
```

#### Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

#### Start the Development Server

```bash
npm run dev
```

Frontend will be available at: **http://localhost:3000**

## 🎯 Available Scripts

### Frontend

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

### Backend

```bash
# From backend/ directory
python -m uvicorn app.main:app --reload    # Development server
python seed.py                              # Seed database
```

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/projects` | Get all projects |
| GET | `/api/experience` | Get work experience |
| GET | `/api/education` | Get education history |
| GET | `/api/skills` | Get skills by category |
| GET | `/api/certifications` | Get certifications |
| GET | `/api/awards` | Get awards & achievements |
| GET | `/api/publications` | Get publications |
| POST | `/api/contact` | Submit contact form |
| GET | `/docs` | Interactive API docs (Swagger) |

## 📧 Contact Form

The contact form:
1. Saves submissions to the database
2. Sends email notifications to your Gmail
3. Includes sender details and message content
4. Professional HTML email template

## 🎓 Certificates & Documents

- **Certifications**: 7 certificates with Google Drive links on About page
- **Internship Certificate**: Storyvord certificate on Experience page
- **Resume**: Google Drive link in navigation bar

## 🌐 Deployment

### Frontend (Vercel)

```bash
npm run build
# Deploy to Vercel
```

### Backend (Railway/Render/Heroku)

1. Update `DATABASE_URL` to use PostgreSQL for production
2. Set environment variables in hosting platform
3. Deploy backend
4. Update `NEXT_PUBLIC_API_URL` in frontend

## 🔧 Configuration

### Tailwind CSS v4

This project uses Tailwind CSS v4 with the new PostCSS plugin:

```javascript
// postcss.config.js
module.exports = {
  plugins: {
    '@tailwindcss/postcss': {},
  },
}
```

### Next.js Image Optimization

Images are stored in `public/projects/` and served statically.

## 📝 Customization

### Update Portfolio Content

Edit `backend/seed.py` to update:
- Projects
- Work experience
- Education
- Skills
- Certifications
- Awards
- Publications

Then re-run: `python seed.py`

### Add New Projects

1. Add project data to `seed.py`
2. Add project image to `public/projects/`
3. Re-seed database
4. Restart backend

## 🐛 Troubleshooting

### Backend won't start
- Check Python version (3.9+)
- Verify all dependencies installed: `pip install -r requirements.txt`
- Check `.env` file exists with correct values

### Frontend won't start
- Check Node.js version (20+)
- Clear cache: `rm -rf .next node_modules && npm install`
- Verify `.env.local` has correct API URL

### Email notifications not working
- Verify Gmail App Password is correct
- Check 2-Step Verification is enabled
- Ensure SMTP settings are correct in `.env`

### Images not showing
- Check images exist in `public/projects/`
- Verify image URLs in database match filenames
- Restart dev server

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

**Saugnik Aich**
- Email: saugnikaich12@gmail.com
- GitHub: [@saugnik](https://github.com/saugnik)
- LinkedIn: [Saugnik Aich](https://linkedin.com/in/saugnik-aich)

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- FastAPI for the modern Python backend
- Tailwind CSS for the styling system
- All open-source contributors

---

Made with ❤️ by Saugnik Aich
