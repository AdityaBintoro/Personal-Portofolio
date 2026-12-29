import { useEffect, useRef, useState } from "react";
import {
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  CodeXml,
  Copy,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  X,
} from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa6";
import {
  SiBootstrap,
  SiCodeigniter,
  SiExpress,
  SiFlask,
  SiGit,
  SiJavascript,
  SiMysql,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiReact,
  SiShadcnui,
  SiSqlite,
  SiTailwindcss,
} from "react-icons/si";
import { TbApi } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";
import type { IconType } from "react-icons";
import { LanguageContext, useContent, type Language } from "./content";
import Projects from "./Projects";
import useScrollReveal from "./useScrollReveal";

const links = ["home", "about", "pendidikan", "project", "keahlian", "kontak"] as const;
const email = "adityabintoro4@gmail.com";
const social = [
  { label: "GitHub", href: "https://github.com/AdityaBintoro", Icon: FaGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/adityabintoro", Icon: FaLinkedin },
  { label: "Instagram", href: "https://www.instagram.com/adityaa_aa35/", Icon: FaInstagram },
  { label: "Email", href: `mailto:${email}`, Icon: Mail },
];
type Skill = [name: string, icon: IconType, color: string];
const skillGroups: Record<string, Skill[]> = {
  Frontend: [
    ["React", SiReact, "#61DAFB"],
    ["JavaScript", SiJavascript, "#F7DF1E"],
    ["Tailwind CSS", SiTailwindcss, "#06B6D4"],
    ["Bootstrap", SiBootstrap, "#7952B3"],
    ["shadcn/ui", SiShadcnui, "#000000"],
  ],
  "Backend & Database": [
    ["Express.js", SiExpress, "#000000"],
    ["REST API", TbApi, "#0284C7"],
    ["Python", SiPython, "#3776AB"],
    ["Flask", SiFlask, "#3BABC3"],
    ["PHP", SiPhp, "#777BB4"],
    ["CodeIgniter", SiCodeigniter, "#EF4223"],
    ["PostgreSQL", SiPostgresql, "#336791"],
    ["MySQL", SiMysql, "#00758F"],
    ["SQLite", SiSqlite, "#003B57"],
  ],
  "Tools & Workflow": [
    ["Git", SiGit, "#F05032"],
    ["VS Code", VscVscode, "#007ACC"],
    ["GitHub", FaGithub, "#181717"],
  ],
};
const technologies = Object.values(skillGroups).flat();

function LanguageToggle({ onToggle }: { onToggle: () => void }) {
  const { language, text } = useContent();
  const code = language.toUpperCase();
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`${code} — ${text.changeLanguage}`}
      title={text.changeLanguage}
      className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-black/10 bg-white px-3 text-[15px] font-semibold text-neutral-600 transition-colors hover:border-black/35"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 36 24"
        className="w-[30px] overflow-hidden rounded-[4px] shadow-sm ring-1 ring-black/10"
      >
        {language === "id" ? (
          <>
            <rect width="36" height="24" fill="white" />
            <rect width="36" height="12" fill="#dc1025" />
          </>
        ) : (
          <>
            <rect width="36" height="24" fill="#012169" />
            <path d="M0 0 36 24M0 24 36 0" stroke="white" strokeWidth="5" />
            <path d="M0 0 36 24M0 24 36 0" stroke="#c8102e" strokeWidth="2" />
            <path d="M0 12H36M18 0V24" stroke="white" strokeWidth="8" />
            <path d="M0 12H36M18 0V24" stroke="#c8102e" strokeWidth="4.8" />
          </>
        )}
      </svg>
      {code}
    </button>
  );
}

function Header({ onToggle }: { onToggle: () => void }) {
  const { text, language } = useContent();
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = links.map((id) => document.getElementById(id)!);
    const update = () => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const section = sections
        .filter((item) => item.getBoundingClientRect().top <= window.innerHeight * 0.35)
        .pop();
      setActive(atBottom ? "kontak" : (section?.id ?? "home"));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [language]);

  return (
    <header
      className="sticky top-0 z-30 border-b border-black/10 bg-paper/95 backdrop-blur-md"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className="shell flex h-full items-center justify-between">
        <a
          className="logo justify-self-start"
          href="#home"
          aria-label={`Aditya Bintoro — ${text.nav.home}`}
          onClick={() => setOpen(false)}
        >
          AB.
        </a>
        <nav
          aria-label={text.navigation}
          id="menu"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-var(--header))] flex-col gap-5 overflow-y-auto border-b border-black/10 bg-paper px-[6vw] py-7 lg:static lg:flex lg:max-h-none lg:flex-row lg:gap-[clamp(1.125rem,4vw-1.4rem,2.75rem)] lg:overflow-visible lg:border-none lg:bg-transparent lg:p-0`}
        >
          {links.map((id) => (
            <a
              key={id}
              className="nav-link whitespace-nowrap"
              aria-current={active === id ? "location" : undefined}
              href={`#${id}`}
              onClick={() => setOpen(false)}
            >
              {text.nav[id]}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageToggle onToggle={onToggle} />
          <a
            href="#kontak"
            onClick={() => setOpen(false)}
            className="hidden items-center gap-2 rounded-full border border-ink px-4 py-2.5 text-sm font-semibold tracking-tight whitespace-nowrap transition-colors hover:bg-ink hover:text-white min-[30rem]:inline-flex xl:gap-3 xl:px-5 xl:py-3"
          >
            {text.contactMe} <ArrowUpRight size={18} />
          </a>
          <button
            className="grid size-11 place-items-center lg:hidden"
            ref={menuButton}
            aria-label={open ? text.closeMenu : text.openMenu}
            aria-controls="menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <div
          className="absolute inset-x-0 top-full -z-10 h-screen bg-black/15 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}
    </header>
  );
}

function Portrait() {
  return (
    <div className="portrait" data-reveal="portrait">
      <div className="halo" />
      <svg
        aria-hidden="true"
        className="waves"
        viewBox="0 0 1200 700"
        fill="none"
        stroke="currentColor"
        strokeWidth=".82"
      >
        {Array.from({ length: 31 }, (_, i) => (
          <path
            key={i}
            d={`M ${10 - i * 3} 760 C ${160 + i * 4} ${720 - 13 * i}, ${200 + i * 6} ${301 + i * 6}, 560 ${460 + i * 4} S ${950 + i * 3} ${80 - i * 4}, 1250 ${211 + i * 12}`}
          />
        ))}
      </svg>
      <svg aria-hidden="true" className="sparks" viewBox="0 0 94 96" fill="currentColor">
        <path d="M36 13Q39 47 70 50Q39 53 36 88Q33 53 2 50Q33 47 36 13ZM74 0Q75 18 92 20Q75 22 74 40Q72 22 56 20Q72 18 74 0Z" />
      </svg>
      <img
        src={`${import.meta.env.BASE_URL}aditya.webp`}
        fetchPriority="high"
        width={692}
        height={1058}
        alt="Aditya Bintoro"
      />
      <span className="signature" aria-hidden="true">
        Aditya Bintoro
      </span>
    </div>
  );
}

function Hero() {
  const { text } = useContent();
  return (
    <section id="home" className="overflow-hidden">
      <div className="shell hero relative flex items-center">
        <div className="intro relative z-10" data-reveal="intro">
          <p className="flex items-center gap-4 text-[13px] font-semibold tracking-[.21em] uppercase md:text-sm">
            <span className="h-[2px] w-11 bg-ink" /> {text.greeting}
          </p>
          <h1>
            Aditya
            <br />
            Bintoro<span>.</span>
          </h1>
          <p className="flex items-center gap-3 text-[clamp(1.3rem,2vw,1.85rem)] font-medium tracking-[-.045em]">
            <CodeXml className="size-[1.14em]" strokeWidth={2.2} />
            Full Stack Developer
          </p>
          <p className="mt-4 max-w-[27em] text-[clamp(1rem,1.2vw,1.12rem)] leading-[1.7] tracking-[-.015em] text-neutral-600">
            {text.intro}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3 min-[23rem]:gap-5 md:gap-4 lg:mt-9 lg:gap-7">
            <a className="pill whitespace-nowrap" href="#project">
              {text.viewProjects} <ArrowDownRight size={20} />
            </a>
            <span className="hidden h-7 w-px bg-black/20 sm:max-md:block lg:block" />
            <div className="flex items-center gap-3 min-[23rem]:gap-4 lg:gap-6">
              {social.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={label === "Email" ? undefined : "_blank"}
                  rel="noreferrer"
                  aria-label={label}
                  className="py-2 transition-transform hover:-translate-y-1"
                >
                  <Icon className="size-[22px] sm:size-6" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <Portrait />
      </div>
      <div className="overflow-hidden bg-ink text-white" aria-hidden="true">
        <div className="marquee flex w-max">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex h-[var(--strip)] items-center">
              {technologies.map(([name, Icon]) => (
                <span
                  key={name}
                  className="flex items-center gap-3 pl-[clamp(2.75rem,6vw,7rem)] text-[clamp(1.1rem,1.65vw,1.65rem)] font-semibold tracking-[-.045em] text-neutral-100"
                >
                  <Icon className={name === "PHP" ? "size-[2em]" : "size-[1.4em]"} />
                  {name}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  const { text } = useContent();
  return (
    <section
      id="about"
      className="shell section-space grid items-start gap-8 md:grid-cols-[.85fr_1.2fr]"
    >
      <h2 data-reveal="title">
        <span>{text.nav.about}.</span>
      </h2>
      <div>
        <p
          data-reveal="copy"
          className="text-xl leading-snug font-medium tracking-tight lg:text-[1.75rem]"
        >
          <span>{text.headline}</span>
        </p>
        <p data-reveal="copy" className="mt-6 leading-relaxed text-neutral-600 lg:text-lg">
          <span>{text.bio}</span>
        </p>
        <div data-reveal="row" className="mt-7 flex text-sm font-medium">
          <span className="flex items-center gap-2">
            <MapPin size={18} className="shrink-0" /> {text.location}
          </span>
        </div>
      </div>
    </section>
  );
}

function Education() {
  const { text } = useContent();
  return (
    <section
      id="pendidikan"
      className="shell grid items-start gap-8 border-t border-black/15 py-16 md:grid-cols-[.85fr_1.2fr] lg:py-24"
    >
      <h2 data-reveal="title">
        <span>{text.nav.pendidikan}.</span>
      </h2>
      <div data-reveal="row" className="flex items-start gap-4 sm:gap-6">
        <div className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-white sm:size-16">
          <GraduationCap aria-hidden="true" className="size-6 sm:size-8" strokeWidth={1.6} />
        </div>
        <div>
          <p className="text-sm font-medium text-neutral-600">2026 — {text.present}</p>
          <h3 className="mt-1.5 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            {text.university}
          </h3>
          <p className="mt-1 text-lg tracking-tight text-neutral-600">{text.major}</p>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const { text } = useContent();
  return (
    <section id="keahlian" className="shell section-space">
      <h2 data-reveal="title">
        <span>{text.nav.keahlian}.</span>
      </h2>
      <div className="mt-10 divide-y divide-black/15 border-y border-black/15 md:mt-14">
        {Object.entries(text.skills).map(([category, title]) => (
          <div
            key={category}
            className="grid items-start gap-5 py-7 md:py-10 lg:grid-cols-[1fr_2fr] lg:gap-8"
          >
            <h3
              data-reveal="title"
              className="font-display text-2xl font-semibold tracking-tight lg:pt-2 xl:text-3xl"
            >
              <span>{title}</span>
            </h3>
            <ul className="grid grid-cols-2 gap-x-2 gap-y-3 sm:grid-cols-3 md:gap-y-5">
              {skillGroups[category].map(([name, Icon, color]) => (
                <li
                  key={name}
                  data-reveal="skill"
                  className="flex items-center gap-2 py-2 text-sm font-medium tracking-tight min-[23rem]:gap-3 min-[23rem]:text-base md:gap-4 md:text-lg xl:text-xl"
                >
                  <Icon
                    className="size-6 shrink-0 min-[23rem]:size-7 md:size-8 xl:size-9"
                    style={{ "--brand-color": color } as React.CSSProperties}
                  />
                  <span>{name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const { text } = useContent();
  const [copied, setCopied] = useState(false);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt(text.copyPrompt, email);
    }
  }
  return (
    <footer className="bg-ink text-white" id="kontak">
      <div className="shell">
        <div className="section-space">
          <p data-reveal="copy" className="mb-7 text-sm font-semibold tracking-[.2em] uppercase">
            <span>{text.nav.kontak}</span>
          </p>
          <h2 data-reveal="title">
            <span>{text.collaborate}</span>
          </h2>
          <div data-reveal="row" className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${email}`}
              className="border-b text-[clamp(1rem,2.4vw,2.1rem)] tracking-tight"
            >
              {email}
            </a>
            <button
              className="flex items-center gap-2 rounded-full border border-white/40 p-3 hover:border-white"
              aria-label={text.copyEmail}
              onClick={copyEmail}
            >
              {copied ? (
                <>
                  <Check size={18} />
                  <span role="status" className="text-xs">
                    {text.copied}
                  </span>
                </>
              ) : (
                <Copy size={18} />
              )}
            </button>
          </div>
        </div>
        <div
          data-reveal="row"
          className="flex flex-wrap items-center justify-between gap-5 border-t border-white/20 py-8 text-sm"
        >
          <p className="text-neutral-300">© {new Date().getFullYear()} Aditya Bintoro</p>
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            {social
              .filter(({ label }) => label !== "Email")
              .map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 hover:underline"
                >
                  {label}
                  <ArrowUpRight size={16} />
                </a>
              ))}
            <a
              href="#home"
              aria-label={text.backToTop}
              className="rounded-full border border-white/50 p-3 transition-colors hover:bg-white hover:text-ink"
            >
              <ArrowUp size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [language, setLanguage] = useState<Language>("id");
  useScrollReveal();

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={language}>
      <Header onToggle={() => setLanguage((current) => (current === "id" ? "en" : "id"))} />
      <main>
        <Hero />
        <About />
        <Education />
        <Projects />
        <Skills />
      </main>
      <Contact />
    </LanguageContext.Provider>
  );
}
