import { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Cpu, Layers, Mail } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { PiDeepDive } from './components/PiDeepDive';
import {
  CLASS_PROJECT_SCREENSHOTS,
  FOCUS_AREAS,
  PRINT_GALLERY,
  PROFILE,
  PROJECTS,
  SP_COURSES,
  VALEBOUND_SCREENSHOTS,
  type ProjectCategory,
  type ProjectItem,
} from './data/portfolio';

type FilterOption = 'All' | ProjectCategory;

const FILTER_OPTIONS: FilterOption[] = ['All', '3D', 'Coding', 'Hardware'];

function ProjectCard({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (item: ProjectItem, photoIndex?: number) => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-shadow duration-200 hover:shadow-md"
    >
      <button
        type="button"
        onClick={() => onSelect(project, 0)}
        className="flex h-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-600"
      >
        <div className="aspect-[4/3] w-full overflow-hidden border-b border-zinc-200 bg-zinc-100">
          {!imgError ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-zinc-100 p-6 text-zinc-500">
              <Layers className="h-7 w-7" />
              <span className="text-xs font-medium">{project.title}</span>
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col justify-between p-6">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
              <span className="font-medium text-blue-600">{project.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{project.year}</span>
              <span aria-hidden="true">·</span>
              <span>{project.tools.slice(0, 2).join(' · ')}</span>
              {project.gallery && project.gallery.length > 1 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{project.gallery.length} photos</span>
                </>
              )}
            </div>

            <h3 className="font-display text-xl font-semibold tracking-tight text-zinc-950">
              {project.title}
            </h3>

            <p className="text-sm leading-relaxed text-zinc-600">{project.summary}</p>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4 text-xs font-medium text-zinc-900">
            <span className="inline-flex items-center gap-1.5 transition-colors duration-150 group-hover:text-blue-600">
              <span>Read project notes</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
            </span>

            {project.liveUrl && (
              <span className="text-blue-600">External link included</span>
            )}
          </div>
        </div>
      </button>
    </motion.article>
  );
}

export default function App() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [initialPhotoIndex, setInitialPhotoIndex] = useState(0);
  const [heroImgError, setHeroImgError] = useState(false);

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const handleOpenProject = (project: ProjectItem, photoIndex = 0) => {
    setInitialPhotoIndex(photoIndex);
    setSelectedProject(project);
  };

  const handleOpenGalleryPhoto = (index: number) => {
    // Indices 0..2 belong to the 3D-Printed Phone Holder; index 3 belongs to the Shower Holder
    if (index < 3) {
      const phoneProject = PROJECTS.find((p) => p.id === '3d-phone-holder');
      if (phoneProject) {
        handleOpenProject(phoneProject, index);
      }
    } else {
      const showerProject = PROJECTS.find((p) => p.id === '3d-shower-holder');
      if (showerProject) {
        handleOpenProject(showerProject, 0);
      }
    }
  };

  const handleOpenValeboundShot = (index: number) => {
    const valeboundProject = PROJECTS.find((p) => p.id === 'valebound-app');
    if (valeboundProject) {
      handleOpenProject(valeboundProject, index);
    }
  };

  const handleOpenClassShot = (projectId: string, photoIndex: number) => {
    const found = PROJECTS.find((p) => p.id === projectId);
    if (found) {
      handleOpenProject(found, photoIndex);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen bg-zinc-50 text-zinc-900">
        <Navbar />

        <main>
          {/* Hero Section */}
          <section className="mx-auto max-w-6xl px-6 pb-16 pt-12 sm:pt-16">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-center space-y-6 lg:col-span-6"
              >
                <p className="text-xs font-medium text-blue-600">{PROFILE.kicker}</p>
                <h1 className="text-balance font-display text-[clamp(2.25rem,4vw,3.35rem)] font-bold leading-[1.1] tracking-tight text-zinc-950">
                  {PROFILE.headline}
                </h1>
                <p className="max-w-xl text-base leading-relaxed text-zinc-600">{PROFILE.intro}</p>

                <div className="flex flex-wrap items-center gap-5 pt-2">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    View Projects
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#courses"
                    className="whitespace-nowrap shrink-0 text-sm font-medium text-zinc-700 transition-colors duration-150 hover:text-zinc-950 hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
                  >
                    Target SP Courses
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-6"
              >
                <figure className="h-full overflow-hidden rounded-2xl border border-zinc-200 bg-white">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-100 lg:h-[calc(100%-3rem)] lg:aspect-auto">
                    {!heroImgError ? (
                      <img
                        src={PROFILE.heroImage}
                        alt={PROFILE.heroImageAlt}
                        referrerPolicy="no-referrer"
                        onError={() => setHeroImgError(true)}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full min-h-[260px] w-full flex-col items-center justify-center gap-2 bg-zinc-100 p-6 text-zinc-500">
                        <Cpu className="h-8 w-8" />
                        <span className="text-sm font-medium">Raspberry Pi 4 Desk Setup</span>
                      </div>
                    )}
                  </div>
                  <figcaption className="flex h-12 items-center border-t border-zinc-200 px-4 text-xs text-zinc-500">
                    {PROFILE.heroCaption}
                  </figcaption>
                </figure>
              </motion.div>
            </div>

            {/* 3-Column Focus Summary Strip */}
            <div className="mt-14 grid gap-8 border-t border-zinc-200 pt-10 md:grid-cols-3">
              {FOCUS_AREAS.map((area) => (
                <div key={area.index} className="space-y-2">
                  <h2 className="font-display text-base font-semibold text-zinc-950">
                    <span className="mr-2 font-mono text-sm font-normal text-blue-600 tabular-nums">
                      {area.index}
                    </span>
                    {area.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-zinc-600">{area.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Projects Section */}
          <section
            id="projects"
            className="border-t border-zinc-200 py-20"
            aria-labelledby="projects-heading"
          >
            <div className="mx-auto max-w-6xl px-6">
              <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                <div className="space-y-2">
                  <p className="text-xs font-medium text-blue-600">Selected Work</p>
                  <h2
                    id="projects-heading"
                    className="font-display text-3xl font-bold tracking-tight text-zinc-950"
                  >
                    Projects &amp; 3D Prints
                  </h2>
                  <p className="max-w-xl text-sm leading-relaxed text-zinc-600">
                    Click any card to read what I built, view extra photo angles, and see what I
                    learned.
                  </p>
                </div>

                <div
                  className="inline-flex items-center gap-1 self-start rounded-lg bg-zinc-200/70 p-1 sm:self-auto"
                  role="group"
                  aria-label="Filter projects by category"
                >
                  {FILTER_OPTIONS.map((option) => {
                    const isSelected = activeFilter === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setActiveFilter(option)}
                        className={`relative whitespace-nowrap shrink-0 rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-blue-600 ${
                          isSelected ? 'text-zinc-950' : 'text-zinc-600 hover:text-zinc-950'
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="projectFilterActiveBg"
                            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                            className="absolute inset-0 rounded-md bg-white shadow-xs"
                          />
                        )}
                        <span className="relative z-10">{option}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <motion.div layout className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence mode="popLayout">
                  {filteredProjects.map((project) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      onSelect={handleOpenProject}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>

              {/* Real 3D Print Photo Strip */}
              <div className="mt-14 border-t border-zinc-200 pt-10">
                <div>
                  <h3 className="font-display text-lg font-semibold text-zinc-950">
                    3D Print Photos
                  </h3>
                  <p className="text-sm text-zinc-600">
                    Three angles of my printed phone holder and the shampoo holder installed in the
                    shower room.
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
                  {PRINT_GALLERY.map((photo, index) => (
                    <button
                      key={photo.src}
                      type="button"
                      onClick={() => handleOpenGalleryPhoto(index)}
                      className="group overflow-hidden rounded-xl border border-zinc-200 bg-white text-left transition-shadow duration-150 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-blue-600"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-100">
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                      <p className="p-3 text-xs leading-snug text-zinc-600">{photo.caption}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Valebound Gameplay Screenshots */}
              <div className="mt-12 border-t border-zinc-200 pt-10">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-zinc-950">
                      Valebound Gameplay Screenshots
                    </h3>
                    <p className="text-sm text-zinc-600">
                      Captured from the live GitHub Pages build showing the title screen, Stage 1
                      combat, XP leveling, and Lantern Bolt firing.
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-4 text-xs font-medium">
                    <a
                      href="https://yuanjietan2011-creator.github.io/Valebound/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 text-blue-600 hover:underline"
                    >
                      <span>Play Game</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href="https://github.com/yuanjietan2011-creator/Valebound"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 text-zinc-700 hover:text-zinc-950 hover:underline"
                    >
                      <span>Source Code</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  {VALEBOUND_SCREENSHOTS.map((shot, index) => (
                    <button
                      key={shot.src}
                      type="button"
                      onClick={() => handleOpenValeboundShot(index)}
                      className="group overflow-hidden rounded-xl border border-zinc-200 bg-white text-left transition-shadow duration-150 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-blue-600"
                    >
                      <div className="aspect-[16/9] w-full overflow-hidden bg-zinc-100">
                        <img
                          src={shot.src}
                          alt={shot.alt}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                      <p className="p-3 text-xs leading-snug text-zinc-600">{shot.caption}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* 3H VIA & EcoCycle SG Screenshots */}
              <div className="mt-12 border-t border-zinc-200 pt-10">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-zinc-950">
                      Sec 3 VIA &amp; CID Web Screenshots
                    </h3>
                    <p className="text-sm text-zinc-600">
                      Screenshots from 3H VIA (class Values-in-Action biodiversity site) and
                      EcoCycle SG (Sec 3 CID recycling game).
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-wrap items-center gap-4 text-xs font-medium">
                    <a
                      href="https://yuanjietan2011-creator.github.io/3H-VIA/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 text-blue-600 hover:underline"
                    >
                      <span>Open 3H VIA</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href="https://yuanjietan2011-creator.github.io/ecocycle-sg/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 text-blue-600 hover:underline"
                    >
                      <span>Open EcoCycle SG</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {CLASS_PROJECT_SCREENSHOTS.map((item) => (
                    <button
                      key={item.photo.src}
                      type="button"
                      onClick={() => handleOpenClassShot(item.projectId, item.photoIndex)}
                      className="group overflow-hidden rounded-xl border border-zinc-200 bg-white text-left transition-shadow duration-150 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-blue-600"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden bg-zinc-100">
                        <img
                          src={item.photo.src}
                          alt={item.photo.alt}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                      <p className="p-3 text-xs leading-snug text-zinc-600">
                        {item.photo.caption}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Raspberry Pi 4 Deep Dive */}
          <PiDeepDive />

          {/* Target SP Courses Section */}
          <section
            id="courses"
            className="border-t border-zinc-200 py-20"
            aria-labelledby="courses-heading"
          >
            <div className="mx-auto max-w-6xl px-6">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs font-medium text-blue-600">Singapore Polytechnic EAE</p>
                <h2
                  id="courses-heading"
                  className="text-balance font-display text-3xl font-bold tracking-tight text-zinc-950"
                >
                  Courses I am applying for
                </h2>
                <p className="text-sm leading-relaxed text-zinc-600">
                  These three SP diplomas match the areas I already explore on my own: programming,
                  computer systems, and hardware tinkering.
                </p>
              </div>

              <div className="mt-10 grid gap-8 lg:grid-cols-3">
                {SP_COURSES.map((course) => (
                  <article
                    key={course.code}
                    className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6"
                  >
                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <span className="font-mono text-sm font-medium text-blue-600">
                          {course.code}
                        </span>
                        <h3 className="font-display text-xl font-semibold tracking-tight text-zinc-950">
                          {course.name}
                        </h3>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 tabular-nums">
                        <span>2026 Net ELR2B2: {course.elr2b2Range}</span>
                        <span aria-hidden="true">·</span>
                        <span>Planned Intake: {course.plannedIntake}</span>
                      </div>

                      <p className="text-sm leading-relaxed text-zinc-600">
                        {course.officialOverview}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-zinc-200 pt-4">
                      <p className="text-xs font-medium text-zinc-900">Why it interests me</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                        {course.whyItFits}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Honest About / Reflection Section */}
          <section
            id="about"
            className="border-t border-zinc-200 bg-white py-20"
            aria-labelledby="about-heading"
          >
            <div className="mx-auto max-w-6xl px-6">
              <div className="grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <p className="text-xs font-medium text-blue-600">About Me</p>
                  <h2
                    id="about-heading"
                    className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-950"
                  >
                    Learning by building and troubleshooting
                  </h2>
                </div>

                <div className="space-y-4 text-base leading-relaxed text-zinc-600 lg:col-span-8">
                  <p>
                    I am a student at {PROFILE.school}, and I do not claim to know everything yet.
                    Most of what I know comes from trying practical projects at home—modeling and
                    3D-printing useful items, building games like Valebound, and running monerod and
                    a P2Pool mini server on my Raspberry Pi 4 for my other PCs.
                  </p>
                  <p>
                    I am applying through the Early Admissions Exercise because I want a hands-on
                    polytechnic environment where I can build a solid foundation in computing,
                    cybersecurity, or electronics alongside peers and lecturers.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Contact & Clean Footer */}
        <footer
          id="contact"
          className="border-t border-zinc-200 bg-zinc-50 py-12"
          aria-label="Contact and footer"
        >
          <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-6 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <p className="font-display text-sm font-semibold text-zinc-950">
                {PROFILE.fullName} · {PROFILE.school}
              </p>
              <p className="text-xs text-zinc-500">
                Static portfolio hosted on GitHub Pages
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-zinc-700">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-blue-600"
              >
                <Mail className="h-4 w-4" />
                <span>{PROFILE.email}</span>
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-blue-600"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </footer>

        <ProjectModal
          project={selectedProject}
          initialPhotoIndex={initialPhotoIndex}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}
