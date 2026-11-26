
"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  FaArrowDown,
  FaArrowRight,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[820px] items-center overflow-hidden px-5 pb-20 pt-36 md:min-h-screen"
    >
      <div className="soft-grid pointer-events-none absolute inset-0" />

      <div className="pointer-events-none absolute -right-40 top-28 h-[30rem] w-[30rem] rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="section-wrap relative grid items-center gap-14 md:grid-cols-[1.25fr_.75fr]">

        {/* LEFT CONTENT */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-4 py-2 text-xs font-medium tracking-wide text-emerald-300"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" />
            SOFTWARE DEVELOPER · DEVOPS ENTHUSIAST
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="section-kicker mb-4"
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.7 }}
            className="max-w-3xl text-5xl font-bold leading-[1.04] tracking-[-.055em] sm:text-6xl lg:text-7xl"
          >
            Workneh{" "}
            <span className="bg-gradient-to-r from-[#a9c4ff] via-[#8bafff] to-[#70d7c6] bg-clip-text text-transparent">
              Haile.
            </span>

            <span className="mt-4 block text-3xl font-medium leading-tight tracking-[-.04em] text-slate-300 sm:text-4xl">
              I build software that solves real problems.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="mt-7 max-w-2xl text-base leading-8 text-slate-400 md:text-lg"
          >
            Information Technology graduate working across software development
            and information systems, with a growing focus on DevOps,
            infrastructure, networking, and cybersecurity.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.48 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <a
              href="#projects"
              className="focus-ring inline-flex items-center gap-3 rounded-xl bg-[#a9c4ff] px-6 py-3.5 text-sm font-bold text-[#08111f] transition hover:-translate-y-0.5 hover:bg-white"
            >
              Explore my work <FaArrowRight />
            </a>

            <a
              href="/workneh-cv.pdf"
              target="_blank"
              rel="noreferrer"
              className="focus-ring rounded-xl border border-white/15 px-6 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-white/40 hover:bg-white/5"
            >
              View résumé
            </a>
          </motion.div>

          <div className="mt-10 flex items-center gap-5 text-slate-500">
            <a
              aria-label="GitHub profile"
              href="https://github.com/worknehhaile"
              target="_blank"
              rel="noreferrer"
              className="focus-ring transition hover:text-white"
            >
              <FaGithub size={19} />
            </a>

            <a
              aria-label="LinkedIn profile"
              href="https://www.linkedin.com/in/worknehhaile"
              target="_blank"
              rel="noreferrer"
              className="focus-ring transition hover:text-white"
            >
              <FaLinkedin size={19} />
            </a>

            <span className="h-px w-12 bg-white/15" />

            <span className="text-xs tracking-wider text-slate-500">
              ADDIS ABABA, ETHIOPIA
            </span>
          </div>
        </div>

        {/* RIGHT PROFILE IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.25, duration: 0.7 }}
          className="relative mx-auto w-full max-w-[370px]"
        >
          {/* Animated decorative frames */}
          <div className="absolute -inset-5 rotate-6 rounded-[2.5rem] border border-[#8bafff]/15" />

          <div className="absolute -inset-2 -rotate-3 rounded-[2.2rem] border border-white/10" />

          {/* Profile card */}
          <div className="panel relative aspect-[4/5] overflow-hidden rounded-[2rem]">

            <Image
              src="/images/profile.jpg"
              alt="Workneh Haile - Software Developer"
              fill
              priority
              sizes="(max-width: 768px) 85vw, 370px"
              className="object-cover object-center"
            />

            {/* Image lighting */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080d17]/90 via-transparent to-[#8bafff]/10" />

            {/* Profile information */}
            <div className="absolute bottom-7 left-6 right-6 rounded-2xl border border-white/10 bg-[#080d17]/80 p-4 backdrop-blur-xl">
              <p className="text-xs uppercase tracking-[.18em] text-slate-500">
                Current focus
              </p>

              <p className="mt-1 font-semibold text-slate-100">
                Software · Systems · Cloud
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="focus-ring absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs tracking-widest text-slate-500 md:flex"
      >
        SCROLL TO EXPLORE <FaArrowDown />
      </a>
    </section>
  );
}
