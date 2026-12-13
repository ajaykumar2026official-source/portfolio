import { useEffect, useRef, useState } from "react";
import myPhoto from "./assets/me.png";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Service", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
];

const services = [
  {
    title: "UI/UX Website Design",
    description:
      "Clean, user-focused layouts with clear structure, smooth navigation, and strong visual hierarchy.",
    chips: ["Modern layouts", "Reusable design", "Responsive design"],
  },
  {
    title: "Frontend Development",
    description:
      "Responsive interfaces using HTML, CSS, and JavaScript with clean, consistent, and reusable components.",
    chips: ["Clean HTML/CSS", "React components", "Smooth interactions"],
  },
  {
    title: "Performance & Responsiveness",
    description:
      "Fast, mobile-first websites optimized for speed, accessibility, and dependable performance.",
    chips: ["Speed optimization", "Asset efficiency", "Core Web Vitals"],
  },
  {
    title: "WordPress Implementation",
    description:
      "Lightweight WordPress setups with easy updates, fast loading, and scalable sections.",
    chips: ["Theme setup", "Content editing", "SEO friendly"],
  },
];

const approach = [
  {
    step: "01",
    title: "Understand users & goals",
    text: "Research, context, and scope before visuals.",
  },
  {
    step: "02",
    title: "Create clean UI layouts",
    text: "Balanced spacing, typography, and hierarchy.",
  },
  {
    step: "03",
    title: "Responsive experiences",
    text: "Mobile-first flow that scales to desktop.",
  },
];

const stats = [
  { value: "02+", label: "Years of Experience" },
  { value: "15+", label: "Projects Completed" },
  { value: "05+", label: "Clients Served" },
];

const skills = [
  {
    title: "Core Skills",
    items: [
      "UI/UX layout",
      "Frontend Dev",
      "Responsive Web Design",
      "Component-based Design",
    ],
  },
  {
    title: "Frontend Tech",
    items: ["HTML", "CSS", "JavaScript", "React.Js", "Tailwind", "WordPress", "Vite" ,"Next.Js","Shopify"],
  },
  {
    title: "Design Tools",
    items: ["Figma", "Photoshop", "Adobe XD", "Canva" ],
  },
  {
    title: "Tools & Interaction",
    items: ["GitHub", "Netlify", "Vite", "Interactions","Animations","Vercel"],
  },
];

const projects = [
  {
    name: "Nafazo - Quick Commerce App",
    description:
      "Quick-commerce ecommerce mobile app with instant product cataloging, dynamic category filters, real-time cart management, and location-based delivery tracking.",
  },
  {
    name: "AI Automations & Workflow Dashboard",
    description:
      "Enterprise-grade AI automation platform with visual workflow builders, data extraction tools, automated email and database triggers, and real-time analytics.",
  },
  {
    name: "Health Management Mobile App",
    description:
      "Healthcare mobile interface for managing patient profiles, diagnostic reports, and secure doctor-patient communication.",
  },
  {
    name: "Educational Assignment Portal",
    description:
      "Student-focused web platform for generating and tracking academic assignments with intuitive forms and structured data management.",
  },
  {
    name: "Contactless Ordering System",
    description:
      "Full-stack restaurant ordering solution with real-time UI updates for seamless customer-to-vendor communication.",
  },
  {
    name: "SaaS Landing Page",
    description:
      "Conversion-ready page with clear messaging and CTA layout.",
  },
  {
    name: "Admin Dashboard",
    description:
      "Data-heavy UI with modular cards, charts, and filters.",
  },
  {
    name: "E-commerce Product Page",
    description:
      "Product-focused design with image gallery and clear details.",
  },
  {
    name: "Blog Layout",
    description:
      "Content-first design with strong hierarchy and readability.",
  },
  {
    name : "Neet Navigation",
    description:
      "Clean, intuitive navigation with smooth transitions and clear structure.",
  },
  {
    name:"Kollege Mobile App",
    description:
      "Mobile-first design with intuitive navigation and seamless interactions.",
  }

];

const roleTitles = ["Front-End Developer", "Designer", "Freelancer"];
const contactEmail = "ajaychoudhary6672@gmail.com";
const linkedinProfile = "https://www.linkedin.com/in/ajay-choudhary-86683225b";

const buttonBase =
  "motion-button inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all sm:px-5 sm:text-sm";

const buttonPrimary =
  `${buttonBase} bg-white/30 text-ink hover:-translate-y-0.5 hover:bg-white/50`;

const buttonGhost =
  `${buttonBase} border border-white/10 bg-white/5 text-cloud hover:-translate-y-0.5 hover:border-white/30`;

const cardBase =
  "animated-card rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 via-white/5 to-transparent p-5 shadow-[0_20px_50px_rgba(0,0,0,0.45)] sm:p-6";

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="text-center">
      <p className="text-xs uppercase tracking-[0.25em] text-haze sm:tracking-[0.4em]">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-2xl text-cloud sm:text-3xl md:text-4xl">
        {title}
      </h2>
      <p className="mt-3 text-sm text-haze md:text-base">{description}</p>
    </div>
  );
}

function SocialIcon({
  href,
  label,
  path,
}: {
  href: string;
  label: string;
  path: string;
}) {
  return (
    <a
      className="social-icon flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-cloud transition hover:-translate-y-0.5 hover:border-white/30"
      href={href}
      aria-label={label}
      target="_blank"
      rel="noreferrer"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="currentColor"
        aria-hidden
      >
        <path d={path} />
      </svg>
    </a>
  );
}

function HeroPortrait() {
  return (
    <div className="relative mx-auto h-[300px] w-[240px] overflow-hidden rounded-[48px] border border-white/10 bg-[#0f172a] sm:h-[320px] sm:w-[260px] md:h-[360px] md:w-[280px]">
      <div className="absolute -top-12 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-tide/30 blur-3xl" />
      <img
        src={myPhoto}
        alt="Ajay portrait"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.2),transparent_55%)]" />
      <div className="absolute bottom-6 left-6 rounded-full bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.25em] text-haze sm:tracking-[0.3em]">
        Portfolio
      </div>
    </div>
  );
}

export default function App() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [isCopied, setIsCopied] = useState(false);
  const [activeSection, setActiveSection] = useState(navLinks[0].href);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const copyTimeoutRef = useRef<number | null>(null);

  const handleCopyEmail = async () => {
    if (copyTimeoutRef.current) {
      window.clearTimeout(copyTimeoutRef.current);
    }

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(contactEmail);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = contactEmail;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "absolute";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }

      setIsCopied(true);
      copyTimeoutRef.current = window.setTimeout(() => {
        setIsCopied(false);
      }, 2000);
    } catch (error) {
      console.error("Failed to copy email", error);
    }
  };

  useEffect(() => {
    const intervalId = setInterval(() => {
      setRoleIndex((current) => (current + 1) % roleTitles.length);
    }, 1800);

    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        window.clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const revealElements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );

    if (!("IntersectionObserver" in window)) {
      revealElements.forEach((element) =>
        element.classList.add("is-visible"),
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" },
    );

    revealElements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [showAllProjects]);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector<HTMLElement>(link.href))
      .filter((section): section is HTMLElement => section !== null);

    if (!sections.length) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { threshold: 0.2, rootMargin: "-30% 0px -55% 0px" },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="page-shell relative min-h-screen overflow-hidden bg-ink text-cloud">
      <div className="ambient-orb ambient-orb-one pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-tide/20 blur-[120px]" />
      <div className="ambient-orb ambient-orb-two pointer-events-none absolute top-1/2 -left-24 h-72 w-72 rounded-full bg-ember/20 blur-[120px]" />
      <div className="ambient-orb ambient-orb-three pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-bloom/20 blur-[120px]" />

      <div className="fixed left-0 right-0 top-0 z-50">
        <div className="mx-auto max-w-[1600px] px-4 pt-5 sm:px-6 sm:pt-6 md:px-10">
          <div className="site-nav rounded-full border border-white/10 bg-ink/70 backdrop-blur">
            <nav className="flex items-center justify-between gap-4 px-4 py-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-white/5 text-sm font-semibold">
                  <img
                    src={myPhoto}
                    alt="Ajay"
                    className="h-full w-full object-cover"
                  />
                </span>
                <span className="text-xs uppercase tracking-[0.2em] text-haze sm:tracking-[0.3em]">
                  portfolio
                </span>
              </div>
              <div
                id="primary-navigation"
                className="nav-links flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[0.7rem] text-haze sm:text-xs md:justify-start"
              >
                {navLinks.map((link) => {
                  const isActive = activeSection === link.href;

                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      className={`relative rounded-full px-3 py-1 transition hover:bg-white/10 hover:text-cloud ${
                        isActive
                          ? "text-cloud after:absolute after:bottom-0 after:left-3 after:right-3 after:h-[2px] after:rounded-full after:bg-cloud/80"
                          : "text-haze"
                      }`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </div>
              <div className="nav-cta">
                <a
                  className={`${buttonGhost} text-center`}
                  href="#contact"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Let’s Talk
                </a>
              </div>
              <button
                type="button"
                className="nav-toggle inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-cloud transition hover:border-white/30"
                aria-expanded={isMenuOpen}
                aria-controls="mobile-sidebar"
                onClick={() => setIsMenuOpen((open) => !open)}
              >
                <span className="sr-only">Toggle menu</span>
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                >
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              </button>
            </nav>
          </div>
        </div>
      </div>

      <div
        className={`mobile-sidebar fixed inset-0 z-50 ${
          isMenuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!isMenuOpen}
      >
        <div
          className={`absolute inset-0 bg-ink/80 backdrop-blur-sm transition-opacity ${
            isMenuOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setIsMenuOpen(false)}
        />
        <aside
          id="mobile-sidebar"
          className={`absolute right-0 top-0 h-full w-72 max-w-[80vw] border-l border-white/10 bg-ink/95 p-6 transition-transform ${
            isMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-[0.3em] text-haze">
              Menu
            </span>
            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-cloud"
              onClick={() => setIsMenuOpen(false)}
            >
              <span className="sr-only">Close menu</span>
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
              >
                <path d="M6 6l12 12M18 6l-12 12" />
              </svg>
            </button>
          </div>
          <div className="mt-6 flex flex-col gap-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;

              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`rounded-2xl border border-white/10 px-4 py-3 text-sm transition ${
                    isActive
                      ? "border-white/30 bg-white/10 text-cloud"
                      : "bg-white/5 text-haze hover:border-white/30 hover:text-cloud"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
          <div className="mt-6">
            <a
              className={`${buttonPrimary} w-full`}
              href="#contact"
              onClick={() => setIsMenuOpen(false)}
            >
              Let’s Talk
            </a>
          </div>
        </aside>
      </div>

      <div className="relative mx-auto flex max-w-[1600px] flex-col gap-16 px-4 pb-20 pt-28 sm:px-6 sm:pt-32 md:px-10 md:pb-24">
        <header id="home" className="flex scroll-mt-32 flex-col gap-14">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="hero-copy flex flex-col gap-6 text-center reveal lg:text-left" data-reveal>
              <p className="text-lg uppercase tracking-[0.2em] text-haze sm:text-2xl sm:tracking-[0.4em]">
                I am Ajay Choudhary
              </p>
              <h1 className="font-display text-3xl leading-tight sm:text-4xl md:text-6xl">
                
               
                <span
                  key={roleTitles[roleIndex]}
                  className="role-title transition-opacity duration-300"
                  aria-live="polite"
                >
                  {roleTitles[roleIndex]}
                </span>
              </h1>
              <p className="mx-auto max-w-xl text-sm text-haze md:text-base lg:mx-0">
                Blending thoughtful design with clean, responsive development to
                create websites that look great and perform flawlessly.
              </p>
              <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
                <a className={buttonPrimary} href="/Ajay_11_Resume.pdf">
                  Download CV
                </a>
                <a className={buttonGhost} href="#projects">
                  View Work
                </a>
              </div>
              <div className="flex justify-center gap-3 lg:justify-start">
                <SocialIcon
                  href={linkedinProfile}
                  label="LinkedIn"
                  path="M6.94 7.5H3.56V21h3.38V7.5ZM5.25 3a1.96 1.96 0 0 0-2.06 2 1.96 1.96 0 0 0 2.06 2 1.96 1.96 0 0 0 2.06-2A1.96 1.96 0 0 0 5.25 3ZM20.5 13.3V21h-3.38v-7.1c0-1.78-.64-3-2.24-3-1.22 0-1.94.82-2.26 1.62-.12.29-.14.7-.14 1.12V21H9.1s.05-11.7 0-12.9h3.38v1.83c.45-.69 1.27-1.67 3.1-1.67 2.26 0 3.94 1.48 3.94 4.64Z"
                />
                <SocialIcon
                  href="https://github.com"
                  label="GitHub"
                  path="M12 2.25c-5.38 0-9.75 4.37-9.75 9.75 0 4.3 2.8 7.95 6.67 9.24.49.1.67-.21.67-.47 0-.23-.01-.85-.01-1.67-2.71.59-3.28-1.3-3.28-1.3-.44-1.12-1.08-1.42-1.08-1.42-.88-.6.07-.59.07-.59 1 .07 1.52 1.02 1.52 1.02.88 1.5 2.32 1.07 2.88.82.09-.65.34-1.07.62-1.31-2.16-.25-4.43-1.08-4.43-4.82 0-1.06.38-1.93 1-2.61-.1-.25-.44-1.25.09-2.61 0 0 .82-.26 2.7 1a9.33 9.33 0 0 1 4.9 0c1.88-1.26 2.7-1 2.7-1 .53 1.36.19 2.36.09 2.61.62.68 1 1.55 1 2.61 0 3.75-2.28 4.56-4.45 4.8.35.3.66.89.66 1.79 0 1.29-.01 2.33-.01 2.65 0 .26.18.58.68.47A9.75 9.75 0 0 0 21.75 12c0-5.38-4.37-9.75-9.75-9.75Z"
                />
                 <SocialIcon
                  href="https://wa.me/8351903301"
                  label="Whatsapp"
                  path="M20.52 3.48A11.88 11.88 0 0 0 12.06.25C6.28.25 1.75 4.78 1.75 10.56c0 1.86.49 3.68 1.42 5.27L.25 21l5.24-1.38a11.8 11.8 0 0 0 5.57 1.44h-.01c5.78-.01 10.31-4.64 10.31-10.42a11.88 11.88 0 0 0-3.07-8Z"
                />
              </div>
            </div>
            <div
              className="hero-portrait-wrap flex justify-center lg:justify-end reveal"
              data-reveal
              style={{ transitionDelay: "120ms" }}
            >
              <HeroPortrait />
            </div>
          </div>
        </header>

        <section id="services" className="scroll-mt-32 space-y-10">
          <div className="reveal" data-reveal>
            <SectionHeading
              eyebrow="Services"
              title="Services"
              description="Designing clean scalable responsive websites"
            />
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <article
                key={service.title}
                className={`${cardBase} reveal`}
                data-reveal
                style={{ transitionDelay: `${index * 90}ms` }}
              >
                <h3 className="font-display text-lg text-cloud">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm text-haze">
                  {service.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {service.chips.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-haze"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="scroll-mt-32 space-y-10">
          <div className="reveal" data-reveal>
            <SectionHeading
              eyebrow="About Me"
              title="About Me"
              description="Designing digital experiences with clarity, purpose, and personality."
            />
          </div>
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className={`${cardBase} reveal`} data-reveal>
              <p className="text-sm text-haze">
                I'm a front-end developer and designer passionate about crafting
                clean, intuitive, and responsive digital experiences. I focus on
                turning ideas into seamless interfaces by understanding user
                needs, designing thoughtful UI layouts, and ensuring smooth
                interactions across devices.
              </p>
              <p className="mt-4 text-sm text-haze">
                My approach blends design aesthetics with development best
                practices to ship fast, polished, and reliable web products.
              </p>
              <p className="mt-4 text-sm text-haze">
                Currently freelancing and open to collaborations, I help teams
                turn ideas into production-ready websites with strong
                performance, accessibility, and maintainable code.
              </p>
            </div>
            <div
              className="space-y-4 reveal"
              data-reveal
              style={{ transitionDelay: "120ms" }}
            >
              <p className="text-xs uppercase tracking-[0.25em] text-haze sm:tracking-[0.4em]">
                My Approach
              </p>
              <div className="grid gap-3">
                {approach.map((item) => (
                  <div
                    key={item.step}
                    className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 text-xs font-semibold text-cloud">
                      {item.step}
                    </span>
                    <div>
                      <p className="text-sm text-cloud">{item.title}</p>
                      <p className="text-xs text-haze">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-center reveal"
                data-reveal
                style={{ transitionDelay: `${index * 90}ms` }}
              >
                <p className="font-display text-2xl text-cloud">
                  {stat.value}
                </p>
                <p className="text-xs uppercase tracking-[0.2em] text-haze sm:tracking-[0.3em]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="skills" className="scroll-mt-32 space-y-10">
          <div className="reveal" data-reveal>
            <SectionHeading
              eyebrow="Skills"
              title="Skills"
              description="Crafting seamless layouts and clean code"
            />
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {skills.map((group, index) => (
              <div
                key={group.title}
                className={`${cardBase} reveal`}
                data-reveal
                style={{ transitionDelay: `${index * 90}ms` }}
              >
                <h3 className="font-display text-lg text-cloud">
                  {group.title}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2 text-sm text-haze">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="scroll-mt-32 space-y-10">
          <div className="reveal" data-reveal>
            <SectionHeading
              eyebrow="Projects"
              title="Projects"
              description="Selected UI builds and experiments"
            />
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, showAllProjects ? projects.length : 6).map((project, index) => (
              <article
                key={project.name}
                className={`${cardBase} reveal`}
                data-reveal
                style={{ transitionDelay: `${index * 90}ms` }}
              >
                <h3 className="font-display text-lg text-cloud">
                  {project.name}
                </h3>
                <p className="mt-3 text-sm text-haze">
                  {project.description}
                </p>
              </article>
            ))}
          </div>
          {projects.length > 6 && (
            <div className="flex justify-center">
              <button
                type="button"
                className={buttonPrimary}
                onClick={() => setShowAllProjects((showAll) => !showAll)}
              >
                {showAllProjects ? "Show Less" : "View More"}
              </button>
            </div>
          )}
        </section>

        <section id="contact" className="scroll-mt-32 space-y-6">
          <div
            className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-white/10 bg-white/5 px-6 py-8 text-center md:flex-row md:text-left reveal"
            data-reveal
          >
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-haze sm:tracking-[0.4em]">
                Let’s Connect
              </p>
              <h3 className="mt-2 font-display text-2xl text-cloud">
                Ready to build something memorable?
              </h3>
              <p className="mt-2 text-sm text-haze">
                Reach out for collaborations, freelance, or full-time roles.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a className={buttonPrimary} href={`mailto:${contactEmail}`}>
                Email Me
              </a>
              <a className={buttonGhost} href="/Ajay_11_Resume.pdf">
                Resume
              </a>
            </div>
          </div>
        </section>

        <section id="get-in-touch" className="scroll-mt-32 space-y-10">
          <div className="flex flex-col gap-2 border-b border-white/10 pb-6 reveal" data-reveal>
            <h2 className="font-display text-3xl text-cloud md:text-4xl">
              Start Your Project
            </h2>
            <p className="text-sm text-haze">Build something amazing with me</p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <form
              action="https://api.web3forms.com/submit"
              method="POST"
              className="grid gap-6 rounded-3xl border border-white/10 bg-white/5 p-6 md:grid-cols-2 reveal"
              data-reveal
            >
              <input
                type="hidden"
                name="access_key"
                value="2d02c0c6-ae75-4fc9-a7f3-a4d4c2a05779"
              />
              <input type="hidden" name="from_name" value="Ajay Portfolio" />
              <input
                type="hidden"
                name="redirect"
                value="https://web3forms.com/success"
              />
              <input type="checkbox" name="botcheck" className="hidden" />
              <div className="md:col-span-2">
                <p className="text-xs uppercase tracking-[0.25em] text-haze sm:tracking-[0.4em]">
                  Share Your Vision
                </p>
                <p className="mt-2 text-sm text-haze">
                  Tell me about your project and what you need.
                </p>
              </div>
              <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.2em] text-haze sm:tracking-[0.3em]">
                Name
                <input
                  name="name"
                  type="text"
                  placeholder="Your name"
                  required
                  className="rounded-2xl border border-white/10 bg-transparent px-4 py-3 text-sm text-cloud placeholder:text-haze focus:border-white/30 focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.2em] text-haze sm:tracking-[0.3em]">
                Email
                <input
                  name="email"
                  type="email"
                  placeholder="Your email"
                  required
                  className="rounded-2xl border border-white/10 bg-transparent px-4 py-3 text-sm text-cloud placeholder:text-haze focus:border-white/30 focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.2em] text-haze sm:tracking-[0.3em]">
                Subject
                <input
                  name="subject"
                  type="text"
                  placeholder="Your subject"
                  className="rounded-2xl border border-white/10 bg-transparent px-4 py-3 text-sm text-cloud placeholder:text-haze focus:border-white/30 focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.2em] text-haze sm:tracking-[0.3em] md:col-span-2">
                Message
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Write your text..."
                  className="rounded-2xl border border-white/10 bg-transparent px-4 py-3 text-sm text-cloud placeholder:text-haze focus:border-white/30 focus:outline-none"
                />
              </label>
              <div className="md:col-span-2">
                <button className={buttonPrimary} type="submit">
                  Submit Now
                </button>
              </div>
            </form>

            <div
              className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/5 p-6 reveal"
              data-reveal
              style={{ transitionDelay: "120ms" }}
            >
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-haze sm:tracking-[0.4em]">
                  Quick Contact? Scan Me!
                </p>
                <p className="mt-2 text-sm text-haze">
                  You can also reach me directly.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col items-center gap-3">
                    <div className="grid h-36 w-36 place-items-center rounded-xl bg-white/10 p-3">
                      <img
                        src="/email-qr.png"
                        alt="Email QR code"
                        className="h-full w-full rounded-lg bg-white p-2"
                        loading="lazy"
                      />
                    </div>
                    <p className="text-[0.7rem] uppercase tracking-[0.3em] text-haze">
                      Email
                    </p>
                  </div>
                  <div className="flex flex-col items-center gap-3">
                    <div className="grid h-36 w-36 place-items-center rounded-xl bg-white/10 p-3">
                      <img
                        src="/linkedin-qr.png"
                        alt="LinkedIn QR code"
                        className="h-full w-full rounded-lg bg-white p-2"
                        loading="lazy"
                      />
                    </div>
                    <p className="text-[0.7rem] uppercase tracking-[0.3em] text-haze">
                      LinkedIn
                    </p>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.2em] text-haze sm:tracking-[0.3em]">
                  Email me directly
                </p>
                <p className="text-base text-cloud">{contactEmail}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a className={buttonPrimary} href={`mailto:${contactEmail}`}>
                  Send Email
                </a>
                <button
                  className={buttonGhost}
                  type="button"
                  onClick={handleCopyEmail}
                >
                  {isCopied ? "Copied" : "Copy"}
                </button>
              </div>
            </div>
          </div>
        </section>

      </div>

     
    </div>
  );
}
