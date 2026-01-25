from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from ..database import get_db
from ..models import Project, ContactSubmission, Experience, Education, Skill, Certification, Award, Publication

router = APIRouter(prefix="/api/profile", tags=["Profile"])


@router.get("/experience")
async def get_experience(db: Session = Depends(get_db)):
    """Get all work experience"""
    experiences = db.query(Experience).filter(
        Experience.published == True
    ).order_by(Experience.order).all()
    return experiences


@router.get("/education")
async def get_education(db: Session = Depends(get_db)):
    """Get all education"""
    education = db.query(Education).filter(
        Education.published == True
    ).order_by(Education.order).all()
    return education


@router.get("/skills")
async def get_skills(db: Session = Depends(get_db)):
    """Get all skills"""
    skills = db.query(Skill).filter(
        Skill.published == True
    ).order_by(Skill.order).all()
    return skills


@router.get("/certifications")
async def get_certifications(db: Session = Depends(get_db)):
    """Get all certifications"""
    certifications = db.query(Certification).filter(
        Certification.published == True
    ).order_by(Certification.order).all()
    return certifications


@router.get("/awards")
async def get_awards(db: Session = Depends(get_db)):
    """Get all awards"""
    awards = db.query(Award).filter(
        Award.published == True
    ).order_by(Award.order).all()
    return awards


@router.get("/publications")
async def get_publications(db: Session = Depends(get_db)):
    """Get all publications"""
    publications = db.query(Publication).filter(
        Publication.published == True
    ).order_by(Publication.order).all()
    return publications


@router.get("/stats")
async def get_profile_stats(db: Session = Depends(get_db)):
    """Get profile statistics"""
    total_projects = db.query(func.count(Project.id)).filter(Project.published == True).scalar()
    total_experience = db.query(func.count(Experience.id)).filter(Experience.published == True).scalar()
    total_skills = db.query(func.count(Skill.id)).filter(Skill.published == True).scalar()
    total_certifications = db.query(func.count(Certification.id)).filter(Certification.published == True).scalar()
    
    return {
        "projects": total_projects,
        "experience_years": total_experience,
        "skills": total_skills,
        "certifications": total_certifications
    }
