// Routes stage navigation through a shared event.
export const stageIds = ["home", "about", "experience", "skills", "projects", "contact"];

export function navigateToStage(stage) {
  window.dispatchEvent(new CustomEvent("portfolio-go-to-stage", { detail: { stage } }));
}
