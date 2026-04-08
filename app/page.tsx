"use client";
import Image from "next/image";
import { useState, useEffect } from "react";

// ── types ─────────────────────────────────────────────────────────────────────

type Theme = "dark" | "light";

// ── data ──────────────────────────────────────────────────────────────────────

const skills = [
  { name: "Java",              accent: "orange" },
  { name: "HTML",              accent: "red"    },
  { name: "CSS",               accent: "blue"   },
  { name: "JavaScript",        accent: "yellow" },
  { name: "Git",               accent: "purple" },
  { name: "Trabajo en equipo", accent: "green"  },
];

const skillColors: Record<string, { dark: string; light: string }> = {
  orange: {
    dark:  "border-orange-500/30 bg-orange-500/10 text-orange-300 hover:shadow-orange-500/20",
    light: "border-orange-400/40 bg-orange-50     text-orange-700 hover:shadow-orange-400/20",
  },
  red: {
    dark:  "border-red-500/30    bg-red-500/10    text-red-300    hover:shadow-red-500/20",
    light: "border-red-400/40    bg-red-50        text-red-700    hover:shadow-red-400/20",
  },
  blue: {
    dark:  "border-blue-500/30   bg-blue-500/10   text-blue-300   hover:shadow-blue-500/20",
    light: "border-blue-400/40   bg-blue-50       text-blue-700   hover:shadow-blue-400/20",
  },
  yellow: {
    dark:  "border-yellow-500/30 bg-yellow-500/10 text-yellow-300 hover:shadow-yellow-500/20",
    light: "border-yellow-400/40 bg-yellow-50     text-yellow-700 hover:shadow-yellow-400/20",
  },
  purple: {
    dark:  "border-purple-500/30 bg-purple-500/10 text-purple-300 hover:shadow-purple-500/20",
    light: "border-purple-400/40 bg-purple-50     text-purple-700 hover:shadow-purple-400/20",
  },
  green: {
    dark:  "border-green-500/30  bg-green-500/10  text-green-300  hover:shadow-green-500/20",
    light: "border-green-400/40  bg-green-50      text-green-700  hover:shadow-green-400/20",
  },
};

const projects = [
  {
    title:  "Página Web Personal",
    tech:   "HTML · CSS",
    desc:   "Sitio web estático con diseño responsivo, construido desde cero con HTML y CSS.",
    accent: "from-blue-500 to-cyan-500",
    glow:   "hover:shadow-blue-500/20",
  },
  {
    title:  "Ejercicios de Java",
    tech:   "Java",
    desc:   "Prácticas de programación básica: condicionales, ciclos y estructuras de control.",
    accent: "from-orange-500 to-amber-500",
    glow:   "hover:shadow-orange-500/20",
  },
  {
    title:  "Proyectos universitarios",
    tech:   "Java · HTML · CSS",
    desc:   "Trabajos y talleres desarrollados durante la carrera de Ingeniería de Sistemas.",
    accent: "from-violet-500 to-purple-500",
    glow:   "hover:shadow-violet-500/20",
  },
];

// ── main ──────────────────────────────────────────────────────────────────────

export default function Portfolio() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const saved = localStorage.getItem("theme") as Theme | null;
    if (saved) setTheme(saved);
    else if (window.matchMedia("(prefers-color-scheme: light)").matches) setTheme("light");
  }, []);

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("theme", next);
  };

  const dark = theme === "dark";

  const bg      = dark ? "bg-[#0f0f13]"        : "bg-[#f5f5f7]";
  const text     = dark ? "text-white"           : "text-gray-900";
  const muted    = dark ? "text-white/40"        : "text-gray-400";
  const cardBg   = dark ? "bg-white/5"           : "bg-white";
  const cardBorder = dark ? "border-white/10"    : "border-gray-200";
  const navBg    = dark ? "bg-[#0f0f13]/80"      : "bg-[#f5f5f7]/80";
  const navBorder = dark ? "border-white/5"      : "border-gray-200";
  const subText  = dark ? "text-white/60"        : "text-gray-600";

  return (
    <div className={`min-h-screen ${bg} ${text} transition-colors duration-300`}>

      {/* NAV */}
      <nav className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 ${navBg} backdrop-blur-md border-b ${navBorder} transition-colors duration-300`}>
        <span className={`font-bold tracking-tight ${text}`}>
          Juan Camilo Liberato<span className="text-blue-400">.</span>
        </span>
        <div className="flex items-center gap-6">
          {["Sobre mí", "Habilidades", "Proyectos", "Contacto"].map((label, i) => (
            <a
              key={label}
              href={["#about", "#skills", "#projects", "#contact"][i]}
              className={`text-sm ${muted} hover:${text} transition-colors duration-200 hidden sm:block`}
            >
              {label}
            </a>
          ))}
          <button
            onClick={toggleTheme}
            aria-label={dark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
            className={`w-9 h-9 rounded-full border ${cardBorder} ${cardBg} flex items-center justify-center transition-all duration-200 hover:scale-110 cursor-pointer`}
          >
            {dark ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-yellow-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 3a1 1 0 0 1 1 1v1a1 1 0 1 1-2 0V4a1 1 0 0 1 1-1zm0 15a1 1 0 0 1 1 1v1a1 1 0 1 1-2 0v-1a1 1 0 0 1 1-1zm9-7a1 1 0 0 1-1 1h-1a1 1 0 1 1 0-2h1a1 1 0 0 1 1 1zM4 12a1 1 0 0 1-1 1H2a1 1 0 1 1 0-2h1a1 1 0 0 1 1 1zm14.95-6.95a1 1 0 0 1 0 1.414l-.707.707a1 1 0 1 1-1.414-1.414l.707-.707a1 1 0 0 1 1.414 0zM6.757 17.243a1 1 0 0 1 0 1.414l-.707.707a1 1 0 1 1-1.414-1.414l.707-.707a1 1 0 0 1 1.414 0zm12.02 1.414a1 1 0 0 1-1.414 0l-.707-.707a1 1 0 0 1 1.414-1.414l.707.707a1 1 0 0 1 0 1.414zM6.757 6.757a1 1 0 0 1-1.414 0l-.707-.707A1 1 0 0 1 6.05 4.636l.707.707a1 1 0 0 1 0 1.414zM12 7a5 5 0 1 0 0 10A5 5 0 0 0 12 7z"/>
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-gray-700" fill="currentColor" viewBox="0 0 24 24">
                <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"/>
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section id="about" className="relative min-h-[80vh] flex items-center justify-center px-6 pt-20 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center text-center max-w-3xl animate-fade-up">
          <div className="animate-float mb-8">
            <div className="relative inline-block">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 blur-xl opacity-40" />
              <Image
                src="/foto.jpg"
                alt="Juan Camilo Liberato Sierra"
                width={140}
                height={140}
                className="relative rounded-full object-cover border-2 border-white/10 shadow-2xl"
                priority
              />
            </div>
          </div>

          <p className="text-blue-400 text-xs font-bold uppercase tracking-widest mb-3">
            Portafolio
          </p>
          <h1 className="text-5xl md:text-7xl font-black leading-none mb-4">
            Juan Camilo<br />
            <span className="gradient-text">Liberato Sierra</span>
          </h1>
          <p className={`${subText} text-lg md:text-xl mb-8 max-w-xl leading-relaxed`}>
            Estudiante con interés en desarrollo web y soluciones tecnológicas.<br />
            Responsable, proactivo y con gran disposición para aprender.
          </p>

          <div className="flex flex-wrap gap-3 justify-center">
            <a
              href="#projects"
              className="px-6 py-3 rounded-full bg-blue-500 hover:bg-blue-400 text-white font-semibold transition-all duration-200 shadow-lg shadow-blue-500/25 hover:-translate-y-1"
            >
              Ver proyectos
            </a>
            <a
              href="#contact"
              className={`px-6 py-3 rounded-full border ${cardBorder} ${subText} hover:${text} font-semibold transition-all duration-200 hover:-translate-y-1`}
            >
              Contactarme
            </a>
          </div>
        </div>


      </section>

      {/* SKILLS */}
      <section id="skills" className="py-14 px-6 max-w-5xl mx-auto">
        <SectionHeader eyebrow="Lo que manejo" title="Habilidades" muted={muted} text={text} />
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-8">
          {skills.map((s) => {
            const c = skillColors[s.accent][theme];
            return (
              <div
                key={s.name}
                className={`skill-lift border rounded-2xl px-5 py-4 font-semibold text-sm hover:shadow-xl ${c}`}
              >
                {s.name}
              </div>
            );
          })}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-14 px-6 max-w-5xl mx-auto">
        <SectionHeader eyebrow="Lo que he construido" title="Proyectos" muted={muted} text={text} />
        <div className="grid md:grid-cols-3 gap-5 mt-8">
          {projects.map((p) => (
            <div
              key={p.title}
              className={`card-lift ${cardBg} border ${cardBorder} rounded-3xl p-6 flex flex-col gap-4 hover:shadow-2xl ${p.glow}`}
            >
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${p.accent} shadow-lg`} />
              <div>
                <span className={`text-xs font-bold uppercase tracking-widest bg-gradient-to-r ${p.accent} bg-clip-text text-transparent`}>
                  {p.tech}
                </span>
                <h3 className={`text-lg font-bold ${text} mt-1`}>{p.title}</h3>
                <p className={`${muted} text-sm mt-2 leading-relaxed`}>{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT EXTRA */}
      <section className="py-14 px-6 max-w-5xl mx-auto">
        <SectionHeader eyebrow="Un poco más" title="Sobre mí" muted={muted} text={text} />
        <div className="grid md:grid-cols-2 gap-5 mt-8">

          <InfoCard title="Educación" cardBg={cardBg} cardBorder={cardBorder} text={text}>
            <div className="space-y-4">
              <div>
                <p className={`font-semibold ${text}`}>Ingeniería de Sistemas</p>
                <p className={`${muted} text-sm`}>En curso · 7° semestre · Ibagué</p>
              </div>
              <div className={`border-t ${cardBorder} pt-4`}>
                <p className={`font-semibold ${text}`}>I.E. San Rafael</p>
                <p className={`${muted} text-sm`}>Bachiller académico · Graduado</p>
              </div>
            </div>
          </InfoCard>

          <InfoCard title="Datos personales" cardBg={cardBg} cardBorder={cardBorder} text={text}>
            <div className="grid grid-cols-2 gap-3 text-sm">
              {[
                ["Nacimiento", "01/02/2005"],
                ["Lugar",      "Ibagué, Tolima"],
                ["Documento",  "1.106.632.668"],
                ["Expedición", "Venadillo, 2023"],
              ].map(([k, v]) => (
                <div key={k}>
                  <p className={`${muted} text-xs uppercase tracking-wide`}>{k}</p>
                  <p className={`${subText} font-medium mt-0.5`}>{v}</p>
                </div>
              ))}
            </div>
          </InfoCard>

          <InfoCard title="Referencias" cardBg={cardBg} cardBorder={cardBorder} text={text}>
            <div className="space-y-4">
              {[
                { name: "Gabriela Sierra Londoño", phone: "322 223 8856" },
                { name: "Sergio Sanchez Liberato",  phone: "320 824 1251" },
              ].map((r) => (
                <div key={r.name} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center font-bold text-sm text-white shrink-0">
                    {r.name.charAt(0)}
                  </div>
                  <div>
                    <p className={`${text} font-medium text-sm`}>{r.name}</p>
                    <a
                      href={`tel:+57${r.phone.replace(/\s/g, "")}`}
                      className={`${muted} text-xs hover:text-blue-400 transition-colors`}
                    >
                      {r.phone}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </InfoCard>

          <InfoCard title="Ubicación" cardBg={cardBg} cardBorder={cardBorder} text={text}>
            <p className={`${subText} text-sm leading-relaxed`}>
              Ibagué, Tolima — Colombia
            </p>
            <p className={`${muted} text-xs mt-3`}>Disponible para trabajo remoto o presencial en la región.</p>
          </InfoCard>

        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-14 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <SectionHeader eyebrow="Hablemos" title="Contacto" muted={muted} text={text} centered />
          <p className={`${muted} mt-4 mb-10`}>
            ¿Tienes un proyecto o propuesta? No dudes en escribirme.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:juanliberato@gmail.com"
              className={`card-lift flex items-center justify-center gap-2 px-6 py-4 rounded-2xl ${cardBg} border ${cardBorder} hover:border-blue-500/50 ${subText} hover:text-blue-400 transition-all duration-200 hover:shadow-xl hover:shadow-blue-500/10`}
            >
              juanliberato@gmail.com
            </a>
            <a
              href="tel:+573150630073"
              className={`card-lift flex items-center justify-center gap-2 px-6 py-4 rounded-2xl ${cardBg} border ${cardBorder} hover:border-violet-500/50 ${subText} hover:text-violet-400 transition-all duration-200 hover:shadow-xl hover:shadow-violet-500/10`}
            >
              315 063 0073
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={`border-t ${navBorder} py-8 text-center ${muted} text-sm`}>
        © 2025 Juan Camilo Liberato Sierra · Ibagué, Colombia
      </footer>

    </div>
  );
}

// ── helpers ───────────────────────────────────────────────────────────────────

function SectionHeader({
  eyebrow, title, muted, text, centered = false,
}: {
  eyebrow: string; title: string; muted: string; text: string; centered?: boolean;
}) {
  return (
    <div className={centered ? "text-center" : ""}>
      <p className="text-blue-400 text-xs font-bold uppercase tracking-widest mb-2">{eyebrow}</p>
      <h2 className={`text-4xl md:text-5xl font-black ${text}`}>{title}</h2>
    </div>
  );
}

function InfoCard({
  title, cardBg, cardBorder, text, children,
}: {
  title: string; cardBg: string; cardBorder: string; text: string; children: React.ReactNode;
}) {
  return (
    <div className={`card-lift ${cardBg} border ${cardBorder} rounded-3xl p-6 hover:shadow-2xl transition-shadow duration-300`}>
      <h3 className={`font-bold ${text} mb-5`}>{title}</h3>
      {children}
    </div>
  );
}
