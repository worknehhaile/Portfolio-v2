"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaImages } from "react-icons/fa";

const projects = [
  { title: "EQUB Management System", type: "Full-stack application", description: "A digital platform designed to support traditional Ethiopian savings groups through member management, round tracking, and improved financial transparency.", tech: ["Next.js", "Node.js", "Express.js", "MongoDB"], github: "https://github.com/worknehhaile/EQUB-Updated", screenshots: ["/dashboard.png", "/rounds.png", "/login.png", "/payment.png"] },
  { title: "Smart Student ID Verification", type: "Web application", description: "A QR-based identity verification project intended to make student identity checks more efficient and reduce manual verification steps.", tech: ["JavaScript", "QR Code"], github: "https://github.com/worknehhaile/Smart-Student-ID-Verification" },
  { title: "Personal Portfolio", type: "Personal project", description: "A responsive portfolio built with Next.js to present professional experience, technical skills, and selected projects.", tech: ["Next.js", "React", "Tailwind CSS"], github: "https://github.com/worknehhaile/Portfolio-v2", demo: "https://workneh-portfolio.vercel.app/" },
];
export default function Projects() {
  const [gallery, setGallery] = useState(null);
  return (
    <section id="projects" className="scroll-mt-24 py-24 md:py-28">
      <div className="section-wrap">
        <p className="section-kicker mb-4">Selected work</p><div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end"><h2 className="section-title">Projects that make<br/>ideas tangible.</h2><p className="max-w-sm text-sm leading-7 text-slate-500">A selection of applications and experiments that reflect what I enjoy building.</p></div>
        <div className="grid gap-5 lg:grid-cols-3">
          {projects.map((project,i)=><motion.article key={project.title} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.1}} whileHover={{y:-5}} className="panel flex flex-col rounded-2xl p-6 md:p-7">
            <div className="mb-7 flex items-center justify-between"><span className="text-xs font-bold tracking-[.15em] text-[#8bafff]">PROJECT 0{i+1}</span><span className="text-xs text-slate-600">{project.type}</span></div>
            <h3 className="text-xl font-semibold text-white">{project.title}</h3><p className="mt-4 flex-1 text-sm leading-7 text-slate-400">{project.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">{project.tech.map(t=><span key={t} className="rounded-md bg-white/[.05] px-2.5 py-1.5 text-xs text-slate-400">{t}</span>)}</div>
            <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-white/[.07] pt-5">
              {project.screenshots && <button onClick={()=>setGallery(project.screenshots)} className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white"><FaImages/> Screenshots</button>}
              <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white"><FaGithub/> Source <FaExternalLinkAlt size={10}/></a>
              {project.demo && <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white">Live <FaExternalLinkAlt size={10}/></a>}
            </div>
          </motion.article>)}
        </div>
      </div>
      {gallery && <div role="dialog" aria-modal="true" aria-label="Project screenshots" onClick={()=>setGallery(null)} className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm">
        <div onClick={e=>e.stopPropagation()} className="max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-white/10 bg-[#101622] p-5 md:p-7">
          <div className="mb-5 flex items-center justify-between"><h3 className="text-lg font-semibold">EQUB Management System</h3><button onClick={()=>setGallery(null)} aria-label="Close screenshots" className="rounded-lg px-3 py-2 text-slate-300 hover:bg-white/10">✕</button></div>
          <div className="grid gap-4 md:grid-cols-2">{gallery.map(src=><img key={src} src={src} alt="EQUB application screenshot" className="h-auto w-full rounded-xl border border-white/10"/> )}</div>
        </div>
      </div>}
    </section>
  );
}
