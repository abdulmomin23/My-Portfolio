"use client";

import { useEffect, useRef, useState } from "react";

const skillItems = [
  { name: "Python", icon: "python/python-original.svg" },
  { name: "FastAPI", icon: "fastapi/fastapi-original.svg" },
  { name: "Next.js", icon: "nextjs/nextjs-original.svg" },
  { name: "TypeScript", icon: "typescript/typescript-original.svg" },
  { name: "PostgreSQL", icon: "postgresql/postgresql-original.svg" },
  { name: "Supabase", icon: "supabase/supabase-original.svg" },
  { name: "Git", icon: "git/git-original.svg" },
  { name: "Arduino", icon: "arduino/arduino-original.svg" },
  { name: "Embedded C", icon: "c/c-original.svg" },
  { name: "Figma", icon: "figma/figma-original.svg" },
];

const orbitSkills = ["Python", "FastAPI", "Next.js", "TypeScript", "PostgreSQL", "Supabase", "Arduino", "Figma"]
  .map((name) => skillItems.find((skill) => skill.name === name))
  .filter((skill) => skill !== undefined);

const birdColors = ["#f15b2a", "#d63384", "#4776e6", "#16a085", "#8f57d6"];
const publicAsset = (path) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;
const contactMethods = [
  { type: "email", label: "Email", detail: "abdulmomin24swe@gmail.com", href: "mailto:abdulmomin24swe@gmail.com" },
  { type: "phone", label: "Phone", detail: "+880 1608-166322", href: "tel:+8801608166322" },
  { type: "whatsapp", label: "WhatsApp", detail: "01906936472", href: "https://wa.me/8801906936472", external: true },
  { type: "github", label: "GitHub", detail: "github.com/abdulmomin23", href: "https://github.com/abdulmomin23", external: true },
  { type: "linkedin", label: "LinkedIn", detail: "Connect professionally", href: "https://www.linkedin.com/in/md-abdul-momin-070104220/", external: true },
  { type: "facebook", label: "Facebook", detail: "Facebook profile", href: "https://www.facebook.com/md.abdulmomin.16", external: true },
];

function SocialIcon({ type }) {
  if (type === "email") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm0 3v9h16V8l-8 5.5L4 8Zm1.7-1 6.3 4.3L18.3 7H5.7Z" />
      </svg>
    );
  }
  if (type === "github") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.4a9.7 9.7 0 0 0-3.07 18.9c.49.09.67-.21.67-.47v-1.7c-2.71.59-3.28-1.15-3.28-1.15-.44-1.13-1.08-1.43-1.08-1.43-.89-.61.07-.6.07-.6.98.07 1.5 1.01 1.5 1.01.87 1.49 2.29 1.06 2.85.81.09-.63.34-1.06.62-1.31-2.17-.25-4.44-1.08-4.44-4.82 0-1.07.38-1.94 1-2.62-.1-.25-.43-1.24.1-2.59 0 0 .82-.26 2.66 1a9.2 9.2 0 0 1 4.84 0c1.84-1.26 2.66-1 2.66-1 .53 1.35.2 2.34.1 2.59.62.68 1 1.55 1 2.62 0 3.75-2.28 4.57-4.45 4.81.35.3.66.9.66 1.81v2.68c0 .26.18.57.68.47A9.7 9.7 0 0 0 12 2.4Z"/>
      </svg>
    );
  }
  if (type === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5.3 7.9H2.1V21h3.2V7.9ZM3.7 2A1.9 1.9 0 1 0 3.7 5.8 1.9 1.9 0 0 0 3.7 2ZM21.9 13.3c0-3.9-2.1-5.7-4.9-5.7a4.3 4.3 0 0 0-3.9 2.1V7.9H9.9V21h3.2v-6.5c0-1.7.3-3.4 2.5-3.4 2.1 0 2.1 2 2.1 3.5V21h3.2l.9-7.7Z"/>
      </svg>
    );
  }
  if (type === "facebook") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13.7 22v-9h3l.5-3.5h-3.5V7.2c0-1 .3-1.7 1.7-1.7h1.9V2.3c-.3 0-1.5-.2-2.8-.2-2.8 0-4.7 1.7-4.7 4.8v2.6H6.7V13h3.1v9h3.9Z"/>
      </svg>
    );
  }
  if (type === "whatsapp") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.5a9.3 9.3 0 0 0-8 14.1L3 21l4.5-1.2A9.3 9.3 0 1 0 12 2.5Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M9.1 7.7c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1-1.1 2.4s1.1 2.8 1.3 3c.2.2 2.1 3.3 5.1 4.5 2.5 1 3 .8 3.5.8s1.7-.7 1.9-1.4c.2-.7.2-1.3.1-1.4-.1-.1-.3-.2-.7-.4l-2.1-1c-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.7-1.7-1-.9-1.7-2-1.9-2.3-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.5 0-.6Z"/>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6.6 3.3 9.1 8l-1.7 1.7a14.1 14.1 0 0 0 6.9 6.9l1.7-1.7 4.7 2.5-.6 2.4c-.2.8-.9 1.3-1.7 1.3C10 20.4 3.6 14 3 5.6c0-.8.5-1.5 1.3-1.7l2.3-.6Z"/>
    </svg>
  );
}

const featuredProjects = [
  {
    index: "01",
    category: "Embedded Systems",
    title: "Fire Detection & Autonomous Firefighting Robot",
    description:
      "Designed an autonomous firefighting robot with automatic fire detection, movement, water delivery, and GSM alerts for the response team.",
    stack: ["Arduino Uno", "Embedded C", "GSM", "Sensors"],
  },
  {
    index: "02",
    category: "Full-Stack System",
    title: "Daffodil Smart Transport",
    description:
      "A smart university transport platform covering passenger booking, real-time GPS tracking, driver communication, and admin fleet management.",
    stack: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL"],
    href: "https://github.com/abdulmomin23/Daffodil-Smart-Transport",
  },
  {
    index: "03",
    category: "Web Platform",
    title: "Barakah Agro & Livestock",
    description:
      "A Bangla-English farm storefront with product, order, customer inquiry, payment, and administration workflows.",
    stack: ["Python", "FastAPI", "JavaScript", "PostgreSQL"],
    href: "https://github.com/abdulmomin23/barakah-agro-livestock-farm",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [repoStatus, setRepoStatus] = useState("GitHub profile");
  const [theme, setTheme] = useState("light");
  const [contactOpen, setContactOpen] = useState(false);
  const contactDialogRef = useRef(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem("portfolio-theme");
    const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    const initialTheme = savedTheme || preferredTheme;
    setTheme(initialTheme);
    document.documentElement.dataset.theme = initialTheme;

    let lastParticle = 0;
    const particleTimers = new Set();
    const coarsePointer = window.matchMedia("(pointer: coarse)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const createParticle = (isDark, x, y, burst = null) => {
      const particle = document.createElement("span");
      particle.className = `${isDark ? "cursor-firefly" : "cursor-bird"}${burst ? " click-burst-particle" : ""}`;
      particle.setAttribute("aria-hidden", "true");
      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;
      if (!isDark) {
        particle.style.setProperty("--bird-color", birdColors[Math.floor(Math.random() * birdColors.length)]);
      }

      if (burst) {
        particle.style.setProperty("--burst-x", `${burst.x}px`);
        particle.style.setProperty("--burst-y", `${burst.y}px`);
        particle.style.setProperty("--burst-turn", `${Math.random() * 100 - 50}deg`);
      } else {
        particle.style.setProperty("--flight-x", `${Math.random() * 60 - 30}px`);
        particle.style.setProperty(
          "--flight-y",
          isDark ? `${Math.random() * 52 - 38}px` : `${-(40 + Math.random() * 45)}px`
        );
        particle.style.setProperty("--flight-turn", `${Math.random() * 50 - 25}deg`);
      }

      if (!isDark) {
        const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        const silhouette = document.createElementNS("http://www.w3.org/2000/svg", "path");
        icon.setAttribute("viewBox", "0 0 24 16");
        silhouette.setAttribute(
          "d",
          "M1 10c3-6 7-7 11 0 4-7 8-6 11 0-5-2-8-1-11 3-3-4-6-5-11-3Z"
        );
        icon.appendChild(silhouette);
        particle.appendChild(icon);
      }

      document.body.appendChild(particle);
      const timer = window.setTimeout(() => {
        particle.remove();
        particleTimers.delete(timer);
      }, burst ? 1200 : isDark ? 1900 : 1600);
      particleTimers.add(timer);
    };
    const createClickBurst = (control, event) => {
      if (reducedMotion.matches) return;

      const bounds = control.getBoundingClientRect();
      const x = event.detail === 0 ? bounds.left + bounds.width / 2 : event.clientX;
      const y = event.detail === 0 ? bounds.top + bounds.height / 2 : event.clientY;
      const isDark = document.documentElement.dataset.theme === "dark";
      const particleCount = 22;

      for (let index = 0; index < particleCount; index += 1) {
        const angle = (index / particleCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.2;
        const distance = 70 + Math.random() * 90;
        createParticle(isDark, x, y, {
          x: Math.cos(angle) * distance,
          y: Math.sin(angle) * distance,
        });
      }
    };
    const handleControlClick = (event) => {
      if (!(event.target instanceof Element)) return;
      const control = event.target.closest("a, button");
      if (control) createClickBurst(control, event);
    };
    const handlePointer = (event) => {
      if (coarsePointer.matches || reducedMotion.matches) return;

      const root = document.documentElement;
      root.style.setProperty("--cursor-x", `${event.clientX}px`);
      root.style.setProperty("--cursor-y", `${event.clientY}px`);
      const isDark = root.dataset.theme === "dark";
      const now = Date.now();
      if (now - lastParticle < (isDark ? 180 : 120)) return;
      lastParticle = now;

      createParticle(isDark, event.clientX, event.clientY);
    };
    const handleScroll = () => {
      const progress = Math.min(window.scrollY / Math.max(document.body.scrollHeight - window.innerHeight, 1), 1);
      document.documentElement.style.setProperty("--scroll-progress", progress.toFixed(3));
    };
    window.addEventListener("pointermove", handlePointer);
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("click", handleControlClick, true);
    handleScroll();

    const revealObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

    const sectionObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }),
      { rootMargin: "-35% 0px -55% 0px" }
    );
    document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));

    const tiltCards = [...document.querySelectorAll(".featured-project, .timeline article")];
    const handleTiltMove = (event) => {
      if (window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;
      const card = event.currentTarget;
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      card.style.setProperty("--tilt-x", `${(0.5 - y) * 7}deg`);
      card.style.setProperty("--tilt-y", `${(x - 0.5) * 9}deg`);
      card.style.setProperty("--shine-x", `${x * 100}%`);
      card.style.setProperty("--shine-y", `${y * 100}%`);
    };
    const resetTilt = (event) => {
      event.currentTarget.style.setProperty("--tilt-x", "0deg");
      event.currentTarget.style.setProperty("--tilt-y", "0deg");
      event.currentTarget.style.setProperty("--shine-x", "50%");
      event.currentTarget.style.setProperty("--shine-y", "40%");
    };
    tiltCards.forEach((card) => {
      card.addEventListener("pointermove", handleTiltMove);
      card.addEventListener("pointerleave", resetTilt);
    });

    fetch("https://api.github.com/users/abdulmomin23/repos?per_page=100&sort=updated", {
      cache: "no-store",
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((response) => {
        if (!response.ok) throw new Error("GitHub is unavailable");
        return response.json();
      })
      .then((data) => {
        const publicRepos = data.filter((repo) => !repo.fork && !repo.archived);
        setRepoStatus(`${publicRepos.length} public repos`);
      })
      .catch(() => setRepoStatus("GitHub profile"));

    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
      particleTimers.forEach((timer) => window.clearTimeout(timer));
      document.querySelectorAll(".cursor-bird, .cursor-firefly").forEach((particle) => particle.remove());
      document.documentElement.style.removeProperty("--cursor-x");
      document.documentElement.style.removeProperty("--cursor-y");
      tiltCards.forEach((card) => {
        card.removeEventListener("pointermove", handleTiltMove);
        card.removeEventListener("pointerleave", resetTilt);
      });
      window.removeEventListener("pointermove", handlePointer);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("click", handleControlClick, true);
    };
  }, []);

  useEffect(() => {
    if (!contactOpen) return;

    const dialog = contactDialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();

    return () => {
      if (dialog?.open) dialog.close();
    };
  }, [contactOpen]);

  const closeMenu = () => setMenuOpen(false);
  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem("portfolio-theme", nextTheme);
  };

  return (
    <>
      <div className="cursor-glow" aria-hidden="true" />
      <div className="dev-grid" aria-hidden="true">
        <span className="grid-code code-a">&lt;main /&gt;</span>
        <span className="grid-code code-b">const idea = build();</span>
        <span className="grid-code code-c">return &lt;solution /&gt;;</span>
        <span className="grid-code code-d">git commit -m &quot;ship&quot;</span>
      </div>
      <header className="nav">
        <a className="brand" href="#home" aria-label="Home">
          <span>M</span>
          <strong>MD ABDUL MOMIN</strong>
        </a>
        <button
          className="menu-button"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <i /><i />
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
          {["home", "about", "projects", "experience", "contact"].map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className={activeSection === item ? "active" : ""}
              onClick={closeMenu}
            >
              {item}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}>
            <span className="theme-sun">☀</span>
            <i><b /></i>
            <span className="theme-moon">☾</span>
          </button>
          <button
            className="nav-action"
            type="button"
            aria-haspopup="dialog"
            aria-expanded={contactOpen}
            aria-controls="contact-methods-dialog"
            onClick={() => {
              setMenuOpen(false);
              setContactOpen(true);
            }}
          >
            <span>Let&apos;s talk</span><b>↗</b>
          </button>
        </div>
      </header>

      <dialog
        ref={contactDialogRef}
        className="contact-dialog"
        id="contact-methods-dialog"
        aria-labelledby="contact-dialog-title"
        onClose={() => setContactOpen(false)}
        onKeyDown={(event) => {
          if (event.key === "Escape") contactDialogRef.current?.close();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) contactDialogRef.current?.close();
        }}
      >
        <div className="contact-dialog-content">
          <div className="contact-dialog-header">
            <div>
              <p className="contact-dialog-kicker">Contact / Let&apos;s connect</p>
              <h2 id="contact-dialog-title">Let&apos;s talk.</h2>
              <p className="contact-dialog-description">Choose how you&apos;d like to get in touch.</p>
            </div>
            <button
              className="contact-dialog-close"
              type="button"
              aria-label="Close contact options"
              onClick={() => contactDialogRef.current?.close()}
            >
              ×
            </button>
          </div>
          <ul className="contact-methods">
            {contactMethods.map((method) => (
              <li key={method.type}>
                <a
                  href={method.href}
                  target={method.external ? "_blank" : undefined}
                  rel={method.external ? "noreferrer" : undefined}
                  onClick={() => contactDialogRef.current?.close()}
                >
                  <span className="contact-method-icon"><SocialIcon type={method.type} /></span>
                  <span className={`contact-method-copy${method.type === "email" ? " contact-email-copy" : ""}`}>
                    <strong>{method.label}</strong>
                    <small>{method.detail}</small>
                  </span>
                  <b aria-hidden="true">↗</b>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </dialog>

      <main>
        <section className="hero" id="home">
          <div className="code-rain" aria-hidden="true">
            <span>&lt;/&gt;</span><span>{`{ }`}</span><span>01</span><span>PY</span>
          </div>
          <div className="hero-copy reveal">
            <p className="kicker"><span />Software Engineer · Dhaka</p>
            <a className="github-badge" href="https://github.com/abdulmomin23" target="_blank" rel="noreferrer">
              <SocialIcon type="github" />
              <span>{repoStatus}</span>
              <b>↗</b>
            </a>
            <h1>
              I build useful
              <span>digital systems.</span>
            </h1>
            <p className="hero-summary">
              Full-stack software engineer working across web applications,
              backend systems, and embedded projects.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#projects">View selected work <b>↓</b></a>
              <a className="text-button" href={publicAsset("/MD_ABDUL_MOMIN_Professional_CV.pdf")} download>
                Download CV <b>↗</b>
              </a>
            </div>
          </div>

          <div className="portrait reveal" aria-label="Portrait and technology skills">
            <div className="portrait-orbit">
              <div className="orbit-track" aria-hidden="true" />
              <div className="orbit-items">
                {orbitSkills.map((skill, index) => {
                  const angle = (360 / orbitSkills.length) * index;
                  return (
                    <div
                      className="orbit-item"
                      key={skill.name}
                      aria-label={skill.name}
                      title={skill.name}
                      style={{
                        "--angle": `${angle}deg`,
                        "--counter-angle": `${-angle}deg`,
                      }}
                    >
                      <span className="orbit-item-content">
                        <img
                          src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${skill.icon}`}
                          alt=""
                        />
                        <span className="orbit-tooltip">{skill.name}</span>
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="portrait-frame">
                <img src={publicAsset("/profile-cutout.png")} alt="Md Abdul Momin" />
              </div>
            </div>
            <div className="portrait-caption">
              <div><span>SOFTWARE ENGINEER</span><strong>Md Abdul Momin</strong></div>
              <span className="portrait-caption-mark">DIU · DHAKA</span>
            </div>
          </div>
        </section>

        <section className="statement" id="about">
          <div className="section-label reveal">
            <span>01</span>
            <p>Profile</p>
          </div>
          <div className="statement-copy reveal">
            <h2>Software is stronger when it solves a <em>real problem.</em></h2>
            <div className="statement-grid">
              <p>
                Software Engineering graduate with experience in Python, FastAPI,
                Next.js, TypeScript, PostgreSQL, and responsive interface development.
              </p>
              <p>
                From university transport platforms to embedded robotics, I enjoy
                turning requirements into practical, reliable systems.
              </p>
            </div>
          </div>
        </section>

        <section className="skills-band" aria-label="Technical skills">
          <div className="skills-track">
            {[...skillItems, ...skillItems].map((skill, index) => (
              <span key={`${skill.name}-${index}`}>
                <img
                  src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${skill.icon}`}
                  alt=""
                  loading="eager"
                />
                {skill.name}
                <i>✳</i>
              </span>
            ))}
          </div>
        </section>

        <section className="projects section-shell" id="projects">
          <div className="section-heading reveal">
            <div className="section-label">
              <span>02</span><p>Selected work</p>
            </div>
            <h2>Work with real-world impact</h2>
          </div>

          <div className="featured-projects">
            {featuredProjects.map((project) => (
              <article className="featured-project reveal" key={project.title}>
                <div className="project-index">{project.index}</div>
                <div className="project-category">{project.category}</div>
                <div className="project-main">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-stack">
                    {project.stack.map((item) => <span key={item}>{item}</span>)}
                  </div>
                </div>
                {project.href ? (
                  <a
                    className="project-link"
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${project.title} on GitHub`}
                  >
                    View project <b>↗</b>
                  </a>
                ) : (
                  <div className="project-link muted-link">Academic project</div>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="experience section-shell" id="experience">
          <div className="section-heading reveal">
            <div className="section-label">
              <span>03</span><p>Experience & Education</p>
            </div>
            <h2>Engineering &amp; leadership</h2>
          </div>
          <div className="timeline reveal">
            <article>
              <time>2022 — 2026</time>
              <div className="timeline-logos">
                <a className="timeline-logo" href="https://daffodilvarsity.edu.bd/" target="_blank" rel="noreferrer" aria-label="Daffodil International University website">
                  <img src={publicAsset("/diu-logo.svg")} alt="Daffodil International University logo" loading="lazy" />
                </a>
              </div>
              <div><h3>BSc. Software Engineering</h3><p>Daffodil International University · Dhaka</p></div>
              <span>Education</span>
            </article>
            <article>
              <time>2022 — 2026</time>
              <div className="timeline-logos">
                <a className="timeline-logo timeline-logo-army" href="https://www.army.mil.bd/" target="_blank" rel="noreferrer" aria-label="Bangladesh Army website">
                  <img src={publicAsset("/bangladesh-army-logo.png")} alt="Bangladesh Army logo" loading="lazy" />
                </a>
                <a className="timeline-logo timeline-logo-bncc" href="https://commons.wikimedia.org/wiki/File:Bncc_logo.png" target="_blank" rel="noreferrer" aria-label="BNCC logo source">
                  <img src={publicAsset("/bncc-logo.png")} alt="Bangladesh National Cadet Corps logo" loading="lazy" />
                </a>
              </div>
              <div><h3>Cadet Corporal & Quartermaster</h3><p>Bangladesh National Cadet Corps · BNCC (Army Wing)</p></div>
              <span>Leadership</span>
            </article>
            <article>
              <time>2020 — 2021</time>
              <div className="timeline-logos">
                <a className="timeline-logo" href="https://nokrekit.com/" target="_blank" rel="noreferrer" aria-label="Nokrek IT Institute website">
                  <img src={publicAsset("/nokrek-logo.png")} alt="Nokrek IT Institute logo" loading="lazy" />
                </a>
              </div>
              <div><h3>Professional Graphics Designer</h3><p>Nokrek IT Institute</p></div>
              <span>Design</span>
            </article>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="contact-inner reveal">
            <p className="eyebrow">04 / Start a conversation</p>
            <h2>Let&apos;s create something<br /><em>that matters.</em></h2>
            <a className="email-link" href="mailto:abdulmomin24swe@gmail.com">
              abdulmomin24swe@gmail.com <b>↗</b>
            </a>
            <div className="contact-links">
              <a href="tel:+8801608166322"><SocialIcon type="phone" /><span>+880 1608-166322</span></a>
              <a href="https://wa.me/8801906936472" target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
                <SocialIcon type="whatsapp" /><span>01906936472</span>
              </a>
              <a href="https://github.com/abdulmomin23" target="_blank" rel="noreferrer"><SocialIcon type="github" /><span>GitHub</span></a>
              <a href="https://www.linkedin.com/in/md-abdul-momin-070104220/" target="_blank" rel="noreferrer"><SocialIcon type="linkedin" /><span>LinkedIn</span></a>
              <a href="https://www.facebook.com/md.abdulmomin.16" target="_blank" rel="noreferrer"><SocialIcon type="facebook" /><span>Facebook</span></a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand" href="#home"><span>M</span><strong>MD ABDUL MOMIN</strong></a>
        <p>© {new Date().getFullYear()} · All rights reserved</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}
