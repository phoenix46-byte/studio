"use client";

import {
  Heart,
  MessageSquare,
  Shell,
  Send,
  Triangle,
} from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

export function Hud() {
  return (
    <>
      <div className="absolute top-4 left-4 right-4 flex justify-between items-start z-20">
        {/* Health and Ammo */}
        <div className="flex flex-col gap-2 p-2 bg-black/40 rounded-lg backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <Heart className="w-6 h-6 text-red-500" />
            <Progress value={80} className="w-32 h-3 bg-red-900" />
          </div>
          <div className="flex items-center gap-2 text-white font-bold">
            <Shell className="w-6 h-6 text-yellow-400" />
            <span>30 / 150</span>
          </div>
        </div>

        {/* Mini-map and Chat */}
        <div className="flex items-center gap-4">
          <Dialog>
            <DialogTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="text-accent hover:text-accent hover:bg-accent/20 rounded-full w-12 h-12 bg-black/40 backdrop-blur-sm"
              >
                <MessageSquare className="w-6 h-6" />
                <span className="sr-only">Open Chat</span>
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] bg-background/80 backdrop-blur-md border-accent text-foreground">
              <DialogHeader>
                <DialogTitle className="font-headline text-primary">
                  Team Chat
                </DialogTitle>
                <DialogDescription>
                  Communicate with your fellow AstroWarriors.
                </DialogDescription>
              </DialogHeader>
              <div className="flex flex-col gap-4 py-4 h-64 overflow-y-auto pr-2">
                <div className="text-center text-muted-foreground p-4">
                    <MessageSquare className="mx-auto h-12 w-12" />
                    <p>Chat is currently offline.</p>
                </div>
              </div>
              <DialogFooter>
                <div className="w-full flex items-center gap-2">
                  <Input
                    id="message"
                    placeholder="Type a message..."
                    className="flex-1"
                    disabled
                  />
                  <Button
                    type="submit"
                    size="icon"
                    className="bg-primary hover:bg-primary/90"
                    disabled
                  >
                    <Send className="h-4 w-4" />
                    <span className="sr-only">Send</span>
                  </Button>
                </div>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden ring-2 ring-accent/80 bg-black/40 backdrop-blur-sm">
            <Image
              src="https://placehold.co/200x200.png"
              alt="Mini-map"
              data-ai-hint="futuristic minimap"
              fill
              className="object-cover opacity-70"
            />
            <Triangle className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 text-accent fill-accent" />
            <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
          </div>
        </div>
      </div>
    </>
  );
}
