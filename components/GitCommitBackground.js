// Draws Git branches, commits, and scroll-linked progress lighting.
"use client";

import { useEffect, useRef, useState } from "react";

const commits = [
  { name: "START", message: "commit: start", x: 65, y: 470, labelX: 82, labelY: 492 },
  { name: "ABOUT", message: "commit: about", x: 265, y: 235, labelX: 282, labelY: 225 },
  { name: "EXPERIENCE", message: "commit: experience", x: 425, y: 370, labelX: 442, labelY: 352 },
  { name: "SKILLS", message: "commit: skills", x: 500, y: 440, labelX: 517, labelY: 463 },
  { name: "PROJECTS", message: "commit: projects", x: 735, y: 205, labelX: 752, labelY: 195 },
  { name: "CONTACT", message: "commit: contact", x: 935, y: 425, labelX: 920, labelY: 450, anchor: "end" },
];

const mainRoute = "M65 470 H145 V405 H205 V300 H265 V235 H350 V300 H425 V370 H465 V440 H500 H575 V370 H650 V275 H705 V205 H735 H825 V275 H875 V350 H915 V425 H935";

export default function GitCommitBackground() {
  const routeRef = useRef(null);
  const progressRef = useRef(null);
  const lightRef = useRef(null);
  const [activeCommit, setActiveCommit] = useState(0);
  const currentCommitRef = useRef(-1);

  useEffect(() => {
    const route = routeRef.current;
    const progressRoute = progressRef.current;
    const light = lightRef.current;
    if (!route || !progressRoute || !light) return;
    const length = route.getTotalLength();
    progressRoute.style.strokeDasharray = `${length}`;
    const update = (event) => {
      const progress = Math.max(0, Math.min(1, event.detail?.progress || 0));
      progressRoute.style.strokeDashoffset = `${length * (1 - progress)}`;
      const point = route.getPointAtLength(length * progress);
      light.setAttribute("cx", `${point.x}`);
      light.setAttribute("cy", `${point.y}`);
      const nextCommit = Math.min(commits.length - 1, Math.round(progress * (commits.length - 1)));
      if (nextCommit !== currentCommitRef.current) {
        currentCommitRef.current = nextCommit;
        setActiveCommit(nextCommit);
      }
    };
    window.addEventListener("portfolio-stage-progress", update);
    update({ detail: { progress: 0 } });
    return () => window.removeEventListener("portfolio-stage-progress", update);
  }, []);

  return (
    <div className="git-graph-background" aria-hidden="true">
      <svg className="git-graph-svg" viewBox="0 0 1000 600" preserveAspectRatio="none">
        <path className="git-branch git-branch-main" d={mainRoute} />
        <path className="git-branch git-branch-side" d="M145 405 V135 H355 V215 H405 V340" />
        <path className="git-branch git-branch-side branch-lower" d="M465 440 V530 H690 V410 H825 V275" />
        <path className="git-branch git-branch-side branch-cross" d="M350 300 H535 V225 H650" />
        <path ref={routeRef} className="git-route-measure" d={mainRoute} />
        <path ref={progressRef} className="git-route-progress" d={mainRoute} />
        {commits.map((commit, index) => <g className={`git-commit ${activeCommit === index ? "active" : ""}`} key={commit.name}>
          <circle className="commit-halo" cx={commit.x} cy={commit.y} r={activeCommit === index ? 17 : 9} />
          <circle className="commit-ring" cx={commit.x} cy={commit.y} r={activeCommit === index ? 8 : 5} />
          <circle className="commit-core" cx={commit.x} cy={commit.y} r="2.2" />
          <text className="commit-name" x={commit.labelX} y={commit.labelY} textAnchor={commit.anchor || "start"}>{commit.name}</text>
          <text className="commit-message" x={commit.labelX} y={commit.labelY + 14} textAnchor={commit.anchor || "start"}>{commit.message}</text>
        </g>)}
        <circle ref={lightRef} className="git-moving-light" r="5" cx="65" cy="470" />
      </svg>
    </div>
  );
}
