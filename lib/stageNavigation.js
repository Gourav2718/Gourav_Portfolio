// Ye shared helper slash command aur stage numbers dono ko ek event par route karta hai.
export function navigateToStage(stage) {
  window.dispatchEvent(new CustomEvent("portfolio-go-to-stage", { detail: { stage } }));
}
