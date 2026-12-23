import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Code2,
  Database,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  GitBranch,
  Github,
  Globe,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  Mic,
  Palette,
  Presentation,
  Server,
  Terminal,
  Trophy,
  Users,
  Wrench,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATES,
  EDUCATION,
  EXTRACURRICULARS,
  HERO_STATS,
  PLATFORM_SKILLS,
  PROFILE,
  PROGRAMMING_SKILLS,
  PROJECTS,
  RESEARCH_PAPER,
  VENTURE_EXPERIENCE,
} from './data/portfolio';
import type { CertificateItem, ProjectItem } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { ProfilePhoto } from './components/ProfilePhoto';
import { Modal } from './components/Modal';
import { WanderlustPreview } from './components/WanderlustPreview';
import { SimonSaysGame } from './components/SimonSaysGame';
import { ContactSection } from './components/ContactSection';
import { DocumentImage } from './components/DocumentImage';

type ProjectFilter = 'all' | 'fullstack' | 'interactive' | 'venture';

const SKILL_ICON_MAP: Record<string, typeof Code2> = {
  Python: Terminal,
  HTML: Globe,
  CSS: Palette,
  JavaScript: Code2,
  'Node.js': Server,
  'Express.js': Server,
  'React.js': Layers,
  Angular: Layers,
  MongoDB: Database,
  SQL: Database,
  'MS Excel': FileSpreadsheet,
  'MS Word': FileText,
  PowerPoint: Presentation,
  'Google Sheets': FileSpreadsheet,
  Canva: Palette,
  Git: GitBranch,
  GitHub: Github,
};

const FILTER_OPTIONS: { value: ProjectFilter; label: string }[] = [
  { value: 'all', label: 'All Work' },
  { value: 'fullstack', label: 'Full-Stack' },
  { value: 'interactive', label: 'Interactive' },
  { value: 'venture', label: 'Business Venture' },
];

export default function App() {
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<CertificateItem | null>(null);
  const [researchOpen, setResearchOpen] = useState(false);

  const visibleProjects =
    projectFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === projectFilter);

  const showVentureCard = projectFilter === 'all' || projectFilter === 'venture';

  const requestResearchHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Research Paper Request: ${RESEARCH_PAPER.title}`
  )}&body=${encodeURIComponent(
    `Hello Shivalika,\n\nI came across your portfolio and would love to read the full PDF of your JETIR paper "${RESEARCH_PAPER.title}".\n\nThank you.`
  )}`;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F1E3D]">
      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section
          id="home"
          className="relative bg-white overflow-x-clip"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 w-[440px] h-[440px] bg-[radial-gradient(circle_at_top_right,rgba(91,79,207,0.09),transparent_70%)]"
          />
          <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Content */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-3">
                  <p className="text-[13px] font-medium text-[#5B4FCF]">
                    Lovely Professional University · MBA Candidate
                  </p>
                  <h1 className="font-display font-bold text-[#0F1E3D] tracking-[-0.03em] leading-[1.08] text-[clamp(2.35rem,4.4vw,3.65rem)] headline-balance">
                    {PROFILE.headline}
                  </h1>
                  <p className="text-[15px] sm:text-base font-medium text-[#3E4C66]">
                    {PROFILE.tagline}
                  </p>
                </div>

                <p className="text-[15px] sm:text-base leading-[1.7] text-[#3E4C66] max-w-[60ch]">
                  {PROFILE.heroIntro}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#0F1E3D] hover:bg-[#5B4FCF] rounded-lg transition-colors whitespace-nowrap"
                  >
                    Explore My Work
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#0F1E3D] bg-[#F2F0FA] hover:bg-[#E4E0F5] rounded-lg transition-colors whitespace-nowrap"
                  >
                    Contact Me
                  </a>
                  <div className="flex items-center gap-1 ml-1">
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Shivalika Saini on LinkedIn"
                      className="p-2.5 rounded-lg text-[#3E4C66] hover:text-[#5B4FCF] hover:bg-[#F2F0FA] transition-colors"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Shivalika Saini on GitHub"
                      className="p-2.5 rounded-lg text-[#3E4C66] hover:text-[#0F1E3D] hover:bg-[#F2F0FA] transition-colors"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Portrait Column */}
              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <div className="relative bg-[#F8F7FC] border border-[#E6E8F0] rounded-3xl p-8 sm:p-10 w-full max-w-[380px] flex flex-col items-center text-center">
                  <div className="p-2 rounded-full bg-white border border-[#E4E0F5] shadow-sm">
                    <ProfilePhoto
                      className="w-48 h-48 sm:w-56 sm:h-56"
                      alt="Shivalika Saini professional portrait"
                    />
                  </div>
                  <div className="mt-6 space-y-1">
                    <p className="font-display font-semibold text-base text-[#0F1E3D]">
                      {PROFILE.name}
                    </p>
                    <p className="text-xs text-[#5E6B85]">{PROFILE.location}</p>
                    <p className="text-xs text-[#5B4FCF] font-medium pt-1">
                      Data Science · AI · Full-Stack Web
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-width 4-column summary strip below hero split */}
            <div className="mt-14 pt-8 border-t border-[#E6E8F0] grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
              {HERO_STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display font-semibold text-2xl sm:text-3xl text-[#0F1E3D] tracking-tight tabular-nums">
                    {stat.value}
                  </p>
                  <p className="text-xs sm:text-[13px] text-[#5E6B85] mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT ME */}
        <section
          id="about"
          className="bg-[#F7F7FB] py-20 sm:py-24 border-t border-[#E6E8F0]"
        >
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-4 flex flex-col items-start gap-6">
                <div>
                  <p className="text-xs font-medium text-[#5B4FCF] mb-2">About Me</p>
                  <h2 className="text-3xl font-semibold tracking-tight text-[#0F1E3D] headline-balance">
                    Bridging analytics, technology, and business decisions
                  </h2>
                </div>
                <div className="flex items-center gap-4">
                  <ProfilePhoto
                    className="w-20 h-20"
                    alt="Portrait of Shivalika Saini"
                  />
                  <div>
                    <p className="font-display font-semibold text-sm text-[#0F1E3D]">
                      {PROFILE.name}
                    </p>
                    <p className="text-xs text-[#5E6B85] mt-0.5">
                      MBA – Data Science &amp; AI
                    </p>
                    <p className="text-xs text-[#5E6B85]">
                      Lovely Professional University
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8 space-y-6">
                <div className="space-y-4 text-[15px] sm:text-base leading-[1.72] text-[#3E4C66] max-w-[68ch]">
                  {PROFILE.aboutParagraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                <div className="pt-6 border-t border-[#E2E4EE] grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div>
                    <p className="text-xs font-medium text-[#5E6B85] mb-1">
                      Core Focus
                    </p>
                    <p className="text-sm font-medium text-[#0F1E3D]">
                      Artificial Intelligence, Data Science &amp; Business Analytics
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#5E6B85] mb-1">
                      Technical Base
                    </p>
                    <p className="text-sm font-medium text-[#0F1E3D]">
                      Full-Stack Web Development &amp; Relational / NoSQL Databases
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#5E6B85] mb-1">
                      Research Interest
                    </p>
                    <p className="text-sm font-medium text-[#0F1E3D]">
                      Organizational Values &amp; Operational Excellence
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TECHNICAL SKILLS */}
        <section id="skills" className="bg-white py-20 sm:py-24 border-t border-[#E6E8F0]">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-medium text-[#5B4FCF] mb-2">
                Technical Skills
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F1E3D] headline-balance">
                Engineering foundations and analytical tools
              </h2>
              <p className="text-[15px] text-[#3E4C66] mt-3">
                Core programming languages, web technologies, databases, and productivity
                platforms used across academic projects and analysis work.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
              {/* Programming & Development */}
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-[#E6E8F0]">
                  <Code2 className="w-4 h-4 text-[#5B4FCF]" />
                  <h3 className="text-base font-semibold text-[#0F1E3D]">
                    Programming and Development
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {PROGRAMMING_SKILLS.map((skill) => {
                    const Icon = SKILL_ICON_MAP[skill.name] || Code2;
                    return (
                      <div
                        key={skill.name}
                        className="flex items-center gap-3.5 px-4 py-3.5 rounded-xl bg-[#F8F7FC] border border-[#EAEBF3] hover:border-[#CFC7EE] hover:bg-[#F2F0FA] transition-colors"
                      >
                        <div className="w-9 h-9 rounded-lg bg-white border border-[#E6E8F0] flex items-center justify-center text-[#0F1E3D] shrink-0">
                          <Icon className="w-4 h-4 text-[#5B4FCF]" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#0F1E3D] truncate">
                            {skill.name}
                          </p>
                          <p className="text-xs text-[#5E6B85] truncate">
                            {skill.context}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Tools & Platforms */}
              <div className="lg:col-span-5">
                <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-[#E6E8F0]">
                  <Wrench className="w-4 h-4 text-[#5B4FCF]" />
                  <h3 className="text-base font-semibold text-[#0F1E3D]">
                    Tools and Platforms
                  </h3>
                </div>
                <div className="grid grid-cols-1 gap-3">
                  {PLATFORM_SKILLS.map((skill) => {
                    const Icon = SKILL_ICON_MAP[skill.name] || Wrench;
                    return (
                      <div
                        key={skill.name}
                        className="flex items-center gap-3.5 px-4 py-3.5 rounded-xl bg-[#F8F7FC] border border-[#EAEBF3] hover:border-[#CFC7EE] hover:bg-[#F2F0FA] transition-colors"
                      >
                        <div className="w-9 h-9 rounded-lg bg-white border border-[#E6E8F0] flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4 text-[#5B4FCF]" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#0F1E3D] truncate">
                            {skill.name}
                          </p>
                          <p className="text-xs text-[#5E6B85] truncate">
                            {skill.context}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS PORTFOLIO */}
        <section
          id="projects"
          className="bg-[#F4F3FA] py-20 sm:py-24 border-t border-[#E6E8F0]"
        >
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#5B4FCF] mb-2">
                  Selected Work
                </p>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F1E3D] headline-balance">
                  Projects and business leadership
                </h2>
                <p className="text-[15px] text-[#3E4C66] mt-3">
                  Practical software builds alongside real operational leadership from an
                  entrepreneurial campus apparel venture.
                </p>
              </div>

              {/* Interactive filter control */}
              <div
                role="tablist"
                aria-label="Filter projects by category"
                className="inline-flex items-center gap-1 p-1 bg-white border border-[#E4E0F5] rounded-lg self-start overflow-x-auto max-w-full"
              >
                {FILTER_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    role="tab"
                    aria-selected={projectFilter === option.value}
                    onClick={() => setProjectFilter(option.value)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      projectFilter === option.value
                        ? 'bg-[#0F1E3D] text-white'
                        : 'text-[#5E6B85] hover:text-[#0F1E3D]'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-8">
              {visibleProjects.map((project) => (
                <article
                  key={project.id}
                  className="bg-white border border-[#E6E8F0] rounded-2xl p-6 sm:p-8"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Details column */}
                    <div className="lg:col-span-5 flex flex-col gap-5">
                      <div>
                        <p className="text-xs font-medium text-[#5E6B85] mb-2 tabular-nums">
                          {project.index}. {project.categoryLabel} · {project.duration}
                        </p>
                        <h3 className="text-2xl font-semibold text-[#0F1E3D] tracking-tight headline-balance">
                          {project.title}
                        </h3>
                      </div>

                      <p className="text-sm sm:text-[15px] leading-relaxed text-[#3E4C66]">
                        {project.description}
                      </p>

                      <div>
                        <p className="text-xs font-semibold text-[#0F1E3D] mb-2">
                          Key Features
                        </p>
                        <ul className="space-y-1.5 text-sm text-[#3E4C66]">
                          {project.features.map((feature) => (
                            <li key={feature} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="w-1.5 h-1.5 rounded-full bg-[#5B4FCF] mt-2 shrink-0"
                              />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <p className="text-xs text-[#5E6B85] leading-relaxed pt-2 border-t border-[#ECEEF4]">
                        <span className="font-semibold text-[#0F1E3D]">Tech: </span>
                        {project.technologies.join(' · ')}
                      </p>

                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#0F1E3D] hover:bg-[#5B4FCF] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                        >
                          View Project Details
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#0F1E3D] bg-[#F2F0FA] hover:bg-[#E4E0F5] rounded-lg transition-colors whitespace-nowrap"
                          >
                            <Github className="w-3.5 h-3.5" />
                            GitHub Profile
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Interactive Preview / Screenshot Gallery column */}
                    <div className="lg:col-span-7">
                      {project.id === 'wanderlust' ? (
                        <WanderlustPreview
                          onOpenFullscreen={() => setSelectedProject(project)}
                        />
                      ) : (
                        <SimonSaysGame />
                      )}
                    </div>
                  </div>
                </article>
              ))}

              {/* Project 3 / Business Experience: Aura Unlimited */}
              {showVentureCard && (
                <article
                  id="experience"
                  className="bg-[#0F1E3D] text-white rounded-2xl p-6 sm:p-10 scroll-mt-24"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-6 space-y-4">
                      <div className="flex items-center gap-2 text-xs font-medium text-[#CFC7EE]">
                        <Briefcase className="w-3.5 h-3.5" />
                        <span>
                          03. Business Experience · {VENTURE_EXPERIENCE.duration}
                        </span>
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white headline-balance">
                        {VENTURE_EXPERIENCE.brand}
                      </h3>
                      <p className="text-sm font-medium text-[#E4E0F5]">
                        {VENTURE_EXPERIENCE.role}
                      </p>
                      <p className="text-sm sm:text-[15px] leading-relaxed text-white/80 max-w-[56ch]">
                        {VENTURE_EXPERIENCE.summary}
                      </p>
                      <ul className="space-y-2 text-sm text-white/80 pt-2">
                        {VENTURE_EXPERIENCE.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="w-1.5 h-1.5 rounded-full bg-[#CFC7EE] mt-2 shrink-0"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
                      {VENTURE_EXPERIENCE.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="bg-[#1A2D54] border border-white/10 rounded-xl px-6 py-5 flex flex-col sm:flex-col lg:flex-row lg:items-center lg:justify-between gap-1"
                        >
                          <div>
                            <p className="text-xs font-medium text-[#CFC7EE]">
                              {metric.label}
                            </p>
                            <p className="text-[11px] text-white/65 mt-0.5">
                              {metric.note}
                            </p>
                          </div>
                          <p className="font-display font-bold text-3xl text-white tracking-tight tabular-nums">
                            {metric.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              )}
            </div>
          </div>
        </section>

        {/* Anchor target when filter hides venture card */}
        {!showVentureCard && (
          <div id="experience" className="scroll-mt-24" aria-hidden="true" />
        )}

        {/* CERTIFICATIONS */}
        <section
          id="certifications"
          className="bg-white py-20 sm:py-24 border-t border-[#E6E8F0]"
        >
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-medium text-[#5B4FCF] mb-2">
                Certifications
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F1E3D] headline-balance">
                Verified credentials and continuous learning
              </h2>
              <p className="text-[15px] text-[#3E4C66] mt-3">
                Structured programs spanning full-stack engineering, artificial
                intelligence readiness, Python programming, and IT coordination.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {CERTIFICATES.map((cert) => (
                <article
                  key={cert.id}
                  className="group bg-[#F8F7FC] border border-[#E6E8F0] hover:border-[#CFC7EE] rounded-2xl overflow-hidden flex flex-col justify-between transition-colors"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => setSelectedCertificate(cert)}
                      aria-label={`Preview certificate: ${cert.title}`}
                      className="w-full block bg-white border-b border-[#E6E8F0] p-3 aspect-[16/11] overflow-hidden cursor-pointer"
                    >
                      <DocumentImage
                        src={cert.imageUrl}
                        alt={cert.imageAlt}
                        title={cert.title}
                        className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                      />
                    </button>

                    <div className="p-6 space-y-2.5">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs font-mono text-[#5B4FCF] tabular-nums">
                          {cert.index}
                        </span>
                        <Award className="w-4 h-4 text-[#5E6B85]" />
                      </div>
                      <h3 className="text-lg sm:text-xl font-semibold text-[#0F1E3D] tracking-tight headline-balance">
                        {cert.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-[#5E6B85]">
                        {cert.organization} · {cert.date}
                      </p>
                      <p className="text-sm text-[#3E4C66] leading-relaxed">
                        {cert.credentialNote}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-4 border-t border-[#E6E8F0] flex items-center justify-between gap-3">
                    <span className="text-[11px] font-mono text-[#5E6B85] truncate">
                      {cert.credentialId || 'Verified credential'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedCertificate(cert)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#0F1E3D] bg-white hover:bg-[#0F1E3D] hover:text-white border border-[#DCE0EC] hover:border-[#0F1E3D] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      View Certificate
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* RESEARCH & PUBLICATIONS */}
        <section
          id="research"
          className="bg-[#F7F7FB] py-20 sm:py-24 border-t border-[#E6E8F0]"
        >
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-medium text-[#5B4FCF] mb-2">
                Research and Publications
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F1E3D] headline-balance">
                Academic inquiry and published work
              </h2>
            </div>

            <div className="bg-white border border-[#E6E8F0] rounded-2xl p-6 sm:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                {/* Actual JETIR Certificate of Publication */}
                <div className="lg:col-span-6 space-y-3">
                  <button
                    type="button"
                    onClick={() => setResearchOpen(true)}
                    aria-label="Enlarge JETIR Certificate of Publication"
                    className="group w-full block bg-[#F8F7FC] border border-[#E6E8F0] hover:border-[#CFC7EE] rounded-xl p-3 aspect-[4/3] overflow-hidden transition-colors cursor-pointer"
                  >
                    <DocumentImage
                      src={RESEARCH_PAPER.certificateImageUrl}
                      alt={RESEARCH_PAPER.certificateImageAlt}
                      title="JETIR Certificate of Publication"
                      className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                  </button>
                  <p className="text-xs text-[#5E6B85] font-mono tabular-nums text-center lg:text-left">
                    Paper ID: {RESEARCH_PAPER.paperId} · ISSN: {RESEARCH_PAPER.issn} · Reg. ID: {RESEARCH_PAPER.registrationId}
                  </p>
                </div>

                {/* Research Details */}
                <div className="lg:col-span-6 space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#5B4FCF]">
                      <BookOpen className="w-4 h-4" />
                      <span>
                        Published Paper · {RESEARCH_PAPER.volumeIssue} · {RESEARCH_PAPER.publishedDate}
                      </span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-semibold text-[#0F1E3D] tracking-tight headline-balance">
                      {RESEARCH_PAPER.title}
                    </h3>
                    <p className="text-sm font-medium text-[#5E6B85]">
                      {RESEARCH_PAPER.journal}
                    </p>
                    <p className="text-xs text-[#5E6B85] tabular-nums">
                      UGC Approved (Journal No: {RESEARCH_PAPER.journalNo}) · Impact Factor: {RESEARCH_PAPER.impactFactor}
                    </p>
                  </div>

                  <p className="text-[15px] leading-relaxed text-[#3E4C66] max-w-[62ch]">
                    {RESEARCH_PAPER.description}
                  </p>

                  <div className="space-y-2 pt-1">
                    <p className="text-xs font-semibold text-[#0F1E3D]">
                      Research Scope
                    </p>
                    <ul className="space-y-2 text-sm text-[#3E4C66]">
                      {RESEARCH_PAPER.keyThemes.map((theme) => (
                        <li key={theme} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full bg-[#5B4FCF] mt-2 shrink-0"
                          />
                          <span>{theme}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={RESEARCH_PAPER.paperUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0F1E3D] hover:bg-[#5B4FCF] rounded-lg transition-colors whitespace-nowrap"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Read on JETIR
                    </a>
                    <button
                      type="button"
                      onClick={() => setResearchOpen(true)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#0F1E3D] bg-[#F2F0FA] hover:bg-[#E4E0F5] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Award className="w-4 h-4 text-[#5B4FCF]" />
                      View Certificate
                    </button>
                    <a
                      href={requestResearchHref}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#3E4C66] hover:text-[#0F1E3D] hover:bg-[#F8F7FC] rounded-lg transition-colors whitespace-nowrap"
                    >
                      <Mail className="w-4 h-4" />
                      Request PDF
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section
          id="education"
          className="bg-white py-20 sm:py-24 border-t border-[#E6E8F0]"
        >
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-medium text-[#5B4FCF] mb-2">Education</p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F1E3D] headline-balance">
                Academic journey
              </h2>
            </div>

            <div className="max-w-3xl divide-y divide-[#E6E8F0] border-t border-b border-[#E6E8F0]">
              {EDUCATION.map((item) => (
                <div
                  key={item.institution}
                  className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start"
                >
                  <div className="sm:col-span-4 space-y-1">
                    <p className="text-xs font-mono text-[#5B4FCF] tabular-nums">
                      {item.duration}
                    </p>
                    <p className="text-xs text-[#5E6B85]">{item.location}</p>
                  </div>
                  <div className="sm:col-span-8 space-y-1.5">
                    <div className="flex items-start gap-2.5">
                      <GraduationCap className="w-4 h-4 text-[#0F1E3D] mt-1 shrink-0" />
                      <h3 className="text-lg font-semibold text-[#0F1E3D] tracking-tight">
                        {item.institution}
                      </h3>
                    </div>
                    <p className="text-sm sm:text-[15px] text-[#3E4C66] pl-[26px]">
                      {item.degree}
                    </p>
                    {item.score && (
                      <p className="text-xs font-medium text-[#0F1E3D] tabular-nums pl-[26px] pt-0.5">
                        {item.score}
                      </p>
                    )}
                    {item.current && (
                      <p className="text-xs font-medium text-[#5B4FCF] pl-[26px] pt-0.5">
                        Currently Pursuing
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ACHIEVEMENTS & EXTRA-CURRICULAR ACTIVITIES */}
        <section
          id="achievements"
          className="bg-[#F4F3FA] py-20 sm:py-24 border-t border-[#E6E8F0]"
        >
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Achievements */}
              <div>
                <p className="text-xs font-medium text-[#5B4FCF] mb-2">
                  Achievements
                </p>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0F1E3D] mb-8 headline-balance">
                  Recognition and milestones
                </h2>
                <div className="space-y-4">
                  {ACHIEVEMENTS.map((achievement) => (
                    <div
                      key={achievement.title}
                      className="bg-white border border-[#E6E8F0] rounded-2xl p-6 space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs font-medium text-[#5E6B85]">
                          {achievement.category}
                        </span>
                        <Trophy className="w-4 h-4 text-[#5B4FCF]" />
                      </div>
                      <h3 className="text-base sm:text-lg font-semibold text-[#0F1E3D]">
                        {achievement.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#3E4C66]">
                        {achievement.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Extra-Curricular Activities */}
              <div>
                <p className="text-xs font-medium text-[#5B4FCF] mb-2">
                  Extra-Curricular Activities
                </p>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0F1E3D] mb-8 headline-balance">
                  Communication and campus leadership
                </h2>
                <div className="space-y-4">
                  {EXTRACURRICULARS.map((activity, idx) => {
                    const ActivityIcon = idx === 0 ? Mic : Users;
                    return (
                      <div
                        key={activity.title}
                        className="bg-white border border-[#E6E8F0] rounded-2xl p-6 space-y-2.5"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-xs font-medium text-[#5E6B85]">
                            {activity.period}
                          </span>
                          <ActivityIcon className="w-4 h-4 text-[#5B4FCF]" />
                        </div>
                        <h3 className="text-base sm:text-lg font-semibold text-[#0F1E3D]">
                          {activity.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#3E4C66]">
                          {activity.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <ContactSection />
      </main>

      {/* FOOTER */}
      <footer className="bg-[#0F1E3D] text-white">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left space-y-1">
            <p className="text-sm font-medium text-white">
              Designed and developed by {PROFILE.name}
            </p>
            <p className="text-xs text-white/65">
              © 2026 {PROFILE.name}. All Rights Reserved.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Shivalika Saini"
              className="p-2.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </footer>

      {/* Project Detail Modal */}
      <Modal
        open={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title || ''}
        subtitle={
          selectedProject
            ? `${selectedProject.categoryLabel} · ${selectedProject.duration}`
            : undefined
        }
        maxWidthClass="max-w-3xl"
      >
        {selectedProject && (
          <div className="space-y-6">
            {selectedProject.id === 'wanderlust' ? (
              <WanderlustPreview />
            ) : (
              <SimonSaysGame />
            )}

            <div className="space-y-2">
              <h4 className="text-sm font-semibold text-[#0F1E3D]">Overview</h4>
              <p className="text-sm leading-relaxed text-[#3E4C66]">
                {selectedProject.description}
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-semibold text-[#0F1E3D]">
                Key Features Implemented
              </h4>
              <ul className="space-y-1.5 text-sm text-[#3E4C66]">
                {selectedProject.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-[#5B4FCF] mt-2 shrink-0"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#E6E8F0] flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-[#5E6B85]">
                <span className="font-semibold text-[#0F1E3D]">Stack: </span>
                {selectedProject.technologies.join(' · ')}
              </p>
              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#0F1E3D] hover:bg-[#5B4FCF] rounded-lg transition-colors whitespace-nowrap"
                >
                  <Github className="w-3.5 h-3.5" />
                  Visit GitHub Profile
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>
        )}
      </Modal>

      {/* Certificate Detail Modal */}
      <Modal
        open={Boolean(selectedCertificate)}
        onClose={() => setSelectedCertificate(null)}
        title={selectedCertificate?.title || ''}
        subtitle={
          selectedCertificate
            ? `${selectedCertificate.organization} · ${selectedCertificate.date}`
            : undefined
        }
        maxWidthClass="max-w-3xl"
      >
        {selectedCertificate && (
          <div className="space-y-6">
            <div className="bg-[#F8F7FC] border border-[#E6E8F0] rounded-xl p-3 flex items-center justify-center max-h-[60vh] overflow-hidden">
              <DocumentImage
                src={selectedCertificate.imageUrl}
                alt={selectedCertificate.imageAlt}
                title={selectedCertificate.title}
                className="w-full max-h-[56vh] object-contain rounded-lg"
              />
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-semibold text-[#0F1E3D]">
                Credential Details
              </h4>
              <p className="text-sm text-[#3E4C66]">
                {selectedCertificate.credentialNote}
              </p>
              <ul className="space-y-1.5 text-sm text-[#3E4C66] pt-2">
                {selectedCertificate.focusAreas.map((area) => (
                  <li key={area} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-[#5B4FCF] mt-2 shrink-0"
                    />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#E6E8F0] flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs font-mono text-[#5E6B85] break-all">
                {selectedCertificate.credentialId || selectedCertificate.date}
              </p>
              <a
                href={selectedCertificate.imageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#0F1E3D] hover:bg-[#5B4FCF] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Open Full Image
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}
      </Modal>

      {/* Research Summary & Certificate Modal */}
      <Modal
        open={researchOpen}
        onClose={() => setResearchOpen(false)}
        title={RESEARCH_PAPER.title}
        subtitle={`${RESEARCH_PAPER.journal} · ${RESEARCH_PAPER.volumeIssue}`}
        maxWidthClass="max-w-3xl"
      >
        <div className="space-y-6">
          <div className="bg-[#F8F7FC] border border-[#E6E8F0] rounded-xl p-3 flex items-center justify-center overflow-hidden">
            <DocumentImage
              src={RESEARCH_PAPER.certificateImageUrl}
              alt={RESEARCH_PAPER.certificateImageAlt}
              title="JETIR Certificate of Publication"
              className="w-full max-h-[54vh] object-contain rounded-lg"
            />
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-[#0F1E3D]">Abstract Summary</h4>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#3E4C66]">
              {RESEARCH_PAPER.description}
            </p>
          </div>

          <div className="bg-[#F8F7FC] border border-[#E6E8F0] rounded-xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#5E6B85]">
            <p>
              <span className="font-semibold text-[#0F1E3D]">Author:</span>{' '}
              {PROFILE.name}
            </p>
            <p>
              <span className="font-semibold text-[#0F1E3D]">Paper ID:</span>{' '}
              {RESEARCH_PAPER.paperId}
            </p>
            <p>
              <span className="font-semibold text-[#0F1E3D]">ISSN:</span>{' '}
              {RESEARCH_PAPER.issn}
            </p>
            <p>
              <span className="font-semibold text-[#0F1E3D]">Registration ID:</span>{' '}
              {RESEARCH_PAPER.registrationId}
            </p>
            <p>
              <span className="font-semibold text-[#0F1E3D]">Issue:</span>{' '}
              {RESEARCH_PAPER.volumeIssue} ({RESEARCH_PAPER.publishedDate})
            </p>
            <p>
              <span className="font-semibold text-[#0F1E3D]">Impact Factor:</span>{' '}
              {RESEARCH_PAPER.impactFactor} (Journal No: {RESEARCH_PAPER.journalNo})
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E6E8F0]">
            <a
              href={RESEARCH_PAPER.certificateImageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5B4FCF] hover:text-[#0F1E3D] transition-colors"
            >
              Open Full Certificate Image
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={requestResearchHref}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#0F1E3D] bg-[#F2F0FA] hover:bg-[#E4E0F5] rounded-lg transition-colors whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5" />
                Request PDF
              </a>
              <a
                href={RESEARCH_PAPER.paperUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#0F1E3D] hover:bg-[#5B4FCF] rounded-lg transition-colors whitespace-nowrap"
              >
                Read on JETIR
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
