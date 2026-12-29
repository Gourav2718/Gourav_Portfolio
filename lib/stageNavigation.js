// Routes slash commands and stage navigation through a shared event.
export const stageIds = ["home", "about", "experience", "skills", "projects", "contact"];

export function navigateToSection(section) {
  const stage = stageIds.indexOf(section);
  if (stage !== -1) navigateToStage(stage);
}

export function navigateToStage(stage) {
  window.dispatchEvent(new CustomEvent("portfolio-go-to-stage", { detail: { stage } }));
}
