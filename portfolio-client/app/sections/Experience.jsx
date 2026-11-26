"use client";
import { motion } from "framer-motion";

const roles = [
  { period: "Current", role: "Junior Information Systems Officer", org: "Commercial Bank of Ethiopia", detail: "Working with banking information systems, system administration, software testing, and integrations. Experience includes performance testing with Apache JMeter and Oracle PL/SQL work in an internet banking environment." },
  { period: "Earlier experience", role: "Software Developer", org: "ERP Software Company", detail: "Contributed to software development tasks in an ERP environment, gaining practical experience with application workflows and team-based delivery." },
];
export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-24 md:py-28">
      <div className="section-wrap">
        <p className="section-kicker mb-4">Professional journey</p>
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end"><h2 className="section-title">Experience &amp; learning</h2><p className="max-w-md text-sm leading-7 text-slate-500">A growing career at the intersection of software, information systems, and technology operations.</p></div>
        <div className="relative ml-2 border-l border-white/10 pl-7 md:ml-4 md:pl-10">
          {roles.map((item,i)=><motion.article key={item.role} initial={{opacity:0,y:15}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.12}} className="relative pb-10 last:pb-0">
            <span className="absolute -left-[2.18rem] top-1.5 h-3 w-3 rounded-full border-2 border-[#8bafff] bg-[#0b1019] shadow-[0_0_15px_rgba(139,175,255,.5)] md:-left-[2.68rem]"/>
            <p className="section-kicker mb-2">{item.period}</p><div className="panel rounded-2xl p-6 md:p-7">
              <h3 className="text-xl font-semibold text-white">{item.role}</h3><p className="mt-1 text-sm font-medium text-[#a9c4ff]">{item.org}</p><p className="mt-4 max-w-3xl text-sm leading-7 text-slate-400">{item.detail}</p>
            </div>
          </motion.article>)}
        </div>
      </div>
    </section>
  );
}
