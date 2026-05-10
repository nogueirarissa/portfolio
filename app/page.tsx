// app/page.tsx
"use client";
import { motion, Variants } from "framer-motion";
import Navbar from "@/components/Navbar";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

export default function Home() {
  // Variantes para orquestrar a entrada dos elementos (Stagger Children)
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    },
  };

  return (
    <motion.main 
      key="home-page-v2" // Key única para garantir re-render correto via AnimatePresence
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="relative min-h-screen flex flex-col items-center pt-32 pb-24 px-6 overflow-hidden"
    >
      <Navbar />

      {/* --- 1. HERO SECTION --- */}
      <motion.div 
        variants={itemVariants}
        className="relative z-10 flex flex-col items-center w-full max-w-5xl mt-20"
      >
        <div className="mb-8">
          <span className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-500">
            Software Engineering || Backend Developer
          </span>
        </div>

        <h1 className="text-[15vw] md:text-[160px] leading-[0.8] font-black text-black tracking-tighter text-center">
          LARI<span className="text-[#AAC83C]">.</span>N<span className="text-[#AAC83C]">.</span>
        </h1>

        <div className="mt-12 flex flex-col md:flex-row gap-8 items-center text-center md:text-left">
          <div className="max-w-sm">
            <p className="text-black font-medium leading-relaxed font-mono text-sm">
              Software Engineer at <span className="font-bold border-b-2 border-[#AAC83C]">Oracle Brazil</span>.
              Working with high-availability systems and supporting the migration of large clients from on-premises to the cloud.
            </p>
            <p className="mt-2 text-[10px] font-mono text-[#AAC83C] font-bold italic">
              Leading clients literally to the clouds
            </p>
          </div>

          <div className="h-[1px] w-12 bg-black hidden md:block" />

          <p className="text-slate-500 font-mono text-[10px] uppercase tracking-widest">
            Focus on Data Integrity <br />
            & Tax Compliance
          </p>
        </div>
      </motion.div>

      {/* --- 2. MANIFESTO SECTION --- */}
      <motion.section 
        variants={itemVariants}
        className="mt-40 w-full max-w-5xl border-t-2 border-black pt-12"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-4 text-[10px] font-black uppercase tracking-widest text-[#AAC83C]">
            01 // Engineering_Philosophy
          </div>

          <div className="md:col-span-8">
            <p className="text-black text-xl md:text-2xl font-bold leading-tight font-mono text-justify">
              I build backend systems with a strong focus on delivery quality. I embrace <span className="italic text">dynamic constancy</span>: grounding each technical decision in clear reasoning to create resilient, sustainable software.
            </p>
          </div>
        </div>
      </motion.section>

      {/* --- 3. DAFT PUNK MANTRA --- */}
      <motion.div 
        variants={itemVariants}
        whileInView={{ opacity: 1 }}
        className="w-full max-w-5xl mt-24 mb-24 flex justify-center"
      >
        <p className="text-[10px] md:text-xs font-mono text-slate-400 uppercase tracking-[1em] ml-[1em] text-center">
          Harder . Better . Faster . Stronger
        </p>
      </motion.div>

      {/* --- 4. SELECTED WORK SECTION --- */}
      <motion.section 
        id="works" 
        variants={itemVariants}
        className="w-full max-w-5xl"
      >
        <div className="flex justify-between items-end mb-16 border-b-2 border-black pb-4">
          <h2 className="text-2xl font-black text-black uppercase tracking-tighter">
            Relevant work
          </h2>
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
            Total_Projects: {projects.length}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </motion.section>

      {/* Footer Minimalista */}
      <motion.footer 
        id="connect" 
        variants={itemVariants}
        className="mt-40 w-full max-w-5xl border-t border-black/10 pt-8 pb-12 flex justify-between items-center text-[10px] font-mono text-slate-400 uppercase tracking-widest"
      >
        <div className="flex flex-col gap-1 text-left">
          <span className="text-black font-bold">© 2026 Larissa Nogueira</span>
          <span>São Paulo, BR</span>
        </div>

        <div className="flex gap-8">
          <a
            href="https://www.linkedin.com/in/larissanogue"
            target="_blank"
            rel="noopener noreferrer"
            className="text-black hover:text-[#ff0080] border-b border-transparent hover:border-[#ff0080] transition-all"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/nogueirarissa"
            target="_blank"
            rel="noopener noreferrer"
            className="text-black hover:text-[#ff0080] border-b border-transparent hover:border-[#ff0080] transition-all"
          >
            GitHub
          </a>
          <a
            href="mailto:larissa.nogueiradm@gmail.com"
            className="text-black hover:text-[#ff0080] border-b border-transparent hover:border-[#ff0080] transition-all"
          >
            Email
          </a>
        </div>
      </motion.footer>
    </motion.main>
  );
}