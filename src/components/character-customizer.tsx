
"use client";

import { useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { UserSquare, Loader2, Image as ImageIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { handleGenerateCharacter } from "@/app/actions";
import { Skeleton } from "./ui/skeleton";

const formSchema = z.object({
  prompt: z
    .string()
    .min(10, {
      message: "Prompt must be at least 10 characters.",
    })
    .max(200, {
      message: "Prompt must not be longer than 200 characters.",
    }),
});

const defaultPrompt =
  "A female space marine with pink hair, wearing heavy-duty sci-fi armor, holding a plasma rifle.";

interface CharacterCustomizerProps {
  onCharacterGenerated: (characterDataUri: string) => void;
}

export function CharacterCustomizer({ onCharacterGenerated }: CharacterCustomizerProps) {
  const [generatedCharacter, setGeneratedCharacter] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      prompt: defaultPrompt,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setGeneratedCharacter(null);

    const result = await handleGenerateCharacter(values.prompt);

    if (result.success && result.data?.characterDataUri) {
      setGeneratedCharacter(result.data.characterDataUri);
      onCharacterGenerated(result.data.characterDataUri);
      toast({
        title: "Character Generated!",
        description: "Your new AstroWarrior is ready for battle.",
      });
    } else {
      toast({
        variant: "destructive",
        title: "Error Generating Character",
        description:
          result.error || "An unknown error occurred. Please try again.",
      });
    }

    setIsLoading(false);
  }

  return (
    <Card className="bg-card/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="font-headline text-2xl flex items-center gap-2">
          <UserSquare className="text-primary" />
          Character Customizer
        </CardTitle>
        <CardDescription>
          Describe your warrior.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="prompt"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Character Prompt</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder={defaultPrompt}
                      className="resize-none"
                      rows={4}
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Define your AstroWarrior's appearance.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="w-full bg-primary hover:bg-primary/90">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                "Generate Character"
              )}
            </Button>
          </form>
        </Form>

        <div className="mt-6">
          <h3 className="font-headline text-lg mb-2">Generated Character</h3>
          <div className="aspect-square w-full rounded-md border-2 border-dashed border-border flex items-center justify-center bg-muted/50 overflow-hidden">
            {isLoading ? (
              <Skeleton className="w-full h-full" />
            ) : generatedCharacter ? (
              <Image
                src={generatedCharacter}
                alt="Generated character"
                width={256}
                height={256}
                className="object-contain w-full h-full"
              />
            ) : (
              <div className="text-center text-muted-foreground p-4">
                <ImageIcon className="mx-auto h-12 w-12" />
                <p>Your generated character will appear here.</p>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
