'use server';
/**
 * @fileOverview Translates user input into Nonviolent Communication (NVC) language and scores the original input's alignment with NVC principles.
 *
 * - nvcTranslateAndScore - A function that translates and scores user responses using NVC principles.
 * - NVCTranslateAndScoreInput - The input type for the nvcTranslateAndScore function.
 * - NVCTranslateAndScoreOutput - The return type for the nvcTranslateAndScore function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const NVCTranslateAndScoreInputSchema = z.object({
  intendedResponse: z
    .string()
    .describe('The user\'s intended response to a situation.'),
  situationContext: z
    .string()
    .describe('The context or description of the situation.'),
});
export type NVCTranslateAndScoreInput = z.infer<typeof NVCTranslateAndScoreInputSchema>;

const NVCTranslateAndScoreOutputSchema = z.object({
  nvcTranslation: z
    .string()
    .describe('The translation of the intended response into NVC language.'),
  nvcScore: z
    .number()
    .describe(
      'A score (0-100) indicating how well the original response aligns with NVC principles.'
    ),
  nvcExplanation: z
    .string()
    .describe('Explanation of why the response received the score it did.'),
});
export type NVCTranslateAndScoreOutput = z.infer<typeof NVCTranslateAndScoreOutputSchema>;

export async function nvcTranslateAndScore(input: NVCTranslateAndScoreInput): Promise<NVCTranslateAndScoreOutput> {
  return nvcTranslateAndScoreFlow(input);
}

const nvcTranslateAndScorePrompt = ai.definePrompt({
  name: 'nvcTranslateAndScorePrompt',
  input: {schema: NVCTranslateAndScoreInputSchema},
  output: {schema: NVCTranslateAndScoreOutputSchema},
  prompt: `You are an expert in Nonviolent Communication (NVC). You will receive the user's intended response to a situation, and the context of that situation.

Your job is to translate the user's intended response into excellent NVC language. Also, provide a score between 0 and 100 indicating how well the original response aligns with NVC principles. Finally, include a short explanation for why the response received the score it did.

Situation Context: {{{situationContext}}}

Intended Response: {{{intendedResponse}}}

Translation:

Score:

Explanation:`,
});

const nvcTranslateAndScoreFlow = ai.defineFlow(
  {
    name: 'nvcTranslateAndScoreFlow',
    inputSchema: NVCTranslateAndScoreInputSchema,
    outputSchema: NVCTranslateAndScoreOutputSchema,
  },
  async input => {
    const {output} = await nvcTranslateAndScorePrompt(input);
    return output!;
  }
);
