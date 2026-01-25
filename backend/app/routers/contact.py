from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from ..models import ContactSubmission, User
from ..schemas import Contact as ContactSchema, ContactCreate
from ..utils.dependencies import get_current_admin_user
from ..utils.email import send_contact_notification

router = APIRouter(prefix="/api/contact", tags=["Contact"])


@router.post("/", response_model=ContactSchema, status_code=status.HTTP_201_CREATED)
async def submit_contact_form(
    contact_data: ContactCreate,
    db: Session = Depends(get_db)
):
    """Submit a contact form"""
    contact = ContactSubmission(**contact_data.dict())
    db.add(contact)
    db.commit()
    db.refresh(contact)
    
    # Send email notification
    try:
        send_contact_notification(
            name=contact.name,
            email=contact.email,
            subject=contact.subject,
            message=contact.message
        )
    except Exception as e:
        # Log error but don't fail the request
        print(f"Failed to send email notification: {e}")
    
    return contact


@router.get("/", response_model=List[ContactSchema])
async def get_contact_submissions(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    """Get all contact submissions (admin only)"""
    submissions = db.query(ContactSubmission).order_by(
        ContactSubmission.created_at.desc()
    ).offset(skip).limit(limit).all()
    
    return submissions


@router.get("/{submission_id}", response_model=ContactSchema)
async def get_contact_submission(
    submission_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    """Get a single contact submission (admin only)"""
    submission = db.query(ContactSubmission).filter(
        ContactSubmission.id == submission_id
    ).first()
    
    if not submission:
        raise HTTPException(status_code=404, detail="Submission not found")
    
    # Mark as read
    if submission.status == "NEW":
        submission.status = "READ"
        db.commit()
    
    return submission
