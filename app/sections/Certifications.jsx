"use client";
import { motion } from "framer-motion";
import { FaNetworkWired, FaShieldAlt, FaTasks } from "react-icons/fa";

const items = [
  { icon: FaNetworkWired, name: "Cisco Certified Network Associate (CCNA)", issuer: "Cisco", note: "Networking fundamentals and infrastructure" },
  { icon: FaShieldAlt, name: "Google Cybersecurity Certificate", issuer: "Google · Coursera", note: "Security foundations, Linux, SQL, detection, and response" },
  { icon: FaTasks, name: "Google Project Management Certificate", issuer: "Google · Coursera", note: "Project planning, execution, and team collaboration" },
];
export default function Certifications() {
  return (
    <section id="credentials" className="scroll-mt-24 border-y border-white/[.06] bg-[#0b1019]/70 py-24 md:py-28">
      <div className="section-wrap">
        <p className="section-kicker mb-4">Continuous learning</p><h2 className="section-title">Certifications &amp; credentials</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {items.map(({icon:Icon,name,issuer,note},i)=><motion.div key={name} initial={{opacity:0,y:14}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}} className="panel rounded-2xl p-6">
            <span className="mb-6 inline-flex rounded-xl border border-[#8bafff]/20 bg-[#8bafff]/10 p-3 text-[#a9c4ff]"><Icon size={20}/></span><h3 className="font-semibold leading-6 text-slate-100">{name}</h3><p className="mt-2 text-xs font-semibold uppercase tracking-wider text-[#8bafff]">{issuer}</p><p className="mt-4 text-sm leading-6 text-slate-500">{note}</p>
          </motion.div>)}
        </div>
      </div>
    </section>
  );
}
