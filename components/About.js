// Ye file exact About copy aur career stats ko pinned About stage me dikhati hai.
export default function About() {
  const stats = [
    { value: "8.34 / 10", label: "B.E. Computer Engineering CGPA" },
    { value: "EY GDS", label: "MERN Stack Internship, 2025" },
    { value: "3 Projects", label: "SwadShare, VideoRAG, CivicConnect" },
    { value: "Immediate Joiner", label: "Open to Software Engineer roles" },
  ];

  return (
    <section id="about" className="section-shell content-section stage-content about-stage about-detail-stage">
      <div className="about-content-card">
        <span className="about-label">ABOUT ME</span>
        <h2>I build full-stack products, and AI on top of them.</h2>
        <div className="about-paragraphs">
          <p>I&apos;m <strong>Gourav Mahajan</strong>, a Computer Engineering graduate (2026) and an Immediate Joiner looking for a Software Engineer role.</p>
          <p>I build complete web applications end-to-end — from RESTful APIs and database design to the final user interface. My core stack is Java, JavaScript, React, Next.js, Node.js, and Express, with MySQL and MongoDB on the database side.</p>
          <p>During my <strong>EY GDS</strong> - AICTE Internship, I independently built <strong>SwadShare</strong>, a recipe sharing platform where users can share recipes with images and ingredients, and save them to their profiles.</p>
          <p>Beyond full-stack, I work on AI systems. I built <strong>VideoRAG</strong>, an AI-powered system for video transcription and question answering using Whisper, LLaMA, ChromaDB, and FastAPI, and <strong>CivicConnect</strong>, a smart civic complaint platform with Citizen, Contractor, Officer, and Admin roles, priority-based escalation, and automatic contractor assignment.</p>
          <p>Strong in DSA, OOP, DBMS, and Operating Systems, with hands-on experience in Python for machine learning using TensorFlow and Scikit-learn.</p>
        </div>
        <div className="about-stats">{stats.map((stat) => <article className="about-stat" key={stat.value}><strong>{stat.value}</strong><span>{stat.label}</span></article>)}</div>
      </div>
    </section>
  );
}
