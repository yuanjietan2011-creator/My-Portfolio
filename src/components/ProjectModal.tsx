import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, ArrowUpRight, Layers, ChevronLeft, ChevronRight } from 'lucide-react';
import type { ProjectItem, ProjectPhoto } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  initialPhotoIndex?: number;
  onClose: () => void;
}

export function ProjectModal({
  project,
  initialPhotoIndex = 0,
  onClose,
}: ProjectModalProps) {
  const [imgError, setImgError] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(initialPhotoIndex);

  const photos: ProjectPhoto[] =
    project?.gallery && project.gallery.length > 0
      ? project.gallery
      : project
        ? [{ src: project.image, alt: project.imageAlt, caption: project.title }]
        : [];

  const activePhoto = photos[photoIndex] ?? photos[0];

  useEffect(() => {
    setImgError(false);
    setPhotoIndex(initialPhotoIndex);
  }, [project?.id, initialPhotoIndex]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && photos.length > 1) {
        setImgError(false);
        setPhotoIndex((prev) => (prev + 1) % photos.length);
      } else if (event.key === 'ArrowLeft' && photos.length > 1) {
        setImgError(false);
        setPhotoIndex((prev) => (prev - 1 + photos.length) % photos.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, photos.length, onClose]);

  const handleSelectPhoto = (index: number) => {
    setImgError(false);
    setPhotoIndex(index);
  };

  return (
    <AnimatePresence>
      {project && activePhoto && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-xs"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key="project-modal-panel"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white/95 text-zinc-700 transition-colors duration-150 hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-blue-600"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-zinc-200 bg-zinc-100">
              {!imgError ? (
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-zinc-100 p-6 text-zinc-500">
                  <Layers className="h-8 w-8" />
                  <span className="text-sm font-medium">{project.title}</span>
                </div>
              )}

              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      handleSelectPhoto((photoIndex - 1 + photos.length) % photos.length)
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white/90 text-zinc-800 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-blue-600"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() => handleSelectPhoto((photoIndex + 1) % photos.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white/90 text-zinc-800 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-blue-600"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              )}
            </div>

            {photos.length > 1 && (
              <div className="flex items-center justify-between gap-4 border-b border-zinc-200 bg-zinc-50 px-6 py-3">
                <p className="truncate text-xs text-zinc-600">{activePhoto.caption}</p>
                <div className="flex shrink-0 items-center gap-1.5">
                  {photos.map((photo, idx) => (
                    <button
                      key={photo.src}
                      type="button"
                      onClick={() => handleSelectPhoto(idx)}
                      aria-label={`View ${project.photoLabelPrefix ?? 'Photo'} ${idx + 1}`}
                      className={`whitespace-nowrap shrink-0 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                        idx === photoIndex
                          ? 'bg-zinc-900 text-white'
                          : 'bg-zinc-200/80 text-zinc-700 hover:bg-zinc-300'
                      }`}
                    >
                      {project.photoLabelPrefix ?? 'Photo'} {idx + 1}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-6 p-6 sm:p-8">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                  <span className="font-medium text-blue-600">{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{project.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.tools.join(' · ')}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl font-bold tracking-tight text-zinc-950"
                >
                  {project.title}
                </h3>
                <p className="text-base leading-relaxed text-zinc-600">{project.summary}</p>
              </div>

              <div className="border-t border-zinc-200 pt-5">
                <h4 className="text-sm font-semibold text-zinc-900">What I actually did</h4>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-zinc-600">
                  {project.whatIDid.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid gap-5 border-t border-zinc-200 pt-5 sm:grid-cols-2">
                <div>
                  <h4 className="text-sm font-semibold text-zinc-900">What I learned</h4>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    {project.whatILearned}
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-zinc-900">Honest note</h4>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">{project.honestNote}</p>
                </div>
              </div>

              {(project.liveUrl || project.repoUrl) && (
                <div className="flex flex-wrap items-center gap-4 border-t border-zinc-200 pt-5">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-700"
                    >
                      <span>{project.liveLabel ?? 'Open project'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-800 transition-colors hover:bg-zinc-50"
                    >
                      <span>View GitHub Code</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
