"""
Seed database with real content from Saugnik's GitHub and CV
"""
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app.database import SessionLocal, engine, Base
from app.models import (
    User, Project, Experience, Education, Skill,
    Certification, Award, Publication
)
from app.utils.security import get_password_hash
from app.config import settings

def update_or_create(db, model, filter_kwargs, update_kwargs):
    """Update existing record or create new one"""
    existing = db.query(model).filter_by(**filter_kwargs).first()
    if existing:
        for key, value in update_kwargs.items():
            setattr(existing, key, value)
        print(f"🔄 Updated {model.__name__}: {update_kwargs.get('title') or update_kwargs.get('company')}")
        return existing
    else:
        new_obj = model(**{**filter_kwargs, **update_kwargs})
        db.add(new_obj)
        print(f"✅ Created {model.__name__}: {update_kwargs.get('title') or update_kwargs.get('company')}")
        return new_obj


def seed_database():
    """Seed the database with initial data"""
    db = SessionLocal()
    
    try:
        # Create tables
        Base.metadata.create_all(bind=engine)
        
        print("🌱 Seeding database...")
        
        # 1. Create admin user
        print("Creating admin user...")
        admin = db.query(User).filter(User.email == settings.ADMIN_EMAIL).first()
        if not admin:
            admin = User(
                email=settings.ADMIN_EMAIL,
                hashed_password=get_password_hash(settings.ADMIN_PASSWORD),
                role="ADMIN"
            )
            db.add(admin)
            db.commit()
            print(f"✅ Admin user created: {settings.ADMIN_EMAIL}")
        else:
            print(f"ℹ️  Admin user already exists: {settings.ADMIN_EMAIL}")
        
        # 2. Add Projects from GitHub
        print("\nAdding projects...")
        projects_data = [
            {
                "title": "Ayusutra",
                "description": "Modern Ayurvedic healthcare platform built with Next.js and TypeScript. Features patient management, practitioner dashboard, AI health agent, and comprehensive health tracking.",
                "category": "Healthcare",
                "technologies": ["TypeScript", "Next.js", "React", "Tailwind CSS", "Prisma", "PostgreSQL"],
                "github_url": "https://github.com/saugnik/Ayusutra",
                "live_url": None,
                "image_url": "/projects/ayusutra.png",
                "featured": True,
                "order": 1
            },
            {
                "title": "AI Interview Assistant",
                "description": "AI-powered interview preparation platform with personalized feedback, mock interviews, and performance analytics. Helps candidates prepare for technical and behavioral interviews.",
                "category": "AI/ML",
                "technologies": ["JavaScript", "React", "Next.js", "AI/ML", "OpenAI"],
                "github_url": "https://github.com/saugnik/AI_INTERVIEW_ASSISTANCE",
                "live_url": "https://ai-interview-app-bay.vercel.app",
                "image_url": "/projects/ai-interview.png",
                "featured": True,
                "order": 2
            },
            {
                "title": "AI Auto V2G Unit Placement",
                "description": "AI-based Vehicle-to-Grid (V2G) Grid Integration System with closed-loop control and simulation-based validation. Achieved 25% improvement in grid stability during peak-load simulations.",
                "category": "AI/Robotics",
                "technologies": ["Python", "Reinforcement Learning", "Control Systems", "Simulation"],
                "github_url": "https://github.com/saugnik/AI_AUTO_V2G_UNIT_PLACEMENT",
                "live_url": None,
                "image_url": "/projects/v2g.png",
                "featured": True,
                "order": 3
            },
            {
                "title": "IEMCS.ai",
                "description": "Official website for IEEE IAS Student Branch Chapter at IEM. Features event management, member profiles, and technical resources.",
                "category": "Web Development",
                "technologies": ["JavaScript", "React", "Next.js", "Tailwind CSS"],
                "github_url": "https://github.com/saugnik/IEMCS.ai",
                "live_url": "https://ieeeias-iem-io.vercel.app",
                "image_url": "/projects/iemcs.png",
                "featured": False,
                "order": 4
            },
            {
                "title": "Attendance Controller",
                "description": "Automated attendance tracking system using facial recognition and real-time monitoring. Streamlines attendance management for educational institutions.",
                "category": "Automation",
                "technologies": ["Python", "OpenCV", "Face Recognition", "Flask"],
                "github_url": "https://github.com/saugnik/attendance-controller-",
                "live_url": None,
                "image_url": "/projects/attendance.png",
                "featured": False,
                "order": 5
            },
            {
                "title": "Portfolio Website",
                "description": "Previous portfolio website showcasing projects, skills, and experience. Built with modern web technologies and responsive design.",
                "category": "Web Development",
                "technologies": ["JavaScript", "React", "Next.js", "Tailwind CSS"],
                "github_url": "https://github.com/saugnik/PORTFOLIO",
                "live_url": "https://portfolio-lac-ten-46.vercel.app",
                "image_url": "/projects/portfolio.png",
                "featured": False,
                "order": 6
            }
        ]
        
        for proj_data in projects_data:
            filter_args = {"title": proj_data["title"]}
            update_or_create(db, Project, filter_args, proj_data)
        
        db.commit()
        
        # 3. Add Work Experience
        print("\nAdding work experience...")
        experiences_data = [
            {
                "title": "Software Development Engineer",
                "company": "Storyvord",
                "period": "Apr 2024 - Aug 2024",
                "location": "Remote",
                "description": "Worked on AI-powered content generation and optimization systems.",
                "achievements": [
                    "Fine-tuned Large Language Models using domain-specific datasets, embeddings, and inference optimization",
                    "Implemented LangChain-based Retrieval-Augmented Generation pipelines using vector-based retrieval, reducing information retrieval time by ~40%",
                    "Optimized AI workflows for low-latency, scalable production deployment with sub-second responses"
                ],
                "technologies": ["Python", "LangChain", "LLMs", "Vector Databases", "FastAPI"],
                "certificate_url": "https://drive.google.com/file/d/1rF_Hgza7S_iU8vIotT6FdGwdwLDbqbHr/view?usp=sharing",
                "order": 1
            },
            {
                "title": "AI Lead (Automation)",
                "company": "NexaWings",
                "period": "Jan 2024 - Mar 2024",
                "location": "Remote",
                "description": "Led AI automation initiatives for lead generation and targeting.",
                "achievements": [
                    "Designed and implemented an automated lead-scraping pipeline using Instagram Graph APIs, increasing qualified lead acquisition by ~45%",
                    "Applied AI-driven targeting heuristics to reduce irrelevant data collection by ~35%, improving data reliability"
                ],
                "technologies": ["Python", "Instagram Graph API", "AI/ML", "Data Processing"],
                "order": 2
            }
        ]
        
        for exp_data in experiences_data:
            # Separate filter args (unique identifier) from update args
            filter_args = {"company": exp_data["company"], "title": exp_data["title"]}
            update_or_create(db, Experience, filter_args, exp_data)
        
        db.commit()
        
        # 4. Add Education
        print("\nAdding education...")
        education_data = [
            {
                "degree": "Bachelor of Technology in Electrical Engineering (Robotics Minor)",
                "school": "Institute of Engineering and Management",
                "period": "July 2023 - July 2027",
                "location": "Kolkata, India",
                "gpa": "8.34",
                "description": "CGPA: 8.34. Specializing in Electrical Engineering with a minor in Robotics.",
                "order": 1
            },
            {
                "degree": "Class XII (CBSE)",
                "school": "Kalyani Public School",
                "period": "2023",
                "location": "West Bengal, India",
                "gpa": None,
                "description": "Completed higher secondary education with focus on Science.",
                "order": 2
            },
            {
                "degree": "Class X (ICSE)",
                "school": "St. Jude's High School",
                "period": "2021",
                "location": "West Bengal, India",
                "gpa": None,
                "description": "Completed secondary education.",
                "order": 3
            }
        ]
        
        for edu_data in education_data:
            existing = db.query(Education).filter(
                Education.school == edu_data["school"],
                Education.degree == edu_data["degree"]
            ).first()
            if not existing:
                education = Education(**edu_data)
                db.add(education)
                print(f"✅ Added education: {edu_data['degree']} from {edu_data['school']}")
        
        db.commit()
        
        # 5. Add Skills
        print("\nAdding skills...")
        skills_data = [
            {
                "category": "AI & ML",
                "title": "Artificial Intelligence & Machine Learning",
                "items": [
                    "Large Language Models",
                    "NLP",
                    "RAG (Retrieval-Augmented Generation)",
                    "LangChain",
                    "Embeddings",
                    "Model Inference",
                    "PyTorch",
                    "Reinforcement Learning",
                    "Model Optimization",
                    "Data Processing"
                ],
                "order": 1
            },
            {
                "category": "Robotics & Control",
                "title": "Robotics & Control Systems",
                "items": [
                    "Autonomous Systems",
                    "Control Systems",
                    "Simulation (CAE/CFD)",
                    "PLC",
                    "HMI",
                    "SCADA"
                ],
                "order": 2
            },
            {
                "category": "Programming",
                "title": "Programming Languages",
                "items": [
                    "Python",
                    "Java",
                    "SQL",
                    "JavaScript",
                    "TypeScript"
                ],
                "order": 3
            },
            {
                "category": "Web Development",
                "title": "Web Development",
                "items": [
                    "React",
                    "Next.js",
                    "FastAPI",
                    "Node.js",
                    "Tailwind CSS",
                    "REST APIs",
                    "GraphQL"
                ],
                "order": 4
            },
            {
                "category": "Tools & Technologies",
                "title": "Tools & Technologies",
                "items": [
                    "Git",
                    "Docker",
                    "Cloud AI Deployment",
                    "GPU Acceleration",
                    "APIs",
                    "PostgreSQL",
                    "MongoDB"
                ],
                "order": 5
            },
            {
                "category": "Project Management",
                "title": "Project Management",
                "items": [
                    "AI Development",
                    "Technical Leadership",
                    "Cross-functional Collaboration",
                    "Agile Methodologies"
                ],
                "order": 6
            }
        ]
        
        for skill_data in skills_data:
            existing = db.query(Skill).filter(Skill.category == skill_data["category"]).first()
            if not existing:
                skill = Skill(**skill_data)
                db.add(skill)
                print(f"✅ Added skill category: {skill_data['category']}")
        
        db.commit()
        
        # 6. Add Certifications
        print("\nAdding certifications...")
        certifications_data = [
            {
                "title": "Machine Learning: Introduction for Everyone",
                "issuer": "IBM (Coursera)",
                "date": "2024",
                "url": "https://drive.google.com/file/d/1483AqU7wMInNSxXvRye8Qk0R6jS0KMeB/view?usp=drive_link",
                "order": 1
            },
            {
                "title": "Python for Data Science: Tips, Tricks, & Techniques",
                "issuer": "LinkedIn Learning",
                "date": "2024",
                "url": "https://drive.google.com/file/d/1v0g6k_BQSfHndJbiMVSgPAi1uBTOZ6cF/view?usp=drive_link",
                "order": 2
            },
            {
                "title": "AI for Autonomous Vehicles and Robotics",
                "issuer": "University of Michigan (Coursera)",
                "date": "2024",
                "url": "https://drive.google.com/file/d/1bBPSV7WQfWHphv8TgtG358KCCNA0yGaz/view?usp=drive_link",
                "order": 3
            },
            {
                "title": "Professional Certificate 4",
                "issuer": "Certification Provider",
                "date": "2024",
                "url": "https://drive.google.com/file/d/1mngxo03_oalOtIDU83DRARsjzervAtUU/view?usp=drive_link",
                "order": 4
            },
            {
                "title": "Professional Certificate 5",
                "issuer": "Certification Provider",
                "date": "2024",
                "url": "https://drive.google.com/file/d/1-a0KS7iB-W-FzEVzgy95POlKKOoXA9PT/view?usp=drive_link",
                "order": 5
            },
            {
                "title": "Professional Certificate 6",
                "issuer": "Certification Provider",
                "date": "2024",
                "url": "https://drive.google.com/file/d/1oyhrgFSVsCs7rg7x6PwSdjoUXrga8eVa/view?usp=drive_link",
                "order": 6
            },
            {
                "title": "Professional Certificate 7",
                "issuer": "Certification Provider",
                "date": "2024",
                "url": "https://drive.google.com/file/d/1hIMUP14_hewea984cHsISErTjXptZlhi/view?usp=drive_link",
                "order": 7
            }
        ]
        
        for cert_data in certifications_data:
            filter_args = {"title": cert_data["title"]}
            update_or_create(db, Certification, filter_args, cert_data)
        
        db.commit()
        
        # 7. Add Awards
        print("\nAdding awards...")
        awards_data = [
            {
                "title": "Second Prize at AI Code the Future Hackathon (IEEE)",
                "description": "Ranked 2nd among 100+ participating teams in AI-focused hackathon organized by IEEE.",
                "date": "2025",
                "order": 1
            },
            {
                "title": "Final Round Selection at TechSangham 2025 (IEEE Mumbai & Pune)",
                "description": "Shortlisted from 300+ project submissions for the final round of TechSangham 2025.",
                "date": "2025",
                "order": 2
            },
            {
                "title": "Selected for SMS Group Automation Course",
                "description": "Chosen among top 3% (24 of 500+ applicants) for intensive automation course. Gained hands-on experience with industrial robotics and automation systems, working on multiple end-to-end implementations.",
                "date": "2024",
                "order": 3
            }
        ]
        
        for award_data in awards_data:
            existing = db.query(Award).filter(Award.title == award_data["title"]).first()
            if not existing:
                award = Award(**award_data)
                db.add(award)
                print(f"✅ Added award: {award_data['title']}")
        
        db.commit()
        
        # 8. Add Publications
        print("\nAdding publications...")
        publications_data = [
            {
                "title": "Benchmarking YOLO Variants for Human Detection in UAV-Assisted Disaster Response",
                "conference": "IEEE IEMENTech 2026",
                "status": "Selected",
                "paper_code": "#1571225400",
                "date": "2026",
                "url": None,
                "order": 1
            }
        ]
        
        for pub_data in publications_data:
            existing = db.query(Publication).filter(Publication.title == pub_data["title"]).first()
            if not existing:
                publication = Publication(**pub_data)
                db.add(publication)
                print(f"✅ Added publication: {pub_data['title']}")
        
        db.commit()
        
        print("\n✨ Database seeding completed successfully!")
        print(f"\n📊 Summary:")
        print(f"   - Projects: {db.query(Project).count()}")
        print(f"   - Experiences: {db.query(Experience).count()}")
        print(f"   - Education: {db.query(Education).count()}")
        print(f"   - Skills: {db.query(Skill).count()}")
        print(f"   - Certifications: {db.query(Certification).count()}")
        print(f"   - Awards: {db.query(Award).count()}")
        print(f"   - Publications: {db.query(Publication).count()}")
        
    except Exception as e:
        print(f"❌ Error seeding database: {e}")
        db.rollback()
        raise
    finally:
        db.close()


if __name__ == "__main__":
    seed_database()
