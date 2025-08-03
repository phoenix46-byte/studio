// A Genkit flow that generates team chat messages for a game.
'use server';

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ChatMessageSchema = z.object({
  sender: z.string().describe('The name of the player sending the message. Use "You" for the player.'),
  message: z.string().describe('The content of the chat message.'),
});
export type ChatMessage = z.infer<typeof ChatMessageSchema>;

const GenerateChatMessagesOutputSchema = z.object({
  messages: z.array(ChatMessageSchema).describe('An array of chat messages.'),
});
export type GenerateChatMessagesOutput = z.infer<
  typeof GenerateChatMessagesOutputSchema
>;

export async function generateChatMessages(): Promise<GenerateChatMessagesOutput> {
  return generateChatMessagesFlow();
}

const generateChatMessagesFlow = ai.defineFlow(
  {
    name: 'generateChatMessagesFlow',
    outputSchema: GenerateChatMessagesOutputSchema,
  },
  async () => {
    const prompt = ai.definePrompt({
      name: 'chatMessagesPrompt',
      output: { schema: GenerateChatMessagesOutputSchema },
      prompt: `You are a team chat simulator for a futuristic sci-fi shooter game called "AstroWarriors".
      
      Generate a short, engaging conversation between 3-4 team members.
      One of the senders must be "You".
      The other team members should have cool sci-fi handles like "Valkyrie", "Ghost", "Raptor", or "Helios".
      The messages should be short, in-character, and reflect battlefield communication (e.g., calling out enemy positions, coordinating attacks, celebrating a victory).
      Generate between 3 to 5 messages.`,
    });

    const { output } = await prompt();
    return output!;
  }
);
