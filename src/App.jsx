/*
Personal Portfolio - Single-file React component (TailwindCSS)

How to use:
1. Create a new React app (Vite or Create React App). Example with Vite:
   npm create vite@latest my-portfolio -- --template react
   cd my-portfolio
2. Install dependencies (optional but recommended):
   npm install framer-motion lucide-react
3. Make sure TailwindCSS is set up (https://tailwindcss.com/docs/guides/vite)
4. Replace App.jsx with this file's content, and adjust imports.
5. Build and deploy to GitHub Pages, Netlify or Vercel.

Notes:
- This component uses Tailwind CSS classes. If you don't have Tailwind, either add it or convert classes to your preferred CSS.
- Replace placeholder text, images, and links with your content.
*/

import React, { useState, useEffect } from "react";
import { Sun, Moon, Mail, Github, Linkedin } from "lucide-react";
import { motion } from "framer-motion";

export default function Portfolio() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (dark) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [dark]);

  const projects = [
    {
      title: "Fintech based projects",
      desc: "Sleek UI + API integration. Automation-ready test harness included.",
      tech: ["React", "Node", "Selenium"],
      link: "#",
    },
    {
      title: "Commission Dashboard",
      desc: "Reports, validation and role-based access for insurance commissions.",
      tech: ["React", "MySQL", "Express"],
      link: "#",
    },
    {
      title: "US Healthcare projects",
      desc: "Reusable QA utilities and test data generators.",
      tech: ["JS", "NPM"],
      link: "#",
    },
    {
      title: "AI Based projects",
      desc: "Reusable QA utilities and test data generators.",
      tech: ["JS", "NPM"],
      link: "#",
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <header className="max-w-4xl mx-auto p-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Er. Madhu Jha</h1>
          <p className="text-sm opacity-80">QA Lead · Automation Engineer · Manual Engineer · Open-source</p>
        </div>

        <div className="flex items-center gap-3">
          <a href="#contact" className="hidden md:inline-block px-4 py-2 border rounded-md">Contact</a>
          <button
            onClick={() => setDark(!dark)}
            aria-label="Toggle theme"
            className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 pb-16">
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center mt-6">
          <div className="md:col-span-2">
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-4xl font-extrabold"
            >
              Hi — I'm Madhu Jha. I build reliable software and automated test suites.
            </motion.h2>

            <p className="mt-4 text-lg opacity-85">
              QA lead with 6+ years of experience in manual & automation testing, Selenium, API testing,
              and production-grade testing frameworks. I help teams ship stable releases faster.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="px-4 py-2 bg-gray-800 text-white rounded-md hover:opacity-90"
              >
                View Projects
              </a>
              <a
                href="/resume.pdf"
                download
                className="px-4 py-2 border rounded-md"
              >
                Download Resume
              </a>
            </div>

            <div className="mt-6 flex items-center gap-7">
              <a href="#" aria-label="Github" title="GitHub"><Github size={18} /></a>
              <a href="#" aria-label="LinkedIn" title="LinkedIn"><Linkedin size={18} /></a>
              <a href="mailto:you@example.com" aria-label="Email" title="Email"><Mail size={18} /></a>
            </div>
          </div>

          <div className="mx-auto">
            <div className="w-40 h-40 md:w-48 md:h-48 rounded-xl overflow-hidden border-2 border-gray-200 dark:border-gray-700">
              {/* Replace this with your headshot or an SVG */}
              <img
                alt="Your headshot"
                src="D:\1517831063635.jpg"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        <section id="projects" className="mt-12">
          <h3 className="text-2xl font-bold">Selected Projects</h3>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((p, i) => (
              <motion.a
                key={i}
                href={p.link}
                className="block p-4 border rounded-xl hover:shadow-lg transition-shadow bg-white dark:bg-gray-800"
                whileHover={{ y: -4 }}
              >
                <h4 className="font-semibold">{p.title}</h4>
                <p className="mt-2 text-sm opacity-80">{p.desc}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span key={t} className="text-xs px-2 py-1 border rounded-full">{t}</span>
                  ))}
                </div>
              </motion.a>
            ))}
          </div>
        </section>

        <section id="skills" className="mt-12">
  <h3 className="text-2xl font-bold">Skills & Tools</h3>
  <div className="mt-4 flex flex-wrap gap-3">
    {[
      "Test Automation",
      "Manual and Automation Testing",
      "Selenium",
      "API Testing",
      "Postman",
      "JMeter",
      "Java",
      "JavaScript",
      "CI/CD",
      "Git",
    ].map((s) => (
      <span
        key={s}
        className="px-3 py-1 border rounded-full text-sm bg-gray-100 dark:bg-gray-800"
      >
        {s}
      </span>
    ))}
  </div>
</section>


        <section id="contact" className="mt-12">
          <h3 className="text-2xl font-bold">Contact</h3>
          <p className="mt-2">I'm open to remote QA roles and freelancing. Email me at <a className="underline" href="mailto:you@example.com">madhujhaqa@gmail.com</a>.</p>

          <form className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
            <input className="p-3 border rounded-md" placeholder="Madhu Jha" />
            <input className="p-3 border rounded-md" placeholder="madhujhaqa@gmail.com" />
            <input className="p-3 border rounded-md md:col-span-2" placeholder="Subject" />
            <textarea className="p-3 border rounded-md md:col-span-2" rows={6} placeholder="Message"></textarea>
            <button type="button" className="px-4 py-2 bg-gray-800 text-white rounded-md md:col-span-2">Send</button>
          </form>
        </section>

        <footer className="mt-16 border-t pt-6 text-sm text-center opacity-80">
          © {new Date().getFullYear()} Madhu Jha — Built with React + Tailwind
        </footer>
      </main>
    </div>
  );
}
