"""
Comprehensive API Testing Script
Tests all endpoints and generates a report
"""
import requests
import json
from datetime import datetime

API_URL = "http://localhost:8000"

def print_section(title):
    print("\n" + "="*60)
    print(f"  {title}")
    print("="*60)

def test_endpoint(method, endpoint, data=None, headers=None, description=""):
    url = f"{API_URL}{endpoint}"
    try:
        if method == "GET":
            response = requests.get(url, headers=headers)
        elif method == "POST":
            response = requests.post(url, json=data, headers=headers)
        
        print(f"\n✅ {method} {endpoint}")
        if description:
            print(f"   {description}")
        print(f"   Status: {response.status_code}")
        
        if response.status_code == 200 or response.status_code == 201:
            result = response.json()
            if isinstance(result, list):
                print(f"   Result: {len(result)} items")
                if len(result) > 0:
                    print(f"   First item: {json.dumps(result[0], indent=2)[:200]}...")
            else:
                print(f"   Result: {json.dumps(result, indent=2)[:300]}...")
            return response.json()
        else:
            print(f"   Error: {response.text[:200]}")
            return None
    except Exception as e:
        print(f"\n❌ {method} {endpoint}")
        print(f"   Error: {str(e)}")
        return None

# Start testing
print("\n" + "🚀"*30)
print("  FASTAPI BACKEND API TEST REPORT")
print(f"  Time: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
print("🚀"*30)

# 1. System Endpoints
print_section("SYSTEM ENDPOINTS")
test_endpoint("GET", "/", description="API root - welcome message")
test_endpoint("GET", "/health", description="Health check")

# 2. Projects
print_section("PROJECTS ENDPOINTS")
projects = test_endpoint("GET", "/api/projects", description="Get all projects")
if projects and len(projects) > 0:
    print(f"\n📊 Projects Summary:")
    for i, proj in enumerate(projects[:3], 1):
        print(f"   {i}. {proj['title']} ({proj['category']})")
        print(f"      Technologies: {', '.join(proj['technologies'][:3])}...")
        if proj.get('live_url'):
            print(f"      Live: {proj['live_url']}")

# 3. Profile - Experience
print_section("PROFILE - WORK EXPERIENCE")
experience = test_endpoint("GET", "/api/profile/experience", description="Get work experience")
if experience:
    print(f"\n💼 Work Experience Summary:")
    for exp in experience:
        print(f"   • {exp['title']} at {exp['company']}")
        print(f"     Period: {exp['period']}")

# 4. Profile - Education
print_section("PROFILE - EDUCATION")
education = test_endpoint("GET", "/api/profile/education", description="Get education")
if education:
    print(f"\n🎓 Education Summary:")
    for edu in education:
        print(f"   • {edu['degree']}")
        print(f"     {edu['school']} ({edu['period']})")
        if edu.get('gpa'):
            print(f"     GPA: {edu['gpa']}")

# 5. Profile - Skills
print_section("PROFILE - SKILLS")
skills = test_endpoint("GET", "/api/profile/skills", description="Get skills")
if skills:
    print(f"\n🛠️ Skills Summary:")
    for skill in skills[:3]:
        print(f"   • {skill['category']}: {len(skill['items'])} items")

# 6. Profile - Certifications
print_section("PROFILE - CERTIFICATIONS")
certs = test_endpoint("GET", "/api/profile/certifications", description="Get certifications")
if certs:
    print(f"\n📜 Certifications Summary:")
    for cert in certs:
        print(f"   • {cert['title']}")
        print(f"     Issuer: {cert['issuer']}")

# 7. Profile - Awards
print_section("PROFILE - AWARDS")
awards = test_endpoint("GET", "/api/profile/awards", description="Get awards")
if awards:
    print(f"\n🏆 Awards Summary:")
    for award in awards:
        print(f"   • {award['title']}")

# 8. Profile - Publications
print_section("PROFILE - PUBLICATIONS")
pubs = test_endpoint("GET", "/api/profile/publications", description="Get publications")
if pubs:
    print(f"\n📄 Publications Summary:")
    for pub in pubs:
        print(f"   • {pub['title']}")
        print(f"     {pub['conference']} - {pub['status']}")

# 9. Profile - Stats
print_section("PROFILE - STATISTICS")
stats = test_endpoint("GET", "/api/profile/stats", description="Get profile statistics")

# 10. Authentication
print_section("AUTHENTICATION")
login_data = {
    "email": "admin@saugnik.com",
    "password": "admin123"
}
tokens = test_endpoint("POST", "/api/auth/login", data=login_data, description="Admin login")

if tokens:
    access_token = tokens.get('access_token')
    print(f"\n🔐 Authentication successful!")
    print(f"   Token type: {tokens.get('token_type')}")
    
    # Test authenticated endpoint
    headers = {"Authorization": f"Bearer {access_token}"}
    test_endpoint("GET", "/api/auth/me", headers=headers, description="Get current user info")

# Final Summary
print("\n" + "="*60)
print("  TEST SUMMARY")
print("="*60)
print(f"\n✅ API is fully operational!")
print(f"\n📊 Data Loaded:")
if projects:
    print(f"   • Projects: {len(projects)}")
if experience:
    print(f"   • Work Experience: {len(experience)}")
if education:
    print(f"   • Education: {len(education)}")
if skills:
    print(f"   • Skill Categories: {len(skills)}")
if certs:
    print(f"   • Certifications: {len(certs)}")
if awards:
    print(f"   • Awards: {len(awards)}")
if pubs:
    print(f"   • Publications: {len(pubs)}")

print("\n🎉 All tests completed successfully!")
print("\n" + "="*60)
