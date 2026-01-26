const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  technologies: string[];
  github_url?: string;
  live_url?: string;
  image_url?: string;
  featured: boolean;
  views: number;
  created_at: string;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  period: string;
  location: string;
  description: string;
  achievements?: string[];
  technologies: string[];
  certificate_url?: string;
}

export interface Education {
  id: string;
  degree: string;
  school: string;
  period: string;
  location: string;
  gpa?: string;
  description?: string;
}

export interface Skill {
  id: string;
  category: string;
  title: string;
  items: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  url?: string;
}

export interface Award {
  id: string;
  title: string;
  description: string;
  date?: string;
}

export interface Publication {
  id: string;
  title: string;
  conference: string;
  status: string;
  paper_code?: string;
  date?: string;
  url?: string;
}

export interface ContactForm {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

export const api = {
  // Projects
  async getProjects(): Promise<Project[]> {
    const res = await fetch(`${API_URL}/api/projects`);
    if (!res.ok) throw new Error('Failed to fetch projects');
    return res.json();
  },

  async getProject(id: string): Promise<Project> {
    const res = await fetch(`${API_URL}/api/projects/${id}`);
    if (!res.ok) throw new Error('Failed to fetch project');
    return res.json();
  },

  // Experience
  async getExperience(): Promise<Experience[]> {
    const res = await fetch(`${API_URL}/api/profile/experience`);
    if (!res.ok) throw new Error('Failed to fetch experience');
    return res.json();
  },

  // Education
  async getEducation(): Promise<Education[]> {
    const res = await fetch(`${API_URL}/api/profile/education`);
    if (!res.ok) throw new Error('Failed to fetch education');
    return res.json();
  },

  // Skills
  async getSkills(): Promise<Skill[]> {
    const res = await fetch(`${API_URL}/api/profile/skills`);
    if (!res.ok) throw new Error('Failed to fetch skills');
    return res.json();
  },

  // Certifications
  async getCertifications(): Promise<Certification[]> {
    const res = await fetch(`${API_URL}/api/profile/certifications`);
    if (!res.ok) throw new Error('Failed to fetch certifications');
    return res.json();
  },

  // Awards
  async getAwards(): Promise<Award[]> {
    const res = await fetch(`${API_URL}/api/profile/awards`);
    if (!res.ok) throw new Error('Failed to fetch awards');
    return res.json();
  },

  // Publications
  async getPublications(): Promise<Publication[]> {
    const res = await fetch(`${API_URL}/api/profile/publications`);
    if (!res.ok) throw new Error('Failed to fetch publications');
    return res.json();
  },

  // Contact
  async submitContact(data: ContactForm) {
    const res = await fetch(`${API_URL}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Failed to submit contact form');
    return res.json();
  },

  // Stats
  async getStats() {
    const res = await fetch(`${API_URL}/api/profile/stats`);
    if (!res.ok) throw new Error('Failed to fetch stats');
    return res.json();
  }
};
