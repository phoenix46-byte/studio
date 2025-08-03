
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { GameUI } from "@/components/game-ui";
import { MapGenerator } from "@/components/map-generator";
import { CharacterCustomizer } from "@/components/character-customizer";
import { Button } from "@/components/ui/button";
import { signOut } from "@/app/auth/actions";
import { Loader2 } from "lucide-react";

export default function Home() {
  const [generatedMap, setGeneratedMap] = useState<string | null>(null);
  const [generatedCharacter, setGeneratedCharacter] = useState<string | null>(
    null
  );
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  const handleMapGenerated = (mapDataUri: string) => {
    setGeneratedMap(mapDataUri);
  };

  const handleCharacterGenerated = (characterDataUri: string) => {
    setGeneratedCharacter(characterDataUri);
  };

  const handleSignOut = async () => {
    await signOut();
    router.push("/login");
  };
  
  if (loading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <div className="container mx-auto px-4 py-8">
        <header className="flex justify-between items-center text-center mb-12">
          <div></div>
          <div className="flex-1">
            <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary tracking-wide animate-fade-in-down">
              AstroWarriors
            </h1>
            <p className="mt-2 text-lg text-muted-foreground font-body">
              Design your battlefield. Conquer the cosmos.
            </p>
          </div>
          <Button variant="outline" onClick={handleSignOut}>Sign Out</Button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          <section className="lg:col-span-2 flex flex-col gap-8">
            <MapGenerator onMapGenerated={handleMapGenerated} />
            <CharacterCustomizer onCharacterGenerated={handleCharacterGenerated} />
          </section>
          <section className="lg:col-span-3 flex items-center justify-center">
            <GameUI
              generatedMap={generatedMap}
              generatedCharacter={generatedCharacter}
            />
          </section>
        </div>
      </div>
    </main>
  );
}
