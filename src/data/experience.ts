export type Role = {
  company: string;
  title: string;
  period: string;
  themes: string[];
};

export const experience: Role[] = [
  { company: "Awaid Al-Raqiya", title: "ERP & Backend Engineering (formal title not confirmed) · Remote, Saudi Arabia", period: "Aug — Nov 2026", themes: ["Auctions", "Towing & yard", "Finance", "Secure APIs", "Multi-company", "Runtime QA"] },
  { company: "BraceDev", title: "Senior Odoo Developer & System Administrator · Remote, Iraq", period: "2024 — Present", themes: ["Full-stack platforms", "Odoo 17/18", "REST APIs", "Real-time collaboration", "AI integration", "Ubuntu · Proxmox · Nginx", "Code reviews"] },
  { company: "Nexus", title: "Senior Backend Developer (Part-Time) · Remote, Saudi Arabia", period: "Sep — Nov 2025", themes: ["Healthcare SaaS", "Tenant isolation", "JWT", "Odoo 18"] },
  { company: "Parmja Tech", title: "Senior Odoo Developer — Project Based · Remote", period: "May — Aug 2025", themes: ["Logistics platform", "React / Next.js", "JWT APIs", "Wallets · Commissions", "API documentation"] },
  { company: "Halakommers", title: "Senior Backend Developer · Remote, Egypt", period: "Jan — Aug 2025", themes: ["CRM backend", "Seller onboarding", "Lead workflows", "Shopify · EasyOrders", "Integrations"] },
  { company: "Egyptian Air Force", title: "System Administrator & DevOps — Military Service · Egypt", period: "Jun 2023 — Jun 2024", themes: ["Infrastructure", "Server security", "Patching · Backups", "Deployment", "LMS platform"] },
  { company: "Alacadimia", title: "Programming Instructor (Part-Time) · Tanta, Egypt", period: "2021 — 2022", themes: ["Python", "Web development", "Mentoring"] },
  { company: "Mansoura University", title: "B.Sc. Computer Science & Information Technology", period: "2018 — 2022", themes: ["Graduation project: QR & face-recognition smart attendance"] },
];
