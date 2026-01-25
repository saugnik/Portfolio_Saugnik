from sqlalchemy import Column, String, Boolean, Integer, DateTime, Text, JSON
from sqlalchemy.sql import func
import uuid
from ..database import Base


class Experience(Base):
    __tablename__ = "experiences"
    
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    title = Column(String, nullable=False)
    company = Column(String, nullable=False)
    period = Column(String, nullable=False)  # "Apr 2024 - Aug 2024"
    location = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    achievements = Column(JSON, nullable=True)  # List of achievements
    technologies = Column(JSON, nullable=False)  # ["Python", "LangChain", ...]
    order = Column(Integer, default=0)
    published = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())


class Education(Base):
    __tablename__ = "education"
    
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    degree = Column(String, nullable=False)
    school = Column(String, nullable=False)
    period = Column(String, nullable=False)
    location = Column(String, nullable=False)
    gpa = Column(String, nullable=True)
    description = Column(Text, nullable=True)
    order = Column(Integer, default=0)
    published = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())


class Skill(Base):
    __tablename__ = "skills"
    
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    category = Column(String, nullable=False)  # "AI & ML", "Programming", etc.
    title = Column(String, nullable=False)
    items = Column(JSON, nullable=False)  # List of skill items
    order = Column(Integer, default=0)
    published = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())


class Certification(Base):
    __tablename__ = "certifications"
    
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    title = Column(String, nullable=False)
    issuer = Column(String, nullable=False)
    date = Column(String, nullable=True)
    url = Column(String, nullable=True)
    order = Column(Integer, default=0)
    published = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())


class Award(Base):
    __tablename__ = "awards"
    
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    title = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    date = Column(String, nullable=True)
    order = Column(Integer, default=0)
    published = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())


class Publication(Base):
    __tablename__ = "publications"
    
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    title = Column(String, nullable=False)
    conference = Column(String, nullable=False)
    status = Column(String, nullable=False)  # "Published", "Submitted", "Accepted"
    paper_code = Column(String, nullable=True)
    date = Column(String, nullable=True)
    url = Column(String, nullable=True)
    order = Column(Integer, default=0)
    published = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
