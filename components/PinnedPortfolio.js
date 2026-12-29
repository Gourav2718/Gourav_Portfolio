// Controls transitions between pinned stages as the user scrolls.
"use client";

import { useEffect, useRef, useState } from "react";
import PixelName from "@/components/PixelName";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import GitCommitBackground from "@/components/GitCommitBackground";
import { navigateToStage, stageIds } from "@/lib/stageNavigation";

const stages = [PixelName, About, Experience, Skills, Projects, Contact];
const stageNames = ["Home", "About", "Experience", "Skills", "Projects", "Contact"];
const exitDuration = 300;
const blankDuration = 100;
const enterDuration = 400;
export default function PinnedPortfolio() {
  const wrapperRef = useRef(null);
  const stageRef = useRef(0);
  const targetRef = useRef(0);
  const phaseRef = useRef("visible");
  const timersRef = useRef([]);
  const wheelLockRef = useRef(false);
  const touchStartRef = useRef(null);
  const touchTargetRef = useRef(null);
  const touchScrollStartRef = useRef(null);
  const [visibleStage, setVisibleStage] = useState(0);
  const [phase, setPhase] = useState("visible");

  useEffect(() => {
    const clearTimers = () => {
      timersRef.current.forEach(window.clearTimeout);
      timersRef.current = [];
    };
    const scrollToStage = (stage) => {
      const wrapper = wrapperRef.current;
      if (!wrapper) return;
      const start = wrapper.getBoundingClientRect().top + window.scrollY;
      const travel = wrapper.offsetHeight - window.innerHeight;
      window.scrollTo({ top: start + travel * (stage / (stages.length - 1)), behavior: "smooth" });
    };
    const requestStage = (requested) => {
      const next = Math.max(0, Math.min(stages.length - 1, requested));
      targetRef.current = next;
      if (stageIds[next] === "projects") window.dispatchEvent(new Event("portfolio-projects-to-start"));
      scrollToStage(next);
      if (next === stageRef.current && phaseRef.current === "visible") return;
      if (phaseRef.current === "exiting" || phaseRef.current === "gap") return;

      clearTimers();
      phaseRef.current = "exiting";
      setPhase("exiting");
      timersRef.current.push(window.setTimeout(() => {
        phaseRef.current = "gap";
        setPhase("gap");
        timersRef.current.push(window.setTimeout(() => {
          const destination = targetRef.current;
          stageRef.current = destination;
          setVisibleStage(destination);
          phaseRef.current = "entering";
          setPhase("entering");
          timersRef.current.push(window.setTimeout(() => {
            phaseRef.current = "visible";
            setPhase("visible");
          }, enterDuration));
        }, blankDuration));
      }, exitDuration));
    };
    const onScroll = () => {
      const wrapper = wrapperRef.current;
      if (!wrapper) return;
      const start = wrapper.getBoundingClientRect().top + window.scrollY;
      const travel = Math.max(1, wrapper.offsetHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, (window.scrollY - start) / travel));
      window.dispatchEvent(new CustomEvent("portfolio-stage-progress", { detail: { progress } }));
    };
    const onWheel = (event) => {
      if (event.target.closest?.(".palette-backdrop, .chat-panel")) return;
      if (Math.abs(event.deltaY) < 12) return;
      const innerScroller = event.target.closest?.(".projects-scroll, .experience-scroll, .about-content-card");
      if (innerScroller && innerScroller.scrollHeight > innerScroller.clientHeight + 1) {
        const hasRoom = event.deltaY > 0
          ? innerScroller.scrollTop + innerScroller.clientHeight < innerScroller.scrollHeight - 1
          : innerScroller.scrollTop > 0;
        if (hasRoom) return;
      }
      event.preventDefault();
      if (wheelLockRef.current) return;
      wheelLockRef.current = true;
      const base = targetRef.current;
      requestStage(base + (event.deltaY > 0 ? 1 : -1));
      window.setTimeout(() => { wheelLockRef.current = false; }, 520);
    };
    const canInnerScroll = (element, delta, top = element?.scrollTop || 0) => {
      if (!element || element.scrollHeight <= element.clientHeight + 1) return false;
      return delta > 0 ? top + element.clientHeight < element.scrollHeight - 1 : top > 0;
    };
    const onTouchStart = (event) => {
      touchStartRef.current = event.touches[0]?.clientY ?? null;
      touchTargetRef.current = event.target;
      const innerScroller = event.target.closest?.(".projects-scroll, .experience-scroll, .about-content-card");
      touchScrollStartRef.current = innerScroller ? { element: innerScroller, top: innerScroller.scrollTop } : null;
    };
    const onTouchMove = (event) => {
      if (touchStartRef.current === null) return;
      const currentY = event.touches[0]?.clientY ?? touchStartRef.current;
      const delta = touchStartRef.current - currentY;
      if (canInnerScroll(touchScrollStartRef.current?.element, delta, touchScrollStartRef.current?.top)) return;
      event.preventDefault();
    };
    const onTouchEnd = (event) => {
      if (touchStartRef.current === null) return;
      const endY = event.changedTouches[0]?.clientY ?? touchStartRef.current;
      const delta = touchStartRef.current - endY;
      touchStartRef.current = null;
      const innerScroller = touchScrollStartRef.current?.element;
      const innerStart = touchScrollStartRef.current?.top;
      touchScrollStartRef.current = null;
      if (canInnerScroll(innerScroller, delta, innerStart)) { touchTargetRef.current = null; return; }
      touchTargetRef.current = null;
      if (Math.abs(delta) > 42 && !wheelLockRef.current) {
        wheelLockRef.current = true;
        requestStage(targetRef.current + (delta > 0 ? 1 : -1));
        window.setTimeout(() => { wheelLockRef.current = false; }, 520);
      }
    };
    const onKeyDown = (event) => {
      if (["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)) return;
      if (event.target.closest?.("button, a, [role='dialog']")) return;
      const forward = ["ArrowDown", "PageDown"].includes(event.key) || (event.key === " " && !event.shiftKey);
      const backward = ["ArrowUp", "PageUp"].includes(event.key) || (event.key === " " && event.shiftKey);
      if (!forward && !backward) return;
      const projectScroller = event.target.closest?.(".projects-scroll, .experience-scroll");
      if (projectScroller && ((forward && projectScroller.scrollTop + projectScroller.clientHeight < projectScroller.scrollHeight - 1) || (backward && projectScroller.scrollTop > 0))) return;
      event.preventDefault();
      requestStage(targetRef.current + (forward ? 1 : -1));
    };
    const handleStageNavigation = (event) => requestStage(Number(event.detail?.stage) || 0);
    const wrapper = wrapperRef.current;
    // A details page can return directly to the requested pinned stage.
    const initialSection = new URLSearchParams(window.location.search).get("section");
    const initialStage = stageIds.indexOf(initialSection);
    if (initialStage > 0) {
      stageRef.current = initialStage;
      targetRef.current = initialStage;
      setVisibleStage(initialStage);
      if (initialStage === stageIds.indexOf("projects")) window.dispatchEvent(new Event("portfolio-projects-to-start"));
      const start = wrapper.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: start + (wrapper.offsetHeight - window.innerHeight) * initialStage / (stages.length - 1), behavior: "instant" });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("portfolio-go-to-stage", handleStageNavigation);
    wrapper?.addEventListener("touchstart", onTouchStart, { passive: true });
    wrapper?.addEventListener("touchmove", onTouchMove, { passive: false });
    wrapper?.addEventListener("touchend", onTouchEnd, { passive: true });
    onScroll();
    return () => {
      clearTimers();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("portfolio-go-to-stage", handleStageNavigation);
      wrapper?.removeEventListener("touchstart", onTouchStart);
      wrapper?.removeEventListener("touchmove", onTouchMove);
      wrapper?.removeEventListener("touchend", onTouchEnd);
    };
  }, []);

  return (
    <div className="pinned-portfolio" ref={wrapperRef} style={{ backgroundColor: "#050505" }}>
      <div className="pinned-viewport" data-active-stage={visibleStage}>
        <GitCommitBackground />
        {stages.map((Stage, index) => {
          const isVisible = visibleStage === index && phase !== "gap";
          const panelPhase = isVisible ? (phase === "visible" ? "is-visible" : `is-${phase}`) : "";
          return <div className={`pinned-panel ${panelPhase}`} key={index} aria-hidden={!isVisible} style={{ pointerEvents: isVisible ? "auto" : "none" }}><Stage /></div>;
        })}
        <nav className="stage-indicator" aria-label="Section navigation">
          {stages.map((_, index) => (
            <button
              className={`stage-nav-button${visibleStage === index ? " current" : ""}`}
              type="button"
              key={stageNames[index]}
              aria-label={`Go to ${stageNames[index]}`}
              aria-current={visibleStage === index ? "step" : undefined}
              onClick={() => navigateToStage(index)}
            >
              <span className="stage-nav-label" aria-hidden="true">{stageNames[index]}</span>
              <span className="stage-nav-dot" aria-hidden="true" />
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
