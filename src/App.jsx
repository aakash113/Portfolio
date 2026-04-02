import { useEffect } from "react";

const experience = [
  {
    company: "EduTrend (Quanticore LLC)",
    role: "Backend Engineer Intern",
    location: "Remote",
    period: "Mar 2026 - Present",
    bullets: [
      "Built multi-tenant backend services using Node.js, TypeScript, PostgreSQL, and GraphQL for education workflows.",
      "Designed GraphQL APIs powering dashboards, reporting modules, and learner-facing product flows.",
      "Implemented authentication, RBAC, and secure access control for multiple user roles.",
      "Improved backend reliability, service structure, and production readiness for active releases.",
      "Worked with product stakeholders to translate requirements into scalable backend features and predictable API behavior.",
    ],
  },
  {
    company: "AIwrite.in",
    role: "Software Engineer",
    location: "Mumbai, India",
    period: "Jan 2024 - Jul 2024",
    bullets: [
      "Led a team of 8 engineers delivering an enterprise insurance platform using the MEAN stack.",
      "Built scalable APIs, backend workflows, and integration points supporting critical insurance operations.",
      "Reduced deployment time by 40% by improving Jenkins and Docker CI/CD pipelines.",
      "Optimized MongoDB queries and backend services for stronger performance and release stability.",
      "Balanced engineering execution with delivery timelines while coordinating sprint planning and implementation priorities.",
      "Reduced technical debt through refactoring and backend tuning, making the platform easier to maintain as requirements evolved.",
    ],
  },
  {
    company: "Blue Cloud Technologies",
    role: "Full Stack Developer",
    location: "Mumbai, India",
    period: "Nov 2022 - Oct 2023",
    bullets: [
      "Developed and launched 20+ web pages using Node.js and Angular across user-facing product areas.",
      "Maintained 99% uptime while supporting engagement growth through faster fixes and stable delivery.",
      "Strengthened authentication, data synchronization, and reliability across existing applications.",
      "Refactored backend services and improved long-term maintainability across the stack.",
      "Worked across frontend and backend layers to translate product needs into stable releases and cleaner user experiences.",
      "Troubleshot production issues quickly to reduce downtime and improve confidence in day-to-day operations.",
    ],
  },
  {
    company: "City And Talent",
    role: "Backend Developer",
    location: "Mumbai, India",
    period: "Sep 2021 - Jul 2022",
    bullets: [
      "Built RESTful APIs using Node.js, Express, TypeScript, and MongoDB for 10+ tourism-focused platforms.",
      "Designed reusable backend modules that improved development speed across multiple client implementations.",
      "Worked closely with frontend teams to ensure reliable API contracts, smooth integrations, and stable feature delivery.",
      "Handled backend enhancements, issue resolution, and production fixes across active platforms.",
      "Helped shape services that could scale as more tourism clients, workflows, and integrations were introduced.",
    ],
  },
  {
    company: "City And Talent",
    role: "Backend Developer Intern",
    location: "Mumbai, India",
    period: "Apr 2021 - Aug 2021",
    bullets: [
      "Supported backend development by building Node.js APIs and improving MongoDB query behavior for better application performance.",
      "Assisted in debugging, testing, and documenting backend services so features could move more smoothly across development stages.",
      "Worked on API fixes and integration improvements that reduced engineering friction and improved service consistency.",
      "Built practical experience in backend architecture, request handling, and production-oriented engineering workflows.",
      "Supported senior developers with implementation, issue triage, and service-level improvements during live project delivery.",
    ],
  },
  {
    company: "City And Talent",
    role: "Frontend Developer Intern",
    location: "Mumbai, India",
    period: "May 2020 - Mar 2021",
    bullets: [
      "Developed responsive UI components using HTML, CSS, and JavaScript for production-facing workflows across client projects.",
      "Integrated frontend screens with backend APIs and gained hands-on exposure to end-to-end full-stack feature implementation.",
      "Improved usability, interaction consistency, and screen behavior across real product journeys.",
      "Contributed to interface updates that made product screens cleaner, more usable, and easier to connect with backend functionality.",
      "Built a strong early foundation in frontend structure, API-driven UI behavior, and real-world delivery expectations.",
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
      "Designed REST APIs handling product catalog and order workflows.",
      "Implemented Docker-based deployment pipeline support.",
      "Structured the platform for scalable supplier and catalog operations.",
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
      "Combined product-ready reporting UX with backend-ready structures.",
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
    title: "Backend Engineering",
    items: [
      "Node.js",
      "Express",
      "NestJS",
      "GraphQL",
      "REST APIs",
      "JWT Authentication",
      "WebSockets (Socket.IO)"
    ],
  },
  {
    title: "Frontend Engineering",
    items: [
      "React",
      "Next.js",
      "Angular",
      "HTML5",
      "CSS3",
      "Tailwind CSS"
    ],
  },
  {
    title: "Databases & Caching",
    items: [
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "Redis"
    ],
  },
  {
    title: "System Design & Architecture",
    items: [
      "API Design",
      "Scalable Systems",
      "Microservices",
      "Multi-tenant Architecture"
    ],
  },
  {
    title: "DevOps & Cloud",
    items: [
      "Docker",
      "Jenkins",
      "CI/CD Pipelines",
      "AWS (EC2)"
    ],
  },
  {
    title: "Testing & Debugging",
    items: [
      "Postman",
      "Apollo GraphQL",
      "Manual API Testing",
      "Debugging & Logging"
    ],
  },
  {
    title: "Tools & Workflow",
    items: [
      "GitHub",
      "Jira",
      "Linux",
      "Agile/Scrum"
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
            <small>Full Stack Engineer | Systems Builder | CI/CD & Scalable APIs</small>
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
            <p className="kicker">Full Stack Engineer</p>
            <h1>
              BUILDING SCALABLE
              <br />
              SYSTEMS THAT SHIP
              <br />
              FAST AND SCALE
              <br />
              CLEAN.
            </h1>
            {/*<p className="hero-text">*/}
            {/*  Backend & Full-Stack Engineer specializing in Node.js, distributed*/}
            {/*  systems, and production-grade APIs. I focus on performance,*/}
            {/*  reliability, and shipping real-world products.*/}
            {/*</p>*/}<p className="hero-text hero-text">
              3+ years of experience building and scaling applications using
              Node.js, TypeScript, React, PostgreSQL, and MongoDB. Experienced in
              CI/CD, Docker, and cloud deployments. I build systems that don&apos;t
              just work - they scale.
            </p>
            <div className="hero-actions">
              {/*<a className="primary-button" href="#projects">*/}
              {/*  View Projects*/}
              {/*</a>*/}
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
            <p>Backend & Systems Engineering</p>
            <h2>Designing APIs, scalable services, and production systems.</h2>
            <span>Production-minded backend engineering built around clean delivery and reliable scale.</span>
          </article>
          <article className="score-card score-card-compact">
            <p>Experience</p>
            <strong>3+ years</strong>
            <span>Building and shipping real-world applications</span>
          </article>
          <article className="score-card score-card-compact">
            <p>Stack</p>
            <strong>Node.js, TypeScript</strong>
            <span>Angular, React, PostgreSQL, MongoDB</span>
          </article>
          <article className="score-card score-card-compact">
            <p>Leadership</p>
            <strong>Athlete mindset</strong>
            <span>Team leadership experience</span>
          </article>
          <article className="score-card score-card-compact">
            <p>Impact</p>
            <strong>40% faster deployment</strong>
            <span>Improved delivery through Jenkins + Docker CI/CD</span>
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
            <h2>Projects lineup</h2>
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
            <h2>Experience across full stack engineering, systems, and product delivery.</h2>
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
                  <span className="experience-chip">Season</span>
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
              <h2>the skill sheet.</h2>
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
