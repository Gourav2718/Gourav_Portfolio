// ============================================
// Ye file portfolio ki personal details aur project data rakhti hai.
// ============================================
export const profile = {
  name: "Gourav Mahajan",
  role: "Aspiring Software Engineer",
  location: "Pune, India",
  tagline: "I build thoughtful web projects and keep learning by shipping.",
  about: "Write 2-3 lines about yourself here.",

  socials: {
    github: "https://github.com/Gourav2718",
    linkedin: "https://www.linkedin.com/in/gourav-mahajan-024632248/",
    instagram: "https://instagram.com/g.o.u.r.a.v.27",
  },
  skills: {
    languages: ["Java", "JavaScript"],
    frontend: ["React", "Next.js", "Tailwind CSS", "HTML", "CSS"],
    backend: ["Node.js", "Express", "MongoDB"],
    fundamentals: ["DSA", "HashMap", "Greedy", "DP", "Sliding Window", "Cloud Basics"],
  },
  projects: [
    {
      name: "SwadShare",
      description: "Recipe sharing platform built with MERN stack.",
      link: "", // yaha apne project ki link dalo
      tech: ["MongoDB", "Express", "React", "Node.js"],
    },
    {
      name: "Gen AI Project",
      description: "Yaha apne Gen AI project ke baare me likho.",
      link: "",
      tech: ["Generative AI", "Next.js"],
    },
  ],
};
