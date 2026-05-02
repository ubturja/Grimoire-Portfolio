'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Project } from '@/types';
import { ExternalLink, ChevronRight, ArrowLeft, BookMarked, Compass } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const projectRepo: Project[] = [
  {
    id: "medmarket",
    title: "MedMarket — Decentralized Federated Learning Marketplace",
    description: "A decentralized marketplace engineered for collaborative medical AI training. This system keeps sensitive patient data entirely local via federated learning, while securing model provenance and automated payouts on the blockchain. It enables developers to seamlessly create training jobs and allows data providers (like hospitals) to contribute securely.",
    techStack: ["React 18", "FastAPI", "Flower (flwr)", "Opacus", "Solidity", "Hardhat", "IPFS", "Docker"],
    githubUrl: "https://github.com/ubturja/MedMarket"
  },
  {
    id: "airflow",
    title: "AirFlow — NASA TEMPO Air Quality Forecaster",
    description: "An advanced air quality forecasting system powered by NASA's TEMPO satellite data. This project successfully predicts regional air quality metrics by processing complex satellite telemetry. Awarded the Gold Medal at the **NASA Space Apps Challenge** (Kuala Lumpur Regional).",
    techStack: ["Python", "JavaScript", "HTML/CSS", "Shell", "Docker"],
    githubUrl: "https://github.com/ubturja/AirFlow"
  },
  {
    id: "agrisight",
    title: "AgriSight — Real-Time Crop Health AI",
    description: "An AI-powered agricultural monitoring ecosystem. AgriSight delivers real-time crop health insights to farmers and agronomists, utilizing computer vision for live disease detection, severity grading, and historical scan tracking.",
    techStack: ["YOLOv8", "OpenCV", "React", "FastAPI", "Streamlit", "SQLite"],
    githubUrl: "https://github.com/ubturja/AgriSight"
  },
  {
    id: "farmmate",
    title: "FarmMate — Decentralized Precision Ag Marketplace",
    description: "A supply chain prototype connecting farmers directly with buyers. It leverages blockchain for immutable provenance, integrated with AI-powered crop quality scoring and secure escrow transactions, driving transparency and sustainability in agriculture.",
    techStack: ["Solidity", "Node.js", "React", "TFLite/ONNX", "IPFS", "Docker"],
    githubUrl: "https://github.com/ubturja/FarmMate"
  },
  {
    id: "skin-cancer-ai",
    title: "Detect-Skin-Cancer — Multi-Modal Diagnostic AI",
    description: "A multi-modal machine learning system designed to classify skin lesions. It utilizes Grad-CAM explainability to visually highlight the specific lesion regions influencing the AI's predictions, providing critical transparency for medical diagnostics.",
    techStack: ["Python", "Jupyter Notebook", "Docker"],
    githubUrl: "https://github.com/ubturja/Detect-Skin-Cancer"
  }
];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 80 : -80,
    opacity: 0,
    rotateY: direction > 0 ? 10 : -10,
    transformPerspective: 1000,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
    rotateY: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? 80 : -80,
    opacity: 0,
    rotateY: direction < 0 ? 10 : -10,
    transition: {
      duration: 0.6,
      ease: [0.5, 0, 0, 1] as const,
    },
  }),
};

export default function ProjectsPage() {
  const router = useRouter();
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [direction, setDirection] = useState(1);

  const activeProject = projectRepo.find(p => p.id === activeProjectId) || null;

  const handleNavigate = (path: string) => {
    router.push(path);
  };

  const handleOpenProject = (id: string) => {
    setDirection(1);
    setActiveProjectId(id);
  };

  const handleBackToRepo = () => {
    setDirection(-1);
    setActiveProjectId(null);
  };

  const handleNextProject = () => {
    if (!activeProject) return;
    setDirection(1);
    const currentIndex = projectRepo.findIndex(p => p.id === activeProject.id);
    const nextIndex = (currentIndex + 1) % projectRepo.length;
    setActiveProjectId(projectRepo[nextIndex].id);
  };

  return (
    <div className="flex flex-col md:flex-row w-full h-full">
      {/* Left Page (Navigation Hub) */}
      <div className="flex-1 p-8 md:p-12 md:pr-16 md:border-r border-black/80 relative bg-gradient-to-l from-black/40 to-transparent flex flex-col justify-center">
        <h2 className="text-3xl font-cinzel text-gray-100 mb-10 uppercase tracking-widest border-b border-gray-600 pb-4 inline-block">
          Navigation
        </h2>
        
        <div className="flex flex-col gap-6 w-full max-w-sm">
          <button 
            onClick={() => handleNavigate('/index-page')}
            className="flex items-center gap-4 p-4 border border-gray-600 bg-black/20 hover:bg-gray-700 hover:border-gray-300 transition-all duration-300 rounded-sm text-left group"
          >
            <ArrowLeft className="text-gray-400 group-hover:text-gray-200 transition-colors w-6 h-6 flex-shrink-0" />
            <div>
              <h3 className="text-lg font-cinzel text-gray-200 uppercase tracking-wider mb-1">Back to Index</h3>
            </div>
          </button>

          <button 
            onClick={() => handleNavigate('/about')}
            className="flex items-center gap-4 p-4 border border-gray-600 bg-black/20 hover:bg-gray-700 hover:border-gray-300 transition-all duration-300 rounded-sm text-left group"
          >
            <BookMarked className="text-gray-400 group-hover:text-gray-200 transition-colors w-6 h-6 flex-shrink-0" />
            <div>
              <h3 className="text-lg font-cinzel text-gray-200 uppercase tracking-wider mb-1">Go to About Myself</h3>
            </div>
          </button>

          <button 
            onClick={() => handleNavigate('/quests')}
            className="flex items-center gap-4 p-4 border border-gray-600 bg-black/20 hover:bg-gray-700 hover:border-gray-300 transition-all duration-300 rounded-sm text-left group"
          >
            <Compass className="text-gray-400 group-hover:text-gray-200 transition-colors w-6 h-6 flex-shrink-0" />
            <div>
              <h3 className="text-lg font-cinzel text-gray-200 uppercase tracking-wider mb-1">Go to Side Quests</h3>
            </div>
          </button>
        </div>
      </div>

      {/* Right Page (Content) */}
      <div className="flex-1 p-8 md:p-12 md:pl-16 relative overflow-hidden bg-gradient-to-r from-black/40 to-transparent">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          {!activeProject ? (
            /* TABLE OF CONTENTS */
            <motion.div
              key="toc"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full h-full flex flex-col"
            >
              <header className="border-b border-gray-600 pb-6 mb-8 relative">
                <h1 className="text-4xl md:text-5xl font-cinzel text-gray-100 tracking-widest uppercase mb-3">
                  Project Repo
                </h1>
                <p className="text-gray-400 uppercase tracking-widest text-sm">
                  Table of Contents • Major Works
                </p>
              </header>

              <ul className="flex-1 flex flex-col gap-2 overflow-y-auto pr-2 pb-12">
                {projectRepo.map((project, index) => (
                  <li key={project.id}>
                    <button
                      onClick={() => handleOpenProject(project.id)}
                      className="w-full text-left group relative p-6 border border-gray-700 bg-grim-dark/30 hover:bg-grim-dark/60 rounded-sm transition-all duration-300 hover:border-gray-500 hover:shadow-anti-magic hover:-translate-y-1 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-gray-500 font-cinzel text-xl w-8">
                          {String(index + 1).padStart(2, '0')}.
                        </span>
                        <h2 className="text-2xl font-cinzel text-gray-200 group-hover:text-gray-200 transition-colors tracking-wide">
                          {project.title}
                        </h2>
                      </div>
                      
                      <div className="opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300 text-gray-200">
                        <ChevronRight size={24} />
                      </div>
                      
                      <span className="absolute bottom-0 left-0 w-0 h-px bg-gray-200 transition-all duration-500 group-hover:w-full"></span>
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          ) : (
            /* ACTIVE PROJECT DETAILS */
            <motion.div
              key={`project-${activeProject.id}`}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full h-full flex flex-col"
            >
              <div className="flex-1 overflow-y-auto pr-2 pb-8">
                <header className="border-b border-gray-600 pb-8 mb-8 relative">
                  <h1 className="text-3xl md:text-5xl font-cinzel text-gray-100 tracking-widest uppercase mb-6 leading-tight">
                    {activeProject.title}
                  </h1>
                  
                  <div className="flex flex-wrap gap-3">
                    {activeProject.techStack.map((tech: string) => (
                      <span 
                        key={tech} 
                        className="px-3 py-1 border border-gray-600 bg-gray-800 text-gray-200 text-xs tracking-widest uppercase rounded-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </header>

                <section className="space-y-8 text-lg text-gray-200 leading-loose font-crimson relative">
                  <div className="absolute -top-12 -right-12 w-32 h-32 bg-gray-800 rounded-full blur-2xl pointer-events-none"></div>
                  
                  <p className="first-letter:text-5xl first-letter:font-bold first-letter:text-gray-200 first-letter:float-left first-letter:mr-3 first-letter:mt-1">
                    {activeProject.description.split('**').map((part: string, i: number) => 
                      i % 2 === 1 ? <strong key={i} className="font-bold text-gray-7000">{part}</strong> : part
                    )}
                  </p>
                  
                  <div className="pt-8">
                    <a 
                      href={activeProject.githubUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 px-6 py-3 border border-gray-600 text-gray-200 hover:text-gray-200 hover:border-gray-400 hover:shadow-anti-magic transition-all duration-300 group rounded-sm"
                    >
                      <FaGithub className="w-5 h-5 group-hover:scale-110 transition-transform" />
                      <span className="uppercase tracking-widest text-sm font-medium">Inspect Source</span>
                      <ExternalLink className="w-4 h-4 ml-2 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                    </a>
                  </div>
                </section>
              </div>

              <div className="pt-6 border-t border-gray-600 flex items-center justify-between mt-auto">
                <button
                  onClick={handleBackToRepo}
                  className="flex items-center gap-2 px-4 py-2 text-gray-400 hover:text-gray-200 transition-colors uppercase tracking-widest text-sm group"
                >
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                  Back to Repo
                </button>

                <button
                  onClick={handleNextProject}
                  className="flex items-center gap-2 px-4 py-2 text-gray-200 hover:text-gray-200 hover:shadow-anti-magic border border-transparent hover:border-gray-600 rounded-sm transition-all uppercase tracking-widest text-sm group"
                >
                  Next Project
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

