from .auth import router as auth_router
from .projects import router as projects_router
from .contact import router as contact_router
from .profile import router as profile_router

__all__ = [
    "auth_router",
    "projects_router",
    "contact_router",
    "profile_router",
]
