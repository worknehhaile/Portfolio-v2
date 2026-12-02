"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaMapMarkerAlt, FaLinkedin, FaGithub, FaArrowRight } from "react-icons/fa";

export default function Contact() {
  const [form,setForm] = useState({name:"",email:"",message:""});
  const [loading,setLoading] = useState(false);
  const [notice,setNotice] = useState({type:"",text:""});
  useEffect(() => {
  if (notice.type !== "success") return;

  const timer = setTimeout(() => {
    setNotice({ type: "", text: "" });
  }, 5000);

  return () => clearTimeout(timer);
}, [notice]);
  const change = e => setForm(current=>({...current,[e.target.name]:e.target.value}));
  const submit = async e => {
    e.preventDefault();
    if (loading) return;
    setLoading(true); setNotice({type:"",text:""});
    try {
      const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;
      if (!endpoint) throw new Error("The contact service is not configured. Please email me directly.");
      const response = await fetch(endpoint, {
        method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(form)
      });
      const data = await response.json().catch(()=>({}));
      if (!response.ok) throw new Error(data.error || data.message || "Unable to send your message. Please try again.");
      setForm({name:"",email:"",message:""});
      setNotice({type:"success",text:"Message received! Thanks for reaching out. I've received your message and will get back to you as soon as possible."});
    } catch(error) {
      setNotice({type:"error",text:error.message || "Something went wrong. Please email me directly."});
    } finally { setLoading(false); }
  };
  return (
    <section id="contact" className="scroll-mt-24 py-24 md:py-28">
      <div className="section-wrap grid gap-12 md:grid-cols-[.9fr_1.1fr] md:gap-20">
        <div><p className="section-kicker mb-4">Get in touch</p><h2 className="section-title">Have a project<br/>or opportunity?</h2><p className="mt-6 max-w-md leading-7 text-slate-400">I&apos;m happy to connect about software development, technology projects, and opportunities to learn and contribute.</p>
          <div className="mt-9 space-y-5 text-sm text-slate-400">
            <a href="mailto:worknehhaile123@gmail.com" className="flex items-center gap-3 hover:text-white"><FaEnvelope className="text-[#8bafff]"/> worknehhaile123@gmail.com</a>
            <p className="flex items-center gap-3"><FaMapMarkerAlt className="text-[#8bafff]"/> Addis Ababa, Ethiopia</p>
            <div className="flex gap-4 pt-2"><a href="https://github.com/worknehhaile" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-white"><FaGithub size={19}/></a><a href="https://www.linkedin.com/in/worknehhaile" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-white"><FaLinkedin size={19}/></a></div>
          </div>
        </div>
        <motion.form initial={{opacity:0,y:15}} whileInView={{opacity:1,y:0}} viewport={{once:true}} onSubmit={submit} className="panel rounded-2xl p-6 md:p-8">
          <h3 className="mb-6 text-lg font-semibold">Send me a message</h3>
          <label className="mb-2 block text-xs font-medium text-slate-400" htmlFor="contact-name">Your name</label><input id="contact-name" name="name" value={form.name} onChange={change} required maxLength={100} placeholder="Name" className="mb-5 w-full rounded-xl border border-white/10 bg-[#080d16] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-[#8bafff]/60"/>
          <label className="mb-2 block text-xs font-medium text-slate-400" htmlFor="contact-email">Email address</label><input id="contact-email" type="email" name="email" value={form.email} onChange={change} required maxLength={254} placeholder="you@example.com" className="mb-5 w-full rounded-xl border border-white/10 bg-[#080d16] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-[#8bafff]/60"/>
          <label className="mb-2 block text-xs font-medium text-slate-400" htmlFor="contact-message">Message</label><textarea id="contact-message" name="message" value={form.message} onChange={change} required maxLength={5000} rows={5} placeholder="Tell me a little about what you have in mind..." className="mb-5 w-full resize-y rounded-xl border border-white/10 bg-[#080d16] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-[#8bafff]/60"/>
          {notice.text && <p role="status" className={`mb-4 rounded-lg border px-4 py-3 text-sm ${notice.type==="success"?"border-emerald-400/20 bg-emerald-400/5 text-emerald-300":"border-rose-400/20 bg-rose-400/5 text-rose-300"}`}>{notice.text}</p>}
          <button disabled={loading} className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#a9c4ff] px-5 py-4 text-sm font-bold text-[#08111f] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60">{loading?"Sending...": "Send message"} {!loading && <FaArrowRight/>}</button>
        </motion.form>
      </div>
    </section>
  );
}
