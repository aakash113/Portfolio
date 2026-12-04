import { useEffect, useState } from "react";

const experience = [
  {
    company: "DXC Technology",
    role: "AI Forward Deployed Engineer",
    location: "New Jersey",
    period: "Mar 2026 - Present",
    bullets: [
      "Connected COBOL mainframes to enterprise applications through a Kafka, FastAPI, and LangGraph sidecar.",
      "Used Claude 3.5 Sonnet function calling to translate fixed-width records into REST and GraphQL responses with pipeline execution under 100 ms.",
      "Built agents that use Qdrant and Snowflake to enrich financial transactions, detect anomalies, and score risk.",
      "Masked sensitive data locally with NeMo Guardrails, routed high-risk cases to human reviewers, and traced decisions with LangSmith and OpenTelemetry.",
    ],
  },
  {
    company: "AIwrite.in",
    role: "Tech Lead – Full Stack Engineer & Platform Architect",
    location: "Mumbai, India",
    period: "Jan 2024 - Jul 2024",
    bullets: [
      "Led a team of 8 engineers across frontend and backend disciplines, set technical direction, and delivered an enterprise insurance platform for ICICI Bank and Future Generali, improving delivery speed by 30%.",
      "Defined system architecture across microservice boundaries, API contracts, and CI/CD workflows using Jenkins and Docker, reducing deployment time by 40%.",
      "Redesigned MongoDB indexing strategies and query patterns, cutting API response latency by 40% across high-traffic endpoints.",
      "Championed AI-assisted development with Cursor AI and mentored engineers on TypeScript migration and reusable component patterns.",
      "Partnered with product managers and senior stakeholders to prioritize the roadmap, delegate work, and keep delivery on track under tight deadlines.",
    ],
  },
  {
    company: "Blue Cloud Technologies (Veena World)",
    role: "Full Stack Developer",
    location: "Mumbai, India",
    period: "Nov 2022 - Oct 2023",
    bullets: [
      "Built and launched 20+ production services end-to-end using Node.js and Angular across customer-facing travel experiences.",
      "Integrated MongoDB with optimized indexes, maintained 99% uptime, and contributed to 30% lift in user engagement.",
      "Migrated critical data-sync APIs from REST to GraphQL, improving payload efficiency and reducing over-fetching.",
      "Documented service contracts with Postman and Swagger to improve cross-team consumption and release reliability.",
      "Implemented TypeScript-based authentication and stronger real-time data sync workflows for smoother user-facing interactions.",
    ],
  },
  {
    company: "City And Talent",
    role: "Backend Developer",
    location: "Mumbai, India",
    period: "Aug 2020 - Jul 2022",
    bullets: [
      "Built 15+ REST endpoints for 10+ tourism platforms with Node.js, Express, and MongoDB, improving retrieval performance by 35%.",
      "Implemented role-based access with JWT and optimized MongoDB indexes to reduce database load by 40%.",
      "Built Angular components using TypeScript and test-driven development, reducing frontend defects by 40%.",
      "Standardized Swagger documentation, ESLint checks, and Postman tests, cutting integration errors by 25%.",
    ],
  },
];

const projects = [
  {
    name: "BulkCart - B2B Commerce Platform",
    genre: "B2B Commerce",
    summary:
      "Built a scalable B2B platform enabling bulk product discovery, pricing comparison, and supplier management.",
    image: "/assets/bulkcart.png",
    repo: "https://github.com/aakash113/bulkcart",
    accent: "accent-blue",
    impact: [
      "Designed a distributed microservices backend using Node.js and PostgreSQL with Docker containerization and Jenkins CI/CD.",
      "Built an AI-native product discovery layer using a LangChain RAG pipeline and vector similarity search with Pinecone or Weaviate.",
      "Structured the platform around scalable supplier, catalog, and order workflows for production-grade B2B operations.",
    ],
  },
  {
    name: "EduPulse - Learning Analytics Platform",
    genre: "Education Analytics",
    summary:
      "Built a tenant-aware analytics platform for administrators, instructors, and students with operational reporting and insight workflows.",
    image: "/assets/edupulse.png",
    repo: "https://github.com/aakash113/edupulse",
    accent: "accent-green",
    impact: [
      "Designed dashboards for reporting, learner progress, and intervention visibility.",
      "Modeled multi-tenant education data flows and operational analytics.",
      "Combined product-ready reporting UX with backend-ready structures and scalable learning workflows.",
    ],
  },
  {
    name: "HireFlow ATS - Recruitment Workflow Platform",
    genre: "Recruiting Workflow",
    summary:
      "Built a full-stack recruitment workflow platform with candidate pipelines, recruiter actions, and authenticated hiring operations.",
    image: "/assets/hireflow.png",
    repo: "https://github.com/aakash113/Hireflow-Ats",
    accent: "accent-orange",
    impact: [
      "Designed workflow-driven UI for screening, interviews, and offer stages.",
      "Built authenticated recruiter flows and structured candidate operations.",
      "Focused on scalable internal tooling for faster hiring execution.",
    ],
  },
  {
    name: "CityTrail Tourism Hub - Travel Experience Platform",
    genre: "Travel Experience Platform",
    summary:
      "Built a tourism operations platform for itinerary design, booking coordination, guide management, and destination engagement.",
    image: "/assets/citytrail.png",
    repo: "https://github.com/aakash113/CityTrail-Tourism-Hub",
    accent: "accent-emerald",
    impact: [
      "Structured modules for itinerary management, booking orchestration, and guide workflows.",
      "Designed platform flows for destination teams, operators, and providers.",
      "Created a polished product direction for real-world tourism operations.",
    ],
  },
];

const achievements = [
  "National-level 100m sprinter",
  "President, Rotaract Club of Universal College of Engineering",
  "Sports Secretary, Student Council",
  "Co-Author - Into the Elysium",
];

const skillLanes = [
  { title: "Languages", items: ["Python", "TypeScript", "JavaScript", "SQL", "COBOL", "HTML5", "CSS3"] },
  { title: "AI Systems & LLMOps", items: ["LangGraph", "Multi-agent orchestration", "NeMo Guardrails", "Claude 3.5 Sonnet", "Function calling", "RAG", "LangSmith", "OpenTelemetry", "Prompt engineering"] },
  { title: "Vector & Data Stores", items: ["Qdrant", "Snowflake", "MongoDB", "Redis"] },
  { title: "Backend & Integration", items: ["FastAPI", "Node.js", "Express", "REST APIs", "GraphQL", "Microservices", "Apache Kafka", "JWT", "RBAC"] },
  { title: "Frontend", items: ["Angular", "Web Components", "RxJS", "Responsive design"] },
  { title: "Delivery & Testing", items: ["Docker", "Jenkins", "Git", "Postman", "Swagger/OpenAPI", "TDD", "ESLint", "Cursor AI"] },
];

const education = [
  {
    school: "Pace University",
    degree: "MS, Computer Science",
    meta: "New York | Sep 2024 - May 2026",
    extra: "GPA: 3.8",
  },
  {
    school: "University of Mumbai",
    degree: "BE, Computer Engineering",
    meta: "Mumbai | Sep 2018 - May 2022",
    extra: "GPA: 3.4",
  },
];

function GlobeMark() {
  return (
    <svg className="globe-mark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <ellipse cx="12" cy="12" rx="4" ry="9" />
      <path d="M3 12h18" />
    </svg>
  );
}

function App() {
  const [photosPaused, setPhotosPaused] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("arrived");
          observer.unobserve(entry.target);
        }
      }
    });
    document.querySelectorAll(".reveal, .job, .columns article").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <header className="cover" id="home" data-paused={photosPaused}>
        <nav aria-label="Primary navigation">
          <a className="signature" href="#home">
            <svg className="signature-mark" aria-hidden="true" viewBox="0 0 60 40" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 34C12 32 21 10 30 5c3-2 1 8-1 15s-4 14-1 14c4 0 11-13 15-17-2 6-3 12 0 12 4 0 8-9 13-9" />
              <path d="M9 25c9-4 21-6 30-5" />
            </svg>
            Aakash Varma
          </a>
          <div><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a></div>
        </nav>
        <div className="portrait"><img src="/assets/graduation-photo.jpg" alt="Aakash Varma at graduation" /></div>
        <img className="commencement-print" src="/assets/pace-commencement.jpg" alt="Aakash holding his diploma at Pace University commencement" />
        <div className="side-prints" aria-hidden="true">
          {[5774, 7253, 6356, 5563, 1041, 3510].map(id => (
            <span key={id} className="side-frame"><img src={`/assets/IMG_${id}.jpg`} alt="" decoding="async" /></span>
          ))}
          <span className="side-frame"><img src="/assets/winter-portrait.jpg" alt="" decoding="async" /></span>
        </div>
        <div className="location"><GlobeMark /><span>Based in<br />New Jersey</span></div>
        <div className="hero-caption">
          <h1>Aakash Varma</h1>
          <p className="role">AI Forward Deployed Engineer</p>
        </div>
        <button className="motion-toggle" type="button" onClick={() => setPhotosPaused(paused => !paused)}>
          {photosPaused ? "Resume photo motion" : "Pause photo motion"}
        </button>
      </header>
      <main>
        <section id="about" className="wrap intro reveal">
          <div><h2>About</h2><p className="intro-lead">I connect legacy systems to modern AI applications.</p></div>
          <div className="intro-story">
          <p>At DXC Technology, I use Kafka and FastAPI to connect COBOL mainframes to modern applications. I build agents with LangGraph to check financial transactions for anomalies and flag high-risk cases for human review.</p>
          <p>Earlier, I led eight engineers building an insurance platform for ICICI Bank and Future Generali. We cut deployment cycle time by 40%, and I redesigned MongoDB indexes to reduce API latency by 40%.</p>
          <a className="pill" href="/assets/resume.pdf" target="_blank" rel="noreferrer">View résumé ↗</a></div>
        </section>
        <section id="work" className="wrap section">
          <h2>Selected work</h2>
          {projects.map((project) => (
            <details className="work reveal" key={project.name}>
              <summary><img src={project.image} alt="" loading="lazy" /><strong>{project.name.split(" - ")[0]}</strong><small>{project.genre}</small><span className="plus" aria-hidden="true">+</span></summary>
              <div className="work-detail"><p>{project.summary}</p><ul>{project.impact.map(point => <li key={point}>{point}</li>)}</ul><a className="pill" href={project.repo} target="_blank" rel="noreferrer">GitHub repository ↗</a></div>
            </details>
          ))}
        </section>
        <section id="experience" className="wrap section">
          <h2>Experience</h2>
          {experience.map(job => <details key={job.company} className="job"><summary><small>{job.period}</small><div><strong>{job.company}</strong><p>{job.role} · {job.location}</p></div><span className="plus" aria-hidden="true">+</span></summary><ul>{job.bullets.map(point => <li key={point}>{point}</li>)}</ul></details>)}
        </section>
        <section className="wrap section"><h2>Technical skills</h2><div className="columns">{skillLanes.map(lane => <article key={lane.title}><h3>{lane.title}</h3><p>{lane.items.join(" · ")}</p></article>)}</div></section>
        <section className="wrap section"><h2>Education</h2><div className="columns">{education.map(item => <article key={item.school}><h3>{item.school}</h3><p>{item.degree}<br />{item.meta} · {item.extra}</p></article>)}</div></section>
        <section id="trophy-room" className="wrap section personal"><div><h2>Beyond engineering</h2><ul>{achievements.map(item => <li key={item}>{item}</li>)}</ul></div><video src="/assets/achievement-video.mp4" controls playsInline preload="metadata" aria-label="Personal achievements" /></section>
      </main>
      <footer id="contact"><div className="wrap"><p className="label relocation"><GlobeMark />Open to relocation</p><h2>Get in touch<span>.</span></h2><a className="email" href="mailto:aakash.v@itjobinbox.com">aakash.v@itjobinbox.com ↗</a><div className="footer-links"><a href="tel:+12014315828">201-431-5828</a><a href="https://github.com/aakash113">GitHub ↗</a><a href="https://www.linkedin.com/in/varmaaakash2/">LinkedIn ↗</a><a href="https://www.instagram.com/aakash_113">Instagram ↗</a><a href="#home">Back to top ↑</a></div></div></footer>
    </>
  );
}

export default App;
