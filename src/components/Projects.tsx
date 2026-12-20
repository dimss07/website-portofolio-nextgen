import React, { useState } from 'react';
import { ExternalLink, Github, ArrowUpRight, X, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS_DATA, Project } from '../data/portfolioData';

interface ProjectsProps {
  lang: 'id' | 'en';
}

export const Projects: React.FC<ProjectsProps> = ({ lang }) => {
  const [filter, setFilter] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = filter === 'all'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-20 border-b border-zinc-800/80 bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="text-xs font-mono text-emerald-400 font-semibold mb-2">
              01. {lang === 'id' ? 'KARYA TERPILIH' : 'SELECTED WORKS'}
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
              {lang === 'id' ? 'Proyek Next.js & Full-Stack Unggulan' : 'Featured Next.js & Full-Stack Projects'}
            </h2>
            <p className="mt-3 text-base text-zinc-400">
              {lang === 'id'
                ? 'Sistem skala besar, platform e-commerce berkecepatan tinggi, dan tooling pengembang yang dibangun dengan fokus pada arsitektur bersih dan performa maksimal.'
                : 'High-velocity systems, headless commerce, and developer tools built with clean architecture and extreme performance rigor.'}
            </p>
          </div>

          {/* Interactive Filter Tabs (functional segmented controls per guidelines) */}
          <div className="flex items-center gap-1 p-1 bg-zinc-900 border border-zinc-800 rounded-xl overflow-x-auto shrink-0">
            {[
              { id: 'all', labelId: 'Semua', labelEn: 'All' },
              { id: 'saas', labelId: 'SaaS', labelEn: 'SaaS' },
              { id: 'ecommerce', labelId: 'E-Commerce', labelEn: 'Commerce' },
              { id: 'health', labelId: 'Healthcare', labelEn: 'Healthcare' },
              { id: 'tooling', labelId: 'Developer Tools', labelEn: 'Tools' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-all duration-200 whitespace-nowrap shrink-0 active:scale-95 ${
                  filter === tab.id
                    ? 'bg-zinc-800 text-white shadow-sm'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {lang === 'id' ? tab.labelId : tab.labelEn}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Bento Grid of Projects with motion */}
        <motion.div 
          layout 
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -4 }}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer rounded-2xl bg-zinc-900/60 border border-zinc-800 hover:border-zinc-700/80 transition-colors flex flex-col justify-between overflow-hidden shadow-lg hover:shadow-2xl"
              >
                <div>
                  {/* Visual Thumbnail */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-950">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent pointer-events-none" />
                    
                    {/* Category unboxed text metadata */}
                    <div className="absolute top-4 left-4 text-xs font-mono text-zinc-300 bg-zinc-950/80 px-2.5 py-1 rounded backdrop-blur-md border border-zinc-800">
                      {lang === 'id' ? project.categoryLabel : project.categoryLabelEn}
                    </div>

                    <div className="absolute bottom-4 right-4 text-xs font-mono text-emerald-400 flex items-center gap-1 bg-zinc-950/80 px-2.5 py-1 rounded backdrop-blur-md border border-zinc-800 group-hover:bg-emerald-500 group-hover:text-zinc-950 transition-colors">
                      <span>{lang === 'id' ? 'Detail Arsitektur' : 'Inspect'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6">
                    {/* Lead Title */}
                    <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors flex items-center justify-between">
                      <span>{project.title}</span>
                    </h3>

                    {/* Description */}
                    <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">
                      {lang === 'id' ? project.description : project.descriptionEn}
                    </p>

                    {/* Clean unboxed tech list with separators */}
                    <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-zinc-400">
                      {project.technologies.slice(0, 4).map((tech, idx) => (
                        <React.Fragment key={tech}>
                          <span className="text-zinc-300">{tech}</span>
                          {idx < 3 && <span aria-hidden="true" className="text-zinc-600">·</span>}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Metrics Bar */}
                <div className="px-6 py-4 bg-zinc-950/80 border-t border-zinc-800/80 grid grid-cols-3 gap-2 text-center">
                  {(lang === 'id' ? project.metrics : project.metricsEn).map((m, idx) => (
                    <div key={idx} className="border-r last:border-r-0 border-zinc-800/80 pr-2">
                      <div className="text-xs font-mono font-bold text-white tabular-nums">{m.value}</div>
                      <div className="text-[10px] text-zinc-500 mt-0.5 truncate">{m.label}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Modal Lightbox with animated spring entry */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div 
                initial={{ scale: 0.94, opacity: 0, y: 10 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.94, opacity: 0, y: 10 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl p-6 sm:p-8"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-5 right-5 p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-colors"
                  aria-label="Tutup Modal"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="text-xs font-mono text-emerald-400 font-semibold mb-1">
                  {lang === 'id' ? selectedProject.categoryLabel : selectedProject.categoryLabelEn}
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                  {selectedProject.title}
                </h2>

                {/* Modal Image */}
                <div className="aspect-[16/9] w-full rounded-xl overflow-hidden border border-zinc-800 bg-zinc-900 mb-6">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Description */}
                <p className="text-base text-zinc-300 leading-relaxed mb-6">
                  {lang === 'id' ? selectedProject.description : selectedProject.descriptionEn}
                </p>

                {/* Architecture Breakdown */}
                <div className="p-4 bg-zinc-900/90 border border-zinc-800 rounded-xl mb-6 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 font-semibold">
                    <Layers className="w-4 h-4" />
                    <span>{lang === 'id' ? 'Catatan Rekayasa Arsitektur' : 'Architectural Engineering Notes'}</span>
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    {lang === 'id' ? selectedProject.architectureNotes : selectedProject.architectureNotesEn}
                  </p>
                </div>

                {/* Metrics Row */}
                <div className="grid grid-cols-3 gap-4 p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl mb-6">
                  {(lang === 'id' ? selectedProject.metrics : selectedProject.metricsEn).map((m, idx) => (
                    <div key={idx} className="text-center">
                      <div className="text-xl font-bold font-mono text-emerald-400 tabular-nums">{m.value}</div>
                      <div className="text-xs text-zinc-400 mt-1">{m.label}</div>
                    </div>
                  ))}
                </div>

                {/* Tech Stack List */}
                <div className="mb-6">
                  <div className="text-xs font-mono text-zinc-400 uppercase tracking-wider mb-2">
                    {lang === 'id' ? 'Teknologi yang Digunakan:' : 'Technologies Deployed:'}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((t) => (
                      <span key={t} className="px-2.5 py-1 text-xs font-mono bg-zinc-900 border border-zinc-800 rounded text-zinc-300">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex items-center gap-3 pt-4 border-t border-zinc-800">
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-2.5 text-xs font-semibold text-zinc-950 bg-white hover:bg-zinc-100 rounded-xl transition-colors flex items-center gap-2"
                  >
                    <span>{lang === 'id' ? 'Buka Demo Live' : 'Open Live Demo'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-2.5 text-xs font-semibold text-zinc-300 hover:text-white bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 rounded-xl transition-colors flex items-center gap-2"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>{lang === 'id' ? 'Lihat Repositori' : 'View Code'}</span>
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
