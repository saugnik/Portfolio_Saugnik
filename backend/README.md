# FastAPI Portfolio Backend

Backend API for Saugnik Aich's portfolio website built with FastAPI, SQLAlchemy, and PostgreSQL.

## Features

- ✅ RESTful API with FastAPI
- ✅ JWT Authentication
- ✅ SQLAlchemy ORM
- ✅ PostgreSQL/SQLite Database
- ✅ Pydantic Validation
- ✅ CORS Support
- ✅ Auto-generated API Documentation (Swagger/ReDoc)
- ✅ Real content from GitHub and CV

## Setup

### 1. Create Virtual Environment

```bash
python -m venv venv
venv\Scripts\activate  # Windows
# source venv/bin/activate  # Linux/Mac
```

### 2. Install Dependencies

```bash
pip install -r requirements.txt
```

### 3. Configure Environment

Copy `.env.example` to `.env` and update the values:

```bash
copy .env.example .env
```

Edit `.env` with your configuration:
- Set `SECRET_KEY` (use `openssl rand -hex 32` to generate)
- Configure database URL
- Set email credentials for contact form
- Set admin credentials

### 4. Seed Database

```bash
python seed.py
```

This will create:
- Admin user
- 6 projects from GitHub
- 2 work experiences
- 3 education entries
- 6 skill categories
- 3 certifications
- 3 awards
- 1 publication

### 5. Run Development Server

```bash
uvicorn app.main:app --reload
```

Or:

```bash
python -m app.main
```

The API will be available at:
- **API**: http://localhost:8000
- **Swagger Docs**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `POST /api/auth/refresh` - Refresh access token
- `GET /api/auth/me` - Get current user

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/{id}` - Get single project
- `POST /api/projects` - Create project (admin)
- `PUT /api/projects/{id}` - Update project (admin)
- `DELETE /api/projects/{id}` - Delete project (admin)

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get submissions (admin)
- `GET /api/contact/{id}` - Get single submission (admin)

### Profile
- `GET /api/profile/experience` - Get work experience
- `GET /api/profile/education` - Get education
- `GET /api/profile/skills` - Get skills
- `GET /api/profile/certifications` - Get certifications
- `GET /api/profile/awards` - Get awards
- `GET /api/profile/publications` - Get publications
- `GET /api/profile/stats` - Get profile statistics

## Default Admin Credentials

```
Email: admin@saugnik.com
Password: admin123
```

**⚠️ Change these in production!**

## Database

The application uses SQLite by default for development. For production, use PostgreSQL:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/portfolio
```

## Deployment

### Render

1. Create new Web Service
2. Connect GitHub repository
3. Set build command: `pip install -r requirements.txt`
4. Set start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
5. Add environment variables from `.env`
6. Deploy!

### Railway

1. Create new project
2. Add PostgreSQL database
3. Deploy from GitHub
4. Set environment variables
5. Run seed script

## Tech Stack

- **FastAPI** - Modern Python web framework
- **SQLAlchemy** - SQL toolkit and ORM
- **Pydantic** - Data validation
- **JWT** - Authentication
- **PostgreSQL** - Production database
- **SQLite** - Development database

## License

MIT

## Author

**Saugnik Aich**
- Email: saugnikaich12@gmail.com
- GitHub: [@saugnik](https://github.com/saugnik)
- LinkedIn: [linkedin.com/in/saugnik](https://linkedin.com/in/saugnik)
