
import Image from "next/image";
import { ActionButtons } from "./action-buttons";
import { Hud } from "./hud";
import { Joystick } from "./joystick";

interface GameUIProps {
  generatedMap: string | null;
}

export function GameUI({ generatedMap }: GameUIProps) {
  return (
    <div className="relative w-full aspect-[16/9] rounded-xl shadow-2xl overflow-hidden ring-2 ring-primary/50 bg-background">
      <Image
        src={generatedMap || "https://placehold.co/1280x720.png"}
        alt="Game background"
        data-ai-hint="rocky terrain futuristic"
        fill
        className="object-cover z-0"
        priority
      />
      <div className="absolute inset-0 bg-black/20 z-0"></div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 animate-float">
        <Image
          src="https://placehold.co/80x120.png"
          alt="Cartoon character with jetpack"
          data-ai-hint="cartoon character jetpack"
          width={80}
          height={120}
          className="drop-shadow-lg"
        />
      </div>

      <Hud />
      <Joystick />
      <ActionButtons />
    </div>
  );
}
