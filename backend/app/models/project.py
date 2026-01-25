from sqlalchemy import Column, String, Boolean, Integer, DateTime, Text, JSON
from sqlalchemy.sql import func
import uuid
from ..database import Base


class Project(Base):
    __tablename__ = "projects"
    
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    title = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    category = Column(String, nullable=False)  # AI/ML, Web Dev, Robotics, etc.
    technologies = Column(JSON, nullable=False)  # ["Python", "FastAPI", ...]
    github_url = Column(String, nullable=True)
    live_url = Column(String, nullable=True)
    image_url = Column(String, nullable=True)
    featured = Column(Boolean, default=False)
    published = Column(Boolean, default=True)
    order = Column(Integer, default=0)
    views = Column(Integer, default=0)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
