import { FaGithub, FaLinkedin, FaArrowUp } from "react-icons/fa";
export default function Footer() {
  return (
    <footer className="border-t border-white/[.07] bg-[#070a10] py-9">
      <div className="section-wrap flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
        <div><p className="font-semibold text-slate-200">Workneh Haile <span className="text-[#8bafff]">.</span></p><p className="mt-1 text-xs text-slate-600">Software Developer · DevOps Enthusiast</p></div>
        <p className="text-xs text-slate-600">© {new Date().getFullYear()} Workneh Haile. All rights reserved.</p>
        <div className="flex items-center gap-5 text-slate-500"><a href="https://github.com/worknehhaile" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-white"><FaGithub/></a><a href="https://www.linkedin.com/in/worknehhaile" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-white"><FaLinkedin/></a><a href="#home" className="flex items-center gap-2 text-xs hover:text-white">Back to top <FaArrowUp/></a></div>
      </div>
    </footer>
  );
}
