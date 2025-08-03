"use client";

import React, { useState, useCallback } from "react";
import { Heart, MessageSquare, Shell, Send, Triangle, Loader2 } from "lucide-react";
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
import { useToast } from "@/hooks/use-toast";
import { handleGenerateChat } from "@/app/actions";
import { ScrollArea } from "./ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

interface ChatMessage {
  sender: string;
  message: string;
}

export function Hud() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [isChatLoading, setIsChatLoading] = useState(false);
  const { toast } = useToast();

  const fetchChatMessages = useCallback(async () => {
    if (chatMessages.length > 0) return; // Don't re-fetch if we already have messages
    setIsChatLoading(true);
    const result = await handleGenerateChat();
    if (result.success && result.data) {
      setChatMessages(result.data.messages);
    } else {
      toast({
        variant: "destructive",
        title: "Error fetching chat",
        description: result.error || "Could not generate team chat.",
      });
    }
    setIsChatLoading(false);
  }, [chatMessages.length, toast]);

  const handleChatOpenChange = (open: boolean) => {
    setIsChatOpen(open);
    if (open) {
      fetchChatMessages();
    }
  };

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
          <Dialog open={isChatOpen} onOpenChange={handleChatOpenChange}>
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
              <ScrollArea className="h-64 pr-4">
                <div className="flex flex-col gap-4 py-4">
                  {isChatLoading ? (
                    <div className="flex items-center justify-center h-full text-muted-foreground">
                      <Loader2 className="w-8 h-8 animate-spin" />
                      <p className="ml-2">Generating chat...</p>
                    </div>
                  ) : (
                    chatMessages.map((msg, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback>{msg.sender.substring(0, 2)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <p className="font-bold text-primary/90 text-sm">{msg.sender}</p>
                          <p className="text-sm text-foreground/90">{msg.message}</p>
                        </div>
                      </div>
                    ))
                  )}
                  {!isChatLoading && chatMessages.length === 0 && (
                     <div className="text-center text-muted-foreground p-4">
                        <MessageSquare className="mx-auto h-12 w-12" />
                        <p>Chat is currently offline.</p>
                     </div>
                  )}
                </div>
              </ScrollArea>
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
