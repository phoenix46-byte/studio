import { ArrowUpCircle, Target } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ActionButtons() {
  return (
    <div className="absolute bottom-4 right-4 md:bottom-8 md:right-8 flex items-center gap-4 z-20">
      <Button
        aria-label="Jump or use Jetpack"
        className="bg-accent/80 hover:bg-accent text-accent-foreground rounded-full w-16 h-16 md:w-20 md:h-20 backdrop-blur-sm transition-transform hover:scale-110 active:scale-100"
      >
        <ArrowUpCircle className="w-8 h-8 md:w-10 md:h-10" />
      </Button>
      <Button
        aria-label="Fire weapon"
        className="bg-accent/80 hover:bg-accent text-accent-foreground rounded-full w-20 h-20 md:w-24 md:h-24 backdrop-blur-sm transition-transform hover:scale-110 active:scale-100"
      >
        <Target className="w-10 h-10 md:w-12 md:h-12" />
      </Button>
    </div>
  );
}
