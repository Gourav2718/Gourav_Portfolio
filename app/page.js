// Ye file home page ke sections aur interactive tools ko jodti hai.
import PinnedPortfolio from "@/components/PinnedPortfolio";
import CommandPalette from "@/components/CommandPalette";
import AgentChat from "@/components/AgentChat";
import AmbientPointer from "@/components/AmbientPointer";

export default function Home() {
  return (
    <>
      <PinnedPortfolio />
      <CommandPalette />
      <AgentChat showLauncher={false} />
      <AmbientPointer />
    </>
  );
}
