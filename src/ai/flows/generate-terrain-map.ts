// A Genkit flow that generates 2D futuristic terrain maps.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTerrainMapInputSchema = z.object({
  prompt: z
    .string()
    .describe('A prompt describing the type of terrain map to generate.'),
});
export type GenerateTerrainMapInput = z.infer<typeof GenerateTerrainMapInputSchema>;

const GenerateTerrainMapOutputSchema = z.object({
  mapDataUri: z
    .string()
    .describe(
      'A data URI containing the generated terrain map image. The data URI must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // keep the backslashes, they are needed for escaping the single quotes
    ),
});
export type GenerateTerrainMapOutput = z.infer<typeof GenerateTerrainMapOutputSchema>;

export async function generateTerrainMap(input: GenerateTerrainMapInput): Promise<GenerateTerrainMapOutput> {
  return generateTerrainMapFlow(input);
}

const generateTerrainMapPrompt = ai.definePrompt({
  name: 'generateTerrainMapPrompt',
  input: {schema: GenerateTerrainMapInputSchema},
  output: {schema: GenerateTerrainMapOutputSchema},
  prompt: `Generate a 2D futuristic terrain map based on the following description: {{{prompt}}}. Return the image as a data URI. The data URI must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.`, // keep the backslashes, they are needed for escaping the single quotes
});

const generateTerrainMapFlow = ai.defineFlow(
  {
    name: 'generateTerrainMapFlow',
    inputSchema: GenerateTerrainMapInputSchema,
    outputSchema: GenerateTerrainMapOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      // IMPORTANT: ONLY the googleai/gemini-2.0-flash-preview-image-generation model is able to generate images. You MUST use exactly this model to generate images.
      model: 'googleai/gemini-2.0-flash-preview-image-generation',

      prompt: input.prompt,

      config: {
        responseModalities: ['TEXT', 'IMAGE'], // MUST provide both TEXT and IMAGE, IMAGE only won't work
      },
    });

    return {mapDataUri: media!.url!};
  }
);
