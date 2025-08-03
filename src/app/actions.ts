// src/app/actions.ts
"use server";

import { generateTerrainMap } from "@/ai/flows/generate-terrain-map";
import { generateCharacter } from "@/ai/flows/generate-character";
import { generateChatMessage } from "@/ai/flows/generate-chat-message";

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

export async function handleGenerateCharacter(prompt: string) {
    try {
      const result = await generateCharacter({ prompt });
      return { success: true, data: result };
    } catch (error) {
      console.error(error);
      const errorMessage =
        error instanceof Error ? error.message : "An unknown error occurred.";
      return {
        success: false,
        error: `Failed to generate character. ${errorMessage}`,
      };
    }
  }

export async function handleGenerateChat() {
    try {
        const result = await generateChatMessage({ context: "Pre-game lobby" });
        return { success: true, data: result };
    } catch (error) {
        console.error(error);
        const errorMessage =
        error instanceof Error ? error.message : "An unknown error occurred.";
        return {
        success: false,
        error: `Failed to generate chat. ${errorMessage}`,
        };
    }
}
