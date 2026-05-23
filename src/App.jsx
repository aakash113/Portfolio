import { useEffect } from "react";

const experience = [
  {
    company: "EduTrend (Quanticore LLC)",
    role: "Backend Engineer & AI Features Intern",
    location: "Remote",
    period: "Mar 2026 - Present",
    bullets: [
      "Architected multi-tenant backend services in Node.js and TypeScript with GraphQL, designing scalable schema structures and access patterns that preserved tenant isolation.",
      "Integrated the OpenAI API into the Node.js architecture to create generative AI-powered user interactions while maintaining reliability and observability at scale.",
      "Implemented JWT and RBAC-based authentication and authorization, enforcing secure access across tenant boundaries.",
      "Collaborated with product and design teams to ship course features and AI-assisted workflows to production with faster release cadence.",
    ],
  },
  {
    company: "AIwrite.in",
    role: "Tech Lead – Full Stack Engineer & Platform Architect",
    location: "Mumbai, India",
    period: "Jan 2024 - Jul 2024",
    bullets: [
      "Led a team of 8 engineers across frontend and backend disciplines, set technical direction, and delivered an enterprise insurance platform for ICICI Bank and Future Generali.",
      "Defined system architecture across microservice boundaries, API contracts, and CI/CD workflows using Jenkins and Docker, reducing deployment time by 40%.",
      "Redesigned MongoDB indexing strategies and query patterns, cutting API response latency by 30–40% across high-traffic endpoints.",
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
    period: "Sep 2021 - Jul 2022",
    bullets: [
      "Designed RESTful CRUD APIs with Node.js, Express, and MongoDB powering 10+ tourism platforms using API-first design principles and robust data modeling.",
      "Built reusable backend modules that supported faster multi-project delivery and more consistent integrations.",
      "Collaborated with frontend engineers on API integration, conducted peer code reviews, and authored Swagger documentation.",
      "Improved cross-team velocity by reducing integration bugs and keeping service behavior well-documented and reliable.",
    ],
  },
  {
    company: "City And Talent",
    role: "Backend Developer Intern",
    location: "Mumbai, India",
    period: "Feb 2021 - Aug 2021",
    bullets: [
      "Built and maintained RESTful API endpoints with Node.js, Express, and MongoDB, improving data retrieval speed and enabling new tourism platform features.",
      "Supported backend integration by conducting Postman tests, creating API documentation, and debugging across multiple services.",
      "Reduced integration errors and accelerated rollout by improving API reliability and service-level consistency.",
    ],
  },
  {
    company: "City And Talent",
    role: "Frontend Developer Intern",
    location: "Mumbai, India",
    period: "Aug 2020 - Feb 2021",
    bullets: [
      "Developed responsive UI components with HTML5, CSS3, JavaScript, and TypeScript for tourism-focused web applications.",
      "Collaborated with backend developers to integrate REST APIs using Angular and streamline data rendering across screens.",
      "Wrote unit tests with TDD practices and used Git-based workflows to reduce frontend bugs and smooth sprint deliveries.",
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
      "Built an AI-native product discovery layer using LangChain and vector similarity search with Pinecone or Weaviate.",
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
  {
    title: "Languages & Frontend",
    items: [
      "JavaScript (ES6+)",
      "TypeScript",
      "Python",
      "Java",
      "React.js",
      "Next.js",
      "Redux",
      "Angular",
      "RxJS",
      "HTML5",
      "CSS3",
    ],
  },
  {
    title: "Backend & API Design",
    items: [
      "Node.js",
      "Express",
      "NestJS",
      "GraphQL",
      "REST APIs",
      "gRPC",
      "WebSockets",
      "API-first design",
      "Swagger/OpenAPI",
    ],
  },
  {
    title: "Distributed Systems & Pipelines",
    items: [
      "Microservices",
      "Event-driven architecture",
      "Apache Kafka",
      "RabbitMQ",
      "AWS SQS",
      "Socket.IO",
    ],
  },
  {
    title: "Databases & Modeling",
    items: [
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "SQL",
      "Prisma",
      "TypeORM",
      "Sequelize",
    ],
  },
  {
    title: "Cloud & DevOps",
    items: [
      "AWS EC2",
      "AWS S3",
      "AWS Lambda",
      "AWS SQS",
      "Docker",
      "Kubernetes",
      "Helm",
      "Jenkins",
      "CI/CD",
      "Serverless",
      "Git",
    ],
  },
  {
    title: "AI & Generative AI",
    items: [
      "OpenAI API",
      "LangChain",
      "Hugging Face",
      "Scikit-learn",
      "Vector search",
      "GitHub Copilot",
      "Cursor AI",
      "Codex",
    ],
  },
  {
    title: "Testing & Observability",
    items: [
      "Jest",
      "Mocha",
      "Cypress",
      "Playwright",
      "TDD",
      "JWT",
      "OAuth 2.0",
      "RBAC",
      "OpenID Connect",
      "Datadog",
      "Grafana",
      "Sentry",
      "Postman",
      "Apollo GraphQL",
    ],
  }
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

function App() {
  useEffect(() => {
    const root = document.documentElement;

    const onScroll = () => {
      const y = window.scrollY || 0;
      root.style.setProperty("--hero-shift", `${Math.min(y * 0.06, 30)}px`);
      root.style.setProperty("--card-shift", `${Math.min(y * 0.028, 18)}px`);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
    );

    document.querySelectorAll(".reveal-block").forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="app-shell">
      <div className="ambient ambient-red" />
      <div className="ambient ambient-white" />
      <div className="ambient ambient-dark" />

      <header className="topbar reveal-block is-visible">
        <a className="brand-lockup" href="#hero">
          <span className="brand-mark">AV</span>
          <span className="brand-copy">
            <strong>Aakash Varma</strong>
            <small>Engineering Leader | AI-Native Systems | Scalable APIs & Platforms</small>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          <a href="#hero">Home</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#trophy-room">Trophy Room</a>
          <a href="#contact">Contact</a>
        </nav>

        <a
          className="ghost-button"
          href="https://github.com/aakash113"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>
      </header>

      <main className="page-frame">
        <section id="hero" className="hero-stage reveal-block is-visible">
          <div className="hero-copy">
            <p className="kicker">Engineering Leader</p>
            <h1>
              BUILDING SCALABLE
              <br />
              AI-NATIVE
              <br />
              SYSTEMS THAT SHIP
              <br />
              CLEAN.
            </h1>
            <p className="hero-text">
              Engineering leader and systems architect with 5+ years building scalable,
              AI-native full-stack and distributed systems using JavaScript/TypeScript,
              React, Node.js, GraphQL, and event-driven backend patterns.
            </p>
            <p className="hero-text hero-text-secondary">
              I lead cross-functional teams, set technical direction, and ship
              production-grade APIs, generative AI features, and cloud-native
              platforms with a focus on quality, reliability, and measurable impact.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#projects">
                View Projects
              </a>
              <a className="primary-button" href="/assets/resume.pdf" target="_blank" rel="noreferrer">
                View Resume
              </a>
              <a
                className="primary-button"
                href="https://github.com/aakash113"
                target="_blank"
                rel="noreferrer"
              >
                View GitHub
              </a>
            </div>
            <div className="hero-meta">
              <span>Jersey City, NJ</span>
              <span>551-344-9374</span>
              <a href="mailto:varmaaakash2@gmail.com">varmaaakash2@gmail.com</a>
              <a href="https://www.linkedin.com/in/varmaaakash2/" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </div>
          </div>

          <aside className="hero-poster">
            <div className="poster-image">
              <img src="/assets/graduation-photo.jpg" alt="Aakash Varma" />
            </div>
            {/*<div className="poster-caption">*/}
            {/*  <div>Featured profile</div>*/}
            {/*  <strong>Backend systems, CI/CD, product delivery</strong>*/}
            {/*</div>*/}
          </aside>
        </section>

        <section className="score-deck reveal-block">
          <article className="score-card score-card-main score-card-primary">
            <p>AI-Native Systems Leadership</p>
            <h2>Designing scalable APIs, distributed services, and production-ready AI experiences.</h2>
            <span>Technical direction across backend platforms, developer workflows, and customer-facing product delivery.</span>
          </article>
          <article className="score-card score-card-compact">
            <p>Experience</p>
            <strong>5+ years</strong>
            <span>Building and leading real-world engineering systems</span>
          </article>
          <article className="score-card score-card-compact">
            <p>Stack</p>
            <strong>Node.js, TypeScript</strong>
            <span>React, GraphQL, Kafka, PostgreSQL, MongoDB</span>
          </article>
          <article className="score-card score-card-compact">
            <p>Leadership</p>
            <strong>Led 8 engineers</strong>
            <span>Technical direction, mentoring, roadmap execution</span>
          </article>
          <article className="score-card score-card-compact">
            <p>Impact</p>
            <strong>40% faster deployment</strong>
            <span>30–40% faster APIs and stronger delivery through platform architecture and CI/CD</span>
          </article>
          {/*<article className="score-card score-card-main score-card-wide">*/}
          {/*  <p>Currently Working On</p>*/}
          {/*  <h2>BulkCart and scalable CI/CD-driven product delivery.</h2>*/}
          {/*  <span>Building production-oriented commerce systems and backend workflows that are designed to scale cleanly.</span>*/}
          {/*</article>*/}
        </section>

        <section id="projects" className="cinema-grid reveal-block">
          <div className="section-heading">
            <p className="kicker">Featured drops</p>
            <h2>Projects lineup built around systems, AI, and scale.</h2>
          </div>
          <div className="project-showcase">
            {projects.map((project, index) => (
              <article className={`project-tile ${project.accent}`} key={project.name}>
                <a href={project.repo} target="_blank" rel="noreferrer" className="project-shot">
                  <img src={project.image} alt={`${project.name} screenshot`} />
                </a>
                <div className="project-overlay">
                  <div>
                    <p className="project-genre">
                      {String(index + 1).padStart(2, "0")} / {project.genre}
                    </p>
                    <h3>{project.name}</h3>
                  </div>
                  <p>{project.summary}</p>
                  <ul className="project-impact">
                    {project.impact.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <div className="tile-actions">
                    <a href={project.repo} target="_blank" rel="noreferrer" className="primary-button">
                      View Repo
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="sports-layout reveal-block">
          <div className="section-heading">
            <p className="kicker">Career board</p>
            <h2>Experience across engineering leadership, platform architecture, and product delivery.</h2>
          </div>

          <div className="experience-board">
            {experience.map((job) => (
              <article className="experience-card" key={`${job.company}-${job.period}`}>
                <div className="experience-header">
                  <div>
                    <p className="experience-label">{job.period}</p>
                    <h3>{job.role}</h3>
                    <span>
                      {job.company} · {job.location}
                    </span>
                  </div>
                  {/*<span className="experience-chip"></span>*/}
                </div>
                <ul>
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="mixed-zone reveal-block">
          <div className="skills-stage">
          <div className="section-heading">
            <p className="kicker">Skill lanes</p>
            <h2>The technical stack behind the build.</h2>
          </div>
            <div className="skill-lanes">
              {skillLanes.map((lane) => (
                <article className="skill-lane" key={lane.title}>
                  <h3>{lane.title}</h3>
                  <div className="chip-track">
                    {lane.items.map((item) => (
                      <span className="skill-pill" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div id="trophy-room" className="trophy-stage">
            <div className="section-heading">
              <p className="kicker">Trophy room</p>
              <h2>Leadership, discipline, and competitive edge.</h2>
            </div>
            <div className="trophy-video">
              <video src="/assets/achievement-video.mp4" autoPlay muted loop playsInline controls />
            </div>
            <p className="trophy-note">
              These experiences shape how I approach engineering - discipline,
              execution, and consistency.
            </p>
            <div className="trophy-grid">
              {achievements.map((achievement) => (
                <article className="trophy-card" key={achievement}>
                  <span className="trophy-icon">+</span>
                  <p>{achievement}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="education-banner reveal-block">
          <div className="section-heading">
            <p className="kicker">Academics</p>
            {/*<h2>Education presented as part of the story, not a separate table.</h2>*/}
          </div>
          <div className="education-track">
            {education.map((item) => (
              <article className="education-tile" key={item.school}>
                <h3>{item.school}</h3>
                <p>{item.degree}</p>
                <span>{item.meta}</span>
                <strong>{item.extra}</strong>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="contact-finale reveal-block">
          <div className="contact-copy">
            <p className="kicker">Final frame</p>
            <h2>Let&apos;s build scalable systems that actually ship.</h2>
            <p>
              Open to backend, full-stack, and platform engineering roles. I&apos;m especially interested in high-impact teams working on real-world scalable systems.
            </p>
          </div>
          <div className="contact-actions">
            <a className="primary-button" href="mailto:varmaaakash2@gmail.com">
              Email Me
            </a>
            <a
              className="ghost-button"
              href="https://github.com/aakash113"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              className="ghost-button"
              href="https://www.linkedin.com/in/varmaaakash2/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
