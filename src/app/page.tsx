
"use client";

import { useState } from "react";
import { GameUI } from "@/components/game-ui";
import { MapGenerator } from "@/components/map-generator";
import { CharacterCustomizer } from "@/components/character-customizer";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  const [generatedMap, setGeneratedMap] = useState<string | null>(null);
  const [generatedCharacter, setGeneratedCharacter] = useState<string | null>(null);

  const handleMapGenerated = (mapDataUri: string) => {
    setGeneratedMap(mapDataUri);
  };

  const handleCharacterGenerated = (characterDataUri: string) => {
    setGeneratedCharacter(characterDataUri);
  };

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary tracking-wide animate-fade-in-down">
            AstroWarriors
          </h1>
          <p className="mt-2 text-lg text-muted-foreground font-body">
            Design your battlefield. Conquer the cosmos.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          <section className="lg:col-span-2 flex flex-col gap-8">
            <MapGenerator onMapGenerated={handleMapGenerated} />
            <CharacterCustomizer onCharacterGenerated={handleCharacterGenerated} />
          </section>
          <section className="lg:col-span-3 flex items-center justify-center">
            <GameUI generatedMap={generatedMap} generatedCharacter={generatedCharacter} />
          </section>
        </div>
      </div>
    </main>
  );
}
