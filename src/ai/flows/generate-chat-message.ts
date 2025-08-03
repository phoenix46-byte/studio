'use server';

/**
 * @fileOverview A Genkit flow that generates in-character team chat messages.
 * 
 * - generateChatMessage - A function that handles the chat message generation.
 * - GenerateChatMessageInput - The input type for the generateChatMessage function.
 * - GenerateChatMessageOutput - The return type for the generateChatMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateChatMessageInputSchema = z.object({
  context: z
    .string()
    .describe('The context for the chat messages, e.g., "pre-game lobby".'),
});
export type GenerateChatMessageInput = z.infer<typeof GenerateChatMessageInputSchema>;

const GenerateChatMessageOutputSchema = z.object({
  messages: z.array(z.object({
    sender: z.string().describe("The name of the character sending the message."),
    message: z.string().describe("The content of the chat message."),
  })).describe("A list of generated chat messages."),
});
export type GenerateChatMessageOutput = z.infer<typeof GenerateChatMessageOutputSchema>;

export async function generateChatMessage(input: GenerateChatMessageInput): Promise<GenerateChatMessageOutput> {
  return generateChatMessageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateChatMessagePrompt',
  input: {schema: GenerateChatMessageInputSchema},
  output: {schema: GenerateChatMessageOutputSchema},
  prompt: `You are a creative writer for a futuristic sci-fi game called AstroWarriors.

Generate a short, in-character chat conversation (3-5 messages) between players in the game lobby.
The conversation should be exciting and build hype for the upcoming match.
Use sci-fi slang and refer to futuristic weapons, locations, or tactics.
The context for the conversation is: {{{context}}}

Example senders: "ShadowStryker", "NovaCzar", "Helios", "Echo-7"
`,
});

const generateChatMessageFlow = ai.defineFlow(
  {
    name: 'generateChatMessageFlow',
    inputSchema: GenerateChatMessageInputSchema,
    outputSchema: GenerateChatMessageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
