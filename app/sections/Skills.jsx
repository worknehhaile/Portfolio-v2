"use client";
import { motion } from "framer-motion";

const groups = [
  { name: "Frontend", skills: ["React", "Next.js", "JavaScript", "HTML", "CSS", "Tailwind CSS"] },
  { name: "Backend & APIs", skills: ["Node.js", "Express.js", "PHP", "Laravel", "REST APIs"] },
  { name: "Data", skills: ["MongoDB", "MySQL", "PostgreSQL", "Oracle PL/SQL"] },
  { name: "Infrastructure & tools", skills: ["Linux", "Docker", "Git", "GitHub", "Postman", "Apache JMeter", "Networking"] },
];
export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 border-y border-white/[.06] bg-[#0b1019]/70 py-24 md:py-28">
      <div className="section-wrap">
        <p className="section-kicker mb-4">Tools of the trade</p><h2 className="section-title">Technologies I work with</h2><p className="mt-4 max-w-xl leading-7 text-slate-500">A practical toolkit built through projects, professional experience, and continuous learning.</p>
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {groups.map((group,i)=><motion.div key={group.name} initial={{opacity:0,y:15}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}} className="panel rounded-2xl p-6 md:p-7">
            <div className="mb-5 flex items-center gap-3"><span className="text-xs font-bold text-[#8bafff]">0{i+1}</span><h3 className="font-semibold text-white">{group.name}</h3></div>
            <div className="flex flex-wrap gap-2">{group.skills.map(skill=><span key={skill} className="rounded-lg border border-white/[.08] bg-white/[.035] px-3 py-2 text-sm text-slate-300 transition hover:border-[#8bafff]/40 hover:text-white">{skill}</span>)}</div>
          </motion.div>)}
        </div>
      </div>
    </section>
  );
}
