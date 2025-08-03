
"use client";

import { useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Wand2, Loader2, Image as ImageIcon } from "lucide-react";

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
import { handleGenerateMap } from "@/app/actions";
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
  "A top-down 2D map of a futuristic alien planet with crystal mountains, glowing rivers, and abandoned high-tech outposts.";

interface MapGeneratorProps {
  onMapGenerated: (mapDataUri: string) => void;
}

export function MapGenerator({ onMapGenerated }: MapGeneratorProps) {
  const [generatedMap, setGeneratedMap] = useState<string | null>(null);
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
    setGeneratedMap(null);

    const result = await handleGenerateMap(values.prompt);

    if (result.success && result.data?.mapDataUri) {
      setGeneratedMap(result.data.mapDataUri);
      onMapGenerated(result.data.mapDataUri);
      toast({
        title: "Map Generated!",
        description: "Your new battlefield is ready.",
      });
    } else {
      toast({
        variant: "destructive",
        title: "Error Generating Map",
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
          <Wand2 className="text-primary" />
          Map Generator
        </CardTitle>
        <CardDescription>
          Describe the battlefield you wish to create.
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
                  <FormLabel>Terrain Prompt</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder={defaultPrompt}
                      className="resize-none"
                      rows={5}
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Let your imagination run wild.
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
                "Generate Terrain"
              )}
            </Button>
          </form>
        </Form>

        <div className="mt-6">
          <h3 className="font-headline text-lg mb-2">Generated Map</h3>
          <div className="aspect-video w-full rounded-md border-2 border-dashed border-border flex items-center justify-center bg-muted/50 overflow-hidden">
            {isLoading ? (
              <Skeleton className="w-full h-full" />
            ) : generatedMap ? (
              <Image
                src={generatedMap}
                alt="Generated terrain map"
                width={512}
                height={288}
                className="object-contain w-full h-full"
              />
            ) : (
              <div className="text-center text-muted-foreground">
                <ImageIcon className="mx-auto h-12 w-12" />
                <p>Your generated map will appear here.</p>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
