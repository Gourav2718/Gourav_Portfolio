// Displays six metro lines with all skill stations visible.
"use client";

import { useState } from "react";
import { Braces, Coffee, Database, Leaf, Server } from "lucide-react";

const categories = [
  { title: "Programming Languages", skills: ["Java", "Python", "SQL", "JavaScript"] },
  { title: "Databases", skills: ["MySQL", "SQLServer", "MongoDB"] },
  { title: "Networking", skills: ["TCP/IP", "DNS", "HTTP/HTTPS", "REST APIs"] },
  { title: "DevOps and CI/CD", skills: ["Docker", "Git", "GitHub Actions"] },
  { title: "Core Computer Science", skills: ["DSA", "OOP", "DBMS", "Operating Systems", "Debugging"] },
  { title: "AI and ML", skills: ["LLMs", "RAG"] },
];

const symbols = {
  Java: Coffee,
  SQL: Database,
  MySQL: Database,
  SQLServer: Server,
  MongoDB: Leaf,
  "GitHub Actions": Braces,
};

function SkillSymbol({ name }) {
  if (name === "JavaScript") return <span className="skill-symbol skill-symbol-text" aria-hidden="true">JS</span>;
  if (name === "Python") return (
    <svg className="skill-symbol" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2c-5 0-5 2-5 5v2h6v2H5c-4 0-4 8 0 8h2v-4c0-3 2-4 5-4h4c3 0 3-2 3-5s-2-4-7-4Z" />
      <path d="M17 8h2c4 0 4 8 0 8h-5v2h3v2c0 3-2 3-5 3s-5-1-5-4v-2" />
      <circle cx="10" cy="5" r="1" />
    </svg>
  );
  if (name === "Git") return (
    <svg className="skill-symbol" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M12 2 22 12 12 22 2 12Z M8 8l8 8 M12 12v6" />
      <circle cx="8" cy="8" r="1.4" /><circle cx="16" cy="16" r="1.4" />
    </svg>
  );
  if (name === "Docker") return (
    <svg className="skill-symbol" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 13h15c2 0 3-1 4-3 2 3 0 8-6 9H8c-3 0-5-2-6-6Z" />
      <path d="M5 10h3v3H5z M9 10h3v3H9z M13 10h3v3h-3z M9 6h3v4H9z M13 6h3v4h-3z" />
    </svg>
  );
  const Symbol = symbols[name];
  return Symbol ? <Symbol className="skill-symbol" strokeWidth={1.8} aria-hidden="true" /> : null;
}

export default function Skills() {
  const [selectedLine, setSelectedLine] = useState(null);

  return (
    <section id="skills" className="section-shell content-section stage-content skills-stage metro-stage">
      <h2>Skills &amp; <span>tools.</span></h2>
      <div className="metro-map">
        {categories.map(({ title, skills }, index) => (
          <div className={`metro-line${selectedLine === index ? " is-selected" : ""}`} key={title}>
            <button className="metro-title" type="button" aria-pressed={selectedLine === index}
              onClick={() => setSelectedLine((current) => current === index ? null : index)}>
              <span className="metro-number">{index + 1}</span><span>{title}</span>
            </button>
            <ul className="metro-track" style={{ "--stations": skills.length }}>
              {skills.map((skill) => (
                <li className="metro-station" key={skill}>
                  <span className="metro-stop" aria-hidden="true" />
                  <span className="metro-label"><SkillSymbol name={skill} /><span>{skill}</span></span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
