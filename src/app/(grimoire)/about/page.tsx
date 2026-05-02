'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Mail, MessageCircle, ArrowLeft, Code2, Compass } from 'lucide-react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
export default function AboutPage() {
  const router = useRouter();

  const handleNavigate = (path: string) => {
    router.push(path);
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
            onClick={() => handleNavigate('/projects')}
            className="flex items-center gap-4 p-4 border border-gray-600 bg-black/20 hover:bg-gray-700 hover:border-gray-300 transition-all duration-300 rounded-sm text-left group"
          >
            <Code2 className="text-gray-400 group-hover:text-gray-200 transition-colors w-6 h-6 flex-shrink-0" />
            <div>
              <h3 className="text-lg font-cinzel text-gray-200 uppercase tracking-wider mb-1">Go to Project Repo</h3>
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
      <div className="flex-1 p-8 md:p-12 md:pl-16 relative overflow-y-auto bg-gradient-to-r from-black/40 to-transparent">
        {/* Subtle page texture elements */}
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-gray-800 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-10 -right-10 w-64 h-64 bg-gray-800 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="relative z-10 space-y-16 pb-12">
          {/* Header */}
          <header className="border-b border-gray-600 pb-6 relative">
            <h1 className="text-4xl md:text-5xl font-cinzel text-gray-100 tracking-widest uppercase mb-3">
              Upanta Baidya
            </h1>
            <p className="text-gray-400 uppercase tracking-widest text-sm flex items-center gap-4">
              <span className="w-8 h-px bg-gray-200/40"></span>
              Full-Stack Engineer & AI Architect
              <span className="w-8 h-px bg-gray-200/40"></span>
            </p>
          </header>

          {/* Biography Section */}
          <section className="space-y-8 text-lg md:text-xl text-gray-200 leading-loose font-crimson">
            <p className="first-letter:text-6xl first-letter:font-bold first-letter:text-gray-200 first-letter:float-left first-letter:mr-3 first-letter:mt-1">
              My name is Upanta Baidya, though within the development guilds, I go by Turja. I am a full-stack software engineer with a deep-rooted focus on Artificial Intelligence and Machine Learning architectures. As I near the completion of my degree, I am actively seeking an internship where I can deploy intelligent, scalable systems into production environments.
            </p>
            <p>
              I treat code as the modern equivalent of incantations—structuring logic to solve complex, real-world problems. Whether it is forging decentralized networks, training privacy-preserving machine learning models, or building seamless front-end interfaces, my goal is always to bridge the gap between heavy technical infrastructure and intuitive user experiences. I thrive at the intersection of AI and Web3, building systems that are not just functional, but autonomous and secure.
            </p>
          </section>

          {/* Contact Section */}
          <section className="pt-10 border-t border-gray-600">
            <h2 className="text-2xl font-cinzel text-gray-200 tracking-widest uppercase mb-10 text-center">
              Summon Me
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {/* Email */}
              <a
                href="mailto:ubturja03@gmail.com"
                className="flex flex-col items-center justify-center gap-3 p-4 border border-gray-600 rounded-sm bg-grim-dark/40 backdrop-blur-sm text-gray-300 transition-all duration-300 hover:text-gray-200 hover:border-gray-400 hover:shadow-anti-magic hover:-translate-y-2 group relative overflow-hidden text-center"
              >
                <div className="absolute inset-0 bg-gray-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <Mail className="w-8 h-8 group-hover:scale-110 transition-transform duration-300 relative z-10" />
                <span className="text-sm tracking-widest uppercase relative z-10 font-medium">Email</span>
              </a>
              
              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/upanta-baidya-8917ab236"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center gap-3 p-4 border border-gray-600 rounded-sm bg-grim-dark/40 backdrop-blur-sm text-gray-300 transition-all duration-300 hover:text-gray-200 hover:border-gray-400 hover:shadow-anti-magic hover:-translate-y-2 group relative overflow-hidden text-center"
              >
                <div className="absolute inset-0 bg-gray-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <FaLinkedin className="w-8 h-8 group-hover:scale-110 transition-transform duration-300 relative z-10" />
                <span className="text-sm tracking-widest uppercase relative z-10 font-medium">LinkedIn</span>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/60175416762"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center gap-3 p-4 border border-gray-600 rounded-sm bg-grim-dark/40 backdrop-blur-sm text-gray-300 transition-all duration-300 hover:text-gray-200 hover:border-gray-400 hover:shadow-anti-magic hover:-translate-y-2 group relative overflow-hidden text-center"
              >
                <div className="absolute inset-0 bg-gray-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <MessageCircle className="w-8 h-8 group-hover:scale-110 transition-transform duration-300 relative z-10" />
                <span className="text-sm tracking-widest uppercase relative z-10 font-medium">WhatsApp</span>
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/ubturja"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center gap-3 p-4 border border-gray-600 rounded-sm bg-grim-dark/40 backdrop-blur-sm text-gray-300 transition-all duration-300 hover:text-gray-200 hover:border-gray-400 hover:shadow-anti-magic hover:-translate-y-2 group relative overflow-hidden text-center"
              >
                <div className="absolute inset-0 bg-gray-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <FaGithub className="w-8 h-8 group-hover:scale-110 transition-transform duration-300 relative z-10" />
                <span className="text-sm tracking-widest uppercase relative z-10 font-medium">GitHub</span>
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

