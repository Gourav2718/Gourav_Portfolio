// Ye canvas text ke pixels ko sample karke naam banata aur scroll par bikher deta hai.
"use client";

import { useEffect, useRef } from "react";
import { profile } from "@/data/profile";

export default function PixelName() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !context) return;

    let width = 0;
    let height = 0;
    let particles = [];
    let frame = 0;
    let introStart = performance.now();
    let scrollAmount = 0;
    const isMobile = () => window.innerWidth < 700;

    function makeParticles() {
      width = window.innerWidth;
      height = window.innerHeight;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const textCanvas = document.createElement("canvas");
      textCanvas.width = width;
      textCanvas.height = height;
      const textContext = textCanvas.getContext("2d", { willReadFrequently: true });
      if (!textContext) return;
      textContext.clearRect(0, 0, width, height);
      textContext.fillStyle = "#ffffff";
      textContext.textAlign = "center";
      textContext.textBaseline = "middle";
      const firstName = profile.name.split(" ")[0].toUpperCase();
      const lastName = profile.name.split(" ").slice(1).join(" ").toUpperCase();
      const mobile = isMobile();
      const fontSize = mobile ? Math.min(width * 0.1305, 65) : Math.min(width * 0.1035, 142);
      textContext.font = `700 ${fontSize}px Fraunces, Georgia, serif`;
      if (mobile) {
        textContext.fillText(firstName, width / 2, height * 0.43, width * 0.9);
        textContext.fillText(lastName, width / 2, height * 0.54, width * 0.9);
      } else {
        textContext.fillText(`${firstName} ${lastName}`, width / 2, height * 0.485, width * 0.9);
      }

      const image = textContext.getImageData(0, 0, width, height).data;
      const step = mobile ? 6 : 5;
      const targets = [];
      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const alpha = image[(y * width + x) * 4 + 3];
          if (alpha > 100) targets.push({ x, y });
        }
      }
      const maxParticles = mobile ? 1700 : 6200;
      const stride = Math.max(1, Math.ceil(targets.length / maxParticles));
      particles = targets.filter((_, index) => index % stride === 0).map((target) => ({
        targetX: target.x,
        targetY: target.y,
        x: Math.random() * width,
        y: Math.random() * height,
        driftX: (Math.random() - 0.5) * 2,
        driftY: (Math.random() - 0.5) * 2,
        size: mobile ? 1.5 : 1.8,
      }));
      introStart = performance.now();
      draw();
    }

    function draw(now = performance.now()) {
      frame = 0;
      context.clearRect(0, 0, width, height);
      const intro = Math.min(1, (now - introStart) / 1250);
      const introEase = 1 - Math.pow(1 - intro, 3);
      const scatter = Math.min(1, Math.max(0, scrollAmount));
      for (const particle of particles) {
        const away = scatter * (110 + (particle.targetX % 97) * 2.4);
        const angle = Math.atan2(particle.driftY, particle.driftX);
        const targetX = particle.targetX + Math.cos(angle) * away;
        const targetY = particle.targetY + Math.sin(angle) * away + scatter * particle.driftY * 80;
        const x = particle.x + (targetX - particle.x) * introEase;
        const y = particle.y + (targetY - particle.y) * introEase;
        const opacity = Math.max(0, 1 - scatter);
        context.fillStyle = `rgba(255, 255, 255, ${opacity})`;
        context.fillRect(x, y, particle.size, particle.size);
      }
      if (intro < 1) frame = window.requestAnimationFrame(draw);
    }

    function animate() {
      if (!frame) frame = window.requestAnimationFrame(draw);
    }
    function onStageProgress(event) {
      // About stage wrapper ke 25% point par aata hai; isi travel me naam poora scatter hota hai.
      const progress = Math.min(1, Math.max(0, Number(event.detail?.progress) || 0));
      scrollAmount = Math.min(1, progress * 4);
      const visibility = String(1 - scrollAmount);
      const role = canvas.parentElement?.querySelector(".pixel-role");
      const scrollHint = canvas.parentElement?.querySelector(".pixel-scroll");
      if (role) role.style.opacity = visibility;
      if (scrollHint) scrollHint.style.opacity = visibility;
      animate();
    }
    function onResize() {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      makeParticles();
    }

    makeParticles();
    window.addEventListener("portfolio-stage-progress", onStageProgress);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("portfolio-stage-progress", onStageProgress);
      window.removeEventListener("resize", onResize);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="pixel-hero" id="top" aria-label={`${profile.name}, ${profile.role}`}>
      <canvas ref={canvasRef} className="pixel-canvas" aria-hidden="true" />
      <p className="pixel-role">{profile.role}</p>
      <button className="pixel-scroll" onClick={() => window.dispatchEvent(new CustomEvent("portfolio-go-to-stage", { detail: { stage: 1 } }))}><span>Scroll karo</span><i aria-hidden="true">↓</i></button>
    </section>
  );
}
