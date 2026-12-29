// Ye component exact resume skills ko clickable zigzag timeline me dikhata hai.
"use client";

import { useState } from "react";
import { Code2, Cpu, Database, Globe2, Infinity as InfinityIcon, Sparkles } from "lucide-react";

const categories = [
  { title: "Programming Languages", icon: Code2, skills: ["Java", "Python", "SQL", "JavaScript"] },
  { title: "Databases", icon: Database, skills: ["MySQL", "SQLServer", "MongoDB"] },
  { title: "Networking", icon: Globe2, skills: ["TCP/IP", "DNS", "HTTP/HTTPS", "REST APIs"] },
  { title: "DevOps & CI/CD", icon: InfinityIcon, skills: ["Docker", "Git", "GitHub Actions"] },
  { title: "Core Computer Science", icon: Cpu, skills: ["DSA", "OOP", "DBMS", "Operating Systems", "Debugging"] },
  { title: "AI & ML", icon: Sparkles, skills: ["LLMs", "RAG"] },
];
export default function Skills() {
  const [touchOpenCategory, setTouchOpenCategory] = useState(null);

  const toggleTouchCategory = (index) => {
    if (!window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
    setTouchOpenCategory((current) => (current === index ? null : index));
  };

  return (
    <section id="skills" className="section-shell content-section stage-content skills-stage">
      <div className="stage-kicker">03 / SKILLS</div>
      <h2>Skills &amp; <span>tools.</span></h2>
      <div className="skills-timeline">
        <svg className="skills-zigzag-line" viewBox="0 0 100 600" preserveAspectRatio="none" aria-hidden="true">
          <path className="skills-zigzag-desktop" d="M 18 50 L 82 150 L 18 250 L 82 350 L 18 450 L 82 550" />
          <path className="skills-zigzag-mobile" d="M 35 50 L 65 150 L 35 250 L 65 350 L 35 450 L 65 550" />
        </svg>
        {categories.map(({ title, icon: Icon, skills }, index) => {
          const isTouchOpen = touchOpenCategory === index;
          const side = index % 2 === 0 ? "left" : "right";
          return (
            <div className={`skills-timeline-row is-${side}${isTouchOpen ? " is-open" : ""}`} key={title}>
              <div className="skills-row-content">
                <button
                  type="button"
                  className={`skills-category-trigger${isTouchOpen ? " is-touch-open" : ""}`}
                  aria-expanded={isTouchOpen}
                  onClick={() => toggleTouchCategory(index)}
                >
                  <span className="skills-icon-circle" aria-hidden="true"><Icon size={36} strokeWidth={2.8} /></span>
                  <span className="skills-category-title">{title}</span>
                </button>
                <div className={`skills-list-wrap${isTouchOpen ? " is-touch-open" : ""}`}>
                  <div className="skills-tags">
                    {skills.map((skill) => <span className="skills-tag" key={skill}>{skill}</span>)}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
