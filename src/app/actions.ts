// src/app/actions.ts
"use server";

import { generateTerrainMap } from "@/ai/flows/generate-terrain-map";

export async function handleGenerateMap(prompt: string) {
  try {
    const result = await generateTerrainMap({ prompt });
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    const errorMessage =
      error instanceof Error ? error.message : "An unknown error occurred.";
    return {
      success: false,
      error: `Failed to generate map. ${errorMessage}`,
    };
  }
}
