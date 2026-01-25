"""
Email utility for sending contact form notifications
"""
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from typing import Optional
from ..config import settings


def send_contact_notification(
    name: str,
    email: str,
    subject: Optional[str],
    message: str
) -> bool:
    """
    Send email notification when contact form is submitted
    
    Args:
        name: Name of the person contacting
        email: Email of the person contacting
        subject: Subject of the message
        message: Message content
        
    Returns:
        bool: True if email sent successfully, False otherwise
    """
    try:
        # Create message
        msg = MIMEMultipart('alternative')
        msg['Subject'] = f"Portfolio Contact: {subject or 'New Message'}"
        msg['From'] = settings.SMTP_USER
        msg['To'] = settings.ADMIN_EMAIL
        
        # Create HTML email body
        html_body = f"""
        <html>
            <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
                <div style="max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
                    <h2 style="color: #2563EB; border-bottom: 2px solid #2563EB; padding-bottom: 10px;">
                        New Contact Form Submission
                    </h2>
                    
                    <div style="margin: 20px 0;">
                        <p style="margin: 10px 0;">
                            <strong style="color: #555;">From:</strong> {name}
                        </p>
                        <p style="margin: 10px 0;">
                            <strong style="color: #555;">Email:</strong> 
                            <a href="mailto:{email}" style="color: #2563EB;">{email}</a>
                        </p>
                        {f'<p style="margin: 10px 0;"><strong style="color: #555;">Subject:</strong> {subject}</p>' if subject else ''}
                    </div>
                    
                    <div style="background-color: #f8f9fa; padding: 15px; border-radius: 5px; margin: 20px 0;">
                        <strong style="color: #555;">Message:</strong>
                        <p style="margin-top: 10px; white-space: pre-wrap;">{message}</p>
                    </div>
                    
                    <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #ddd; font-size: 12px; color: #777;">
                        <p>This message was sent from your portfolio contact form.</p>
                        <p>Reply directly to <a href="mailto:{email}" style="color: #2563EB;">{email}</a> to respond.</p>
                    </div>
                </div>
            </body>
        </html>
        """
        
        # Create plain text version
        text_body = f"""
New Contact Form Submission
============================

From: {name}
Email: {email}
{f'Subject: {subject}' if subject else ''}

Message:
{message}

---
Reply to: {email}
        """
        
        # Attach both versions
        part1 = MIMEText(text_body, 'plain')
        part2 = MIMEText(html_body, 'html')
        msg.attach(part1)
        msg.attach(part2)
        
        # Send email
        with smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT) as server:
            server.starttls()
            server.login(settings.SMTP_USER, settings.SMTP_PASSWORD)
            server.send_message(msg)
            
        return True
        
    except Exception as e:
        print(f"Error sending email: {e}")
        return False
