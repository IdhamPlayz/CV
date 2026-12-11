import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Download, X } from 'lucide-react';
import { Language, PROFILE, ProjectItem, UI_COPY } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  lang: Language;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectModalProps> = ({
  project,
  lang,
  onClose,
}) => {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={onClose}
        >
          <motion.div
            key="project-modal-panel"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 md:p-8 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-6 border-b border-slate-100 dark:border-slate-800 pb-5">
              <div>
                <p className="text-xs font-mono text-[#0D9488] dark:text-teal-400">
                  {project.index} · {project.typeLabel}
                </p>
                <h2
                  id="project-modal-title"
                  className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
                >
                  {project.title[lang]}
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {project.subtitle[lang]}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={UI_COPY.cvModal.close[lang]}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors shrink-0 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6">
              <ProjectVisual projectId={project.id} lang={lang} interactive />
            </div>

            <div className="mt-7 grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {UI_COPY.projects.highlightsHeading[lang]}
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.highlights[lang].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#2563EB] dark:bg-blue-400 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-3.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                  {project.impact[lang]}
                </p>

                <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {UI_COPY.projects.toolsUsed[lang]}
                  </h3>
                  <p className="mt-2 font-mono text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.tools.join(' · ')}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {UI_COPY.projects.workflowHeading[lang]}
                </h3>
                <div className="mt-3 space-y-3">
                  {project.workflowSteps[lang].map((step) => (
                    <div
                      key={step.stage}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/60 p-3.5"
                    >
                      <p className="font-mono text-xs font-medium text-slate-900 dark:text-slate-100">
                        {step.stage}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface CvModalProps {
  open: boolean;
  lang: Language;
  onClose: () => void;
}

export const CvPreviewModal: React.FC<CvModalProps> = ({ open, lang, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="cv-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
          onClick={onClose}
        >
          <motion.div
            key="cv-modal-panel"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="flex h-[88vh] w-full max-w-4xl flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 px-6 py-4">
              <h2
                id="cv-modal-title"
                className="text-base font-semibold text-slate-900 dark:text-slate-100 truncate"
              >
                {UI_COPY.cvModal.title[lang]}
              </h2>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={PROFILE.contact.cvPdfPath}
                  download={PROFILE.contact.cvFilename}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="h-3.5 w-3.5" />
                  {UI_COPY.cvModal.download[lang]}
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={UI_COPY.cvModal.close[lang]}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-slate-100 dark:bg-slate-950">
              <iframe
                src={PROFILE.contact.cvPdfPath}
                title={UI_COPY.cvModal.title[lang]}
                className="h-full w-full border-0"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-6 py-3 text-xs text-slate-600 dark:text-slate-300">
              <span>
                {lang === 'id'
                  ? 'Jika pratinjau PDF tidak muncul di browser HP, buka langsung atau unduh file CV.'
                  : 'If the inline PDF preview does not display on mobile, open directly or download.'}
              </span>
              <a
                href={PROFILE.contact.cvPdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#2563EB] dark:text-[#38BDF8] hover:underline whitespace-nowrap shrink-0"
              >
                {lang === 'id' ? 'Buka PDF di Tab Baru →' : 'Open PDF in New Tab →'}
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
