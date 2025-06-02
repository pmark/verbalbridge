'use server';

/**
 * @fileOverview A flow for analyzing emotional perspectives in a conversation.
 *
 * - analyzeEmotionalPerspectives - A function that takes a conversation description and returns an analysis of each partner's emotional perspective.
 * - EmotionalPerspectiveAnalysisInput - The input type for the analyzeEmotionalPerspectives function.
 * - EmotionalPerspectiveAnalysisOutput - The return type for the analyzeEmotionalPerspectives function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EmotionalPerspectiveAnalysisInputSchema = z.object({
  conversationDescription: z
    .string()
    .describe('A detailed description of the past conversation including what was said and the context.'),
});
export type EmotionalPerspectiveAnalysisInput = z.infer<
  typeof EmotionalPerspectiveAnalysisInputSchema
>;

const EmotionalPerspectiveAnalysisOutputSchema = z.object({
  partnerAEmotionalPerspective: z
    .string()
    .describe("An analysis of partner A's emotional perspective, including their feelings and motivations."),
  partnerBEmotionalPerspective: z
    .string()
    .describe("An analysis of partner B's emotional perspective, including their feelings and motivations."),
});
export type EmotionalPerspectiveAnalysisOutput = z.infer<
  typeof EmotionalPerspectiveAnalysisOutputSchema
>;

export async function analyzeEmotionalPerspectives(
  input: EmotionalPerspectiveAnalysisInput
): Promise<EmotionalPerspectiveAnalysisOutput> {
  return analyzeEmotionalPerspectivesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'emotionalPerspectiveAnalysisPrompt',
  input: {schema: EmotionalPerspectiveAnalysisInputSchema},
  output: {schema: EmotionalPerspectiveAnalysisOutputSchema},
  prompt: `You are an AI expert in analyzing emotional perspectives in conversations.

You will be provided with a description of a conversation between two partners. Your task is to analyze the conversation and identify the emotional perspective of each partner.

Consider their feelings, motivations, and any underlying needs or concerns.

Conversation Description: {{{conversationDescription}}}

Provide a detailed analysis of each partner's emotional perspective.
`,
});

const analyzeEmotionalPerspectivesFlow = ai.defineFlow(
  {
    name: 'analyzeEmotionalPerspectivesFlow',
    inputSchema: EmotionalPerspectiveAnalysisInputSchema,
    outputSchema: EmotionalPerspectiveAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
