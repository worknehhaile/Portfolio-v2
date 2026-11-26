"use client";
import { motion } from "framer-motion";
import { FaGraduationCap, FaLaptopCode, FaShieldAlt } from "react-icons/fa";

const highlights = [
  { icon: FaGraduationCap, title: "BSc in Information Technology", detail: "Mekelle Institute of Technology · GPA 3.89" },
  { icon: FaLaptopCode, title: "Information Systems", detail: "Junior Information Systems Officer · Commercial Bank of Ethiopia" },
  { icon: FaShieldAlt, title: "Security & Networking", detail: "CCNA certified · Google Cybersecurity Certificate" },
];
export default function About() {
  return (
    <section id="about" className="scroll-mt-24 border-y border-white/[.06] bg-[#0b1019]/70 py-24 md:py-28">
      <div className="section-wrap grid gap-12 md:grid-cols-[.8fr_1.2fr] md:gap-20">
        <div><p className="section-kicker mb-4">A little about me</p><h2 className="section-title">Curious by nature.<br/><span className="text-slate-500">Practical by design.</span></h2></div>
        <div>
          <p className="text-lg leading-8 text-slate-300">I&apos;m an IT graduate who enjoys understanding how technology works end to end — from the interfaces people use to the systems and infrastructure behind them.</p>
          <p className="mt-5 leading-8 text-slate-400">My experience spans software development and information systems in the banking environment. I&apos;m particularly interested in building dependable applications, improving system performance, and growing deeper into DevOps and cybersecurity.</p>
          <div className="mt-9 grid gap-3">
            {highlights.map(({icon:Icon,title,detail},i)=><motion.div key={title} initial={{opacity:0,x:12}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:i*.08}} className="panel flex items-start gap-4 rounded-2xl p-4 md:p-5">
              <span className="rounded-xl border border-[#8bafff]/20 bg-[#8bafff]/10 p-3 text-[#a9c4ff]"><Icon size={18}/></span>
              <div><h3 className="font-semibold text-slate-100">{title}</h3><p className="mt-1 text-sm leading-6 text-slate-500">{detail}</p></div>
            </motion.div>)}
          </div>
        </div>
      </div>
    </section>
  );
}
