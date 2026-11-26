"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";

const links = [
  ["About", "about"], ["Experience", "experience"], ["Skills", "skills"],
  ["Projects", "projects"], ["Credentials", "credentials"], ["Contact", "contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-white/10 bg-[#0b111c]/85 px-5 py-3 shadow-2xl shadow-black/20 backdrop-blur-xl md:px-7">
        <a href="#home" aria-label="Workneh Haile home" className="focus-ring text-lg font-bold tracking-tight">
          <span className="text-[#8bafff]">W</span>H<span className="text-[#7b8799]">.</span>
        </a>
        <div className="hidden items-center gap-7 md:flex">
          {links.map(([label, id]) => <a key={id} href={`#${id}`} className="focus-ring text-sm text-slate-400 transition hover:text-white">{label}</a>)}
          <a href="#contact" className="rounded-xl border border-[#8bafff]/40 bg-[#8bafff]/10 px-4 py-2 text-sm font-semibold text-[#c3d5ff] transition hover:bg-[#8bafff]/20">Let&apos;s talk <span aria-hidden>↗</span></a>
        </div>
        <button type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={() => setOpen(!open)} className="focus-ring rounded-lg p-2 text-xl text-slate-200 md:hidden">
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </nav>
      <AnimatePresence>
        {open && <motion.div initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white/10 bg-[#0b111c]/95 p-3 shadow-xl backdrop-blur-xl md:hidden">
          {links.map(([label,id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-white/5 hover:text-white">{label}</a>)}
          <a href="#contact" onClick={() => setOpen(false)} className="mt-2 block rounded-xl bg-[#8bafff] px-4 py-3 text-center text-sm font-semibold text-[#07101f]">Let&apos;s talk</a>
        </motion.div>}
      </AnimatePresence>
    </header>
  );
}
