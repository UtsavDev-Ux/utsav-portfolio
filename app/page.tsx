"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  const skills = [
    "Java",
    "C / C++",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Tailwind CSS",
    "AI Integration",
  ];

  return (
    <main className="min-h-screen bg-[#f5f5f7] text-[#1d1d1f]">

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-black/5">
        <div className="max-w-7xl mx-auto px-8 h-16 flex justify-between items-center">

          <a href="#home" className="text-xl font-semibold tracking-tight">
            Utsav.
          </a>

          <div className="hidden md:flex gap-8 text-sm text-gray-600">
            <a href="#about" className="hover:text-black">About</a>
            <a href="#skills" className="hover:text-black">Skills</a>
            <a href="#projects" className="hover:text-black">Projects</a>
            <a href="#contact" className="hover:text-black">Contact</a>
          </div>

          <a
            href="#contact"
            className="bg-[#0071e3] text-white px-5 py-2 rounded-full text-sm hover:bg-[#0077ed]"
          >
            Let&apos;s Connect
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="min-h-[90vh] flex items-center justify-center px-6 py-20"
      >
        <div
          className={`max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center transition-all duration-1000 ${
            loaded
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <div>
            <p className="text-gray-500 text-lg mb-6">
              Computer Science Student · Developer · AI Enthusiast
            </p>

            <h1 className="text-6xl md:text-8xl font-semibold tracking-tight leading-tight">
              Hi, I&apos;m
              <br />
              <span className="text-[#0071e3]">Utsav.</span>
            </h1>

            <p className="text-gray-500 text-xl mt-8 leading-relaxed max-w-xl">
              I build intelligent systems, modern web applications,
              and digital experiences that make technology feel simple.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <a
                href="#projects"
                className="bg-[#0071e3] text-white px-7 py-4 rounded-full hover:bg-[#0077ed]"
              >
                Explore My Work ↗
              </a>

              <a
                href="/resume/Utsav-Resume.pdf"
                download
                className="border border-gray-300 px-7 py-4 rounded-full hover:bg-white"
              >
                Download Resume ↓
              </a>
            </div>

            <div className="flex gap-6 mt-10 text-gray-500 text-sm">
              <a
                href="https://github.com/UtsavDev-Ux"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0071e3]"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/utsav-dwivedi55/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0071e3]"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          {/* PROFILE PHOTO */}
          <div className="flex justify-center">
            <div className="relative w-72 h-72 md:w-[400px] md:h-[400px] rounded-[3rem] overflow-hidden bg-white shadow-2xl shadow-black/10">
              <img
                src="/images/utsav.jpg"
                alt="Utsav Dwivedi"
                className="w-full h-full object-cover hover:scale-105 transition duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-32 px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#0071e3] text-sm font-medium mb-6">
            ABOUT ME
          </p>

          <h2 className="text-4xl md:text-7xl font-semibold tracking-tight max-w-4xl leading-tight">
            Curious by nature.
            <span className="text-gray-400">
              {" "}Building for the future.
            </span>
          </h2>

          <p className="text-gray-500 text-xl leading-relaxed max-w-3xl mt-10">
            I&apos;m a Computer Science student at KIIT with a passion for
            software engineering, artificial intelligence, and solving
            real-world problems through technology.
            I&apos;m currently building Thekedar AI and exploring ideas
            that combine intelligent systems with modern web experiences.
          </p>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="py-32 px-8">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#0071e3] text-sm font-medium mb-6">
            WHAT I WORK WITH
          </p>

          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight mb-16">
            Tools of my craft.
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {skills.map((skill) => (
              <div
                key={skill}
                className="bg-white rounded-3xl p-8 text-center text-lg font-medium hover:shadow-lg transition duration-300"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-32 px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#0071e3] text-sm font-medium mb-6">
            SELECTED PROJECTS
          </p>

          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight mb-16">
            Things I&apos;m building.
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            {/* THEKEDAR AI */}
            <div className="bg-[#f5f5f7] rounded-[2rem] p-10 hover:shadow-xl transition duration-500">
              <p className="text-gray-500 text-sm mb-5">
                AI / SOFTWARE
              </p>

              <h3 className="text-4xl font-semibold tracking-tight">
                Thekedar AI
              </h3>

              <p className="text-gray-500 text-lg mt-6 leading-relaxed">
                An AI orchestration platform bringing multiple AI models
                together in one modern interface.
              </p>

              <p className="text-[#0071e3] mt-8">
                Next.js · TypeScript · AI APIs
              </p>

              <a
                href="https://github.com/UtsavDev-Ux/Thekedar"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-8 text-[#0071e3] hover:underline"
              >
                View on GitHub ↗
              </a>
            </div>

            {/* PORTFOLIO */}
            <div className="bg-[#f5f5f7] rounded-[2rem] p-10 hover:shadow-xl transition duration-500">
              <p className="text-gray-500 text-sm mb-5">
                WEB DEVELOPMENT
              </p>

              <h3 className="text-4xl font-semibold tracking-tight">
                Personal Portfolio
              </h3>

              <p className="text-gray-500 text-lg mt-6 leading-relaxed">
                A minimal and modern portfolio showcasing my journey,
                technical skills, projects, and passion for technology.
              </p>

              <p className="text-[#0071e3] mt-8">
                Next.js · Tailwind CSS
              </p>

              <span className="inline-block mt-8 text-gray-500">
                Currently exploring
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-32 px-8 text-center">
        <p className="text-[#0071e3] text-sm font-medium mb-6">
          GET IN TOUCH
        </p>

        <h2 className="text-5xl md:text-8xl font-semibold tracking-tight">
          Let&apos;s make
          <br />
          <span className="text-gray-400">something great.</span>
        </h2>

        <p className="text-gray-500 text-xl mt-8">
          Have an idea, project, or opportunity? Let&apos;s connect.
        </p>

        <a
          href="mailto:dvivediutsav@gmail.com"
          className="inline-block mt-10 bg-[#0071e3] text-white px-8 py-4 rounded-full hover:bg-[#0077ed]"
        >
          Say Hello ↗
        </a>

        <div className="flex justify-center gap-8 mt-12 text-gray-500">
          <a
            href="https://github.com/UtsavDev-Ux"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#0071e3]"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/utsav-dwivedi55/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#0071e3]"
          >
            LinkedIn
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-black/10 py-8 px-8">
        <div className="max-w-6xl mx-auto flex justify-between text-sm text-gray-500">
          <p>© 2026 Utsav Dwivedi</p>
          <p>Designed with care.</p>
        </div>
      </footer>
    </main>
  );
}