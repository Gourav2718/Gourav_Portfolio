// Ye SVG circuit path par packet ko pinned scroll progress se chalata hai.
"use client";

import { useEffect, useRef, useState } from "react";

const nodeNames = ["START", "ABOUT", "SKILLS", "PROJECTS", "CONTACT"];
const nodePoints = [[50, 70], [275, 95], [500, 105], [725, 95], [950, 70]];

export default function DataPacketPath() {
  const pathRef = useRef(null);
  const packetRef = useRef(null);
  const [activeNode, setActiveNode] = useState(0);
  const [delivered, setDelivered] = useState(false);
  const lastNodeRef = useRef(-1);
  const deliveredRef = useRef(false);

  useEffect(() => {
    const path = pathRef.current;
    const packet = packetRef.current;
    if (!path || !packet) return;
    const totalLength = path.getTotalLength();
    const update = (event) => {
      const nextProgress = Math.max(0, Math.min(1, event.detail?.progress || 0));
      const point = path.getPointAtLength(totalLength * nextProgress);
      packet.setAttribute("transform", `translate(${point.x} ${point.y})`);
      const node = Math.min(4, Math.round(nextProgress * 4));
      if (node !== lastNodeRef.current) {
        lastNodeRef.current = node;
        setActiveNode(node);
      }
      const isDelivered = nextProgress > 0.96;
      if (isDelivered !== deliveredRef.current) {
        deliveredRef.current = isDelivered;
        setDelivered(isDelivered);
      }
    };
    window.addEventListener("portfolio-stage-progress", update);
    update({ detail: { progress: 0 } });
    return () => window.removeEventListener("portfolio-stage-progress", update);
  }, []);

  const status = delivered
    ? "Delivered Successfully ✓"
    : activeNode === 0
      ? "Packet created"
      : `Receiving: ${nodeNames[activeNode][0] + nodeNames[activeNode].slice(1).toLowerCase()}...`;

  return (
    <div className="data-packet-layer" aria-hidden="true">
      <svg className="packet-circuit" viewBox="0 0 1000 145" preserveAspectRatio="none">
        <defs>
          <linearGradient id="circuit-line" x1="0" x2="1"><stop offset="0" stopColor="#8374cb" stopOpacity=".16" /><stop offset=".5" stopColor="#8aa8f5" stopOpacity=".48" /><stop offset="1" stopColor="#aa8eff" stopOpacity=".22" /></linearGradient>
          <linearGradient id="packet-trail" x1="0" x2="1"><stop offset="0" stopColor="#8dbdff" stopOpacity="0" /><stop offset="1" stopColor="#bd9cff" stopOpacity=".8" /></linearGradient>
          <filter id="packet-glow" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="4" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        </defs>
        <path className="circuit-path-glow" d="M50 70 H160 V95 H275 H390 V105 H500 H610 V95 H725 H840 V70 H950" />
        <path ref={pathRef} className="circuit-path" d="M50 70 H160 V95 H275 H390 V105 H500 H610 V95 H725 H840 V70 H950" />
        {nodePoints.map(([x, y], index) => <g className={`circuit-node ${activeNode === index ? "active" : ""}`} key={nodeNames[index]}><circle cx={x} cy={y} r={activeNode === index ? 8 : 5} /><circle className="node-core" cx={x} cy={y} r="2" /><text x={x} y={y + 22} textAnchor="middle">{nodeNames[index]}</text></g>)}
        <g ref={packetRef} className="data-packet" filter="url(#packet-glow)">
          <line x1="-35" y1="0" x2="-7" y2="0" stroke="url(#packet-trail)" strokeWidth="3" strokeLinecap="round" />
          <rect x="-5" y="-5" width="10" height="10" rx="3" />
          <text className="packet-binary" x="-3" y="-13">01</text>
          <text className="packet-binary binary-second" x="8" y="10">10</text>
        </g>
      </svg>
      <span className={`packet-status ${delivered ? "delivered" : ""}`}>{status}</span>
    </div>
  );
}
