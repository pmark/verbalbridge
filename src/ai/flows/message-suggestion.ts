'use server';

/**
 * @fileOverview This file contains the Genkit flow for suggesting initial conversation messages
 * based on user and partner communication preferences, incorporating NVC principles.
 *
 * - `suggestMessage`: Asynchronously suggests a conversation message.
 * - `MessageSuggestionInput`: Input type for the `suggestMessage` function, detailing user and partner preferences.
 * - `MessageSuggestionOutput`: Output type for the `suggestMessage` function, providing the suggested message.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CommunicationPreferenceSchema = z.object({
  style: z.string().describe('Preferred communication style (e.g., direct, indirect).'),
  topicsOfInterest: z.array(z.string()).describe('Topics of interest for the user.'),
  sensitivities: z.array(z.string()).describe('Potential sensitivities to avoid.'),
});

const MessageSuggestionInputSchema = z.object({
  userPreference: CommunicationPreferenceSchema.describe('The user communication preferences.'),
  partnerPreference: CommunicationPreferenceSchema.describe('The partner communication preferences.'),
  issueType: z.string().describe('The type of issue or topic to discuss.'),
});
export type MessageSuggestionInput = z.infer<typeof MessageSuggestionInputSchema>;

const MessageSuggestionOutputSchema = z.object({
  suggestedMessage: z.string().describe('The AI-suggested conversation message.'),
  nvcExplanation: z.string().optional().describe('Explanation of how the message adheres to NVC principles.'),
});
export type MessageSuggestionOutput = z.infer<typeof MessageSuggestionOutputSchema>;

export async function suggestMessage(input: MessageSuggestionInput): Promise<MessageSuggestionOutput> {
  return messageSuggestionFlow(input);
}

const messageSuggestionPrompt = ai.definePrompt({
  name: 'messageSuggestionPrompt',
  input: {schema: MessageSuggestionInputSchema},
  output: {schema: MessageSuggestionOutputSchema},
  prompt: `You are an AI assistant designed to suggest initial conversation messages between partners, incorporating Nonviolent Communication (NVC) principles to foster understanding and eliminate defensiveness.

  User Communication Preferences:
  - Style: {{{userPreference.style}}}
  - Topics of Interest: {{#each userPreference.topicsOfInterest}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  - Sensitivities: {{#each userPreference.sensitivities}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

  Partner Communication Preferences:
  - Style: {{{partnerPreference.style}}}
  - Topics of Interest: {{#each partnerPreference.topicsOfInterest}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  - Sensitivities: {{#each partnerPreference.sensitivities}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

  Issue Type: {{{issueType}}}

  Based on the above information, suggest an initial conversation message that:
  1. Starts the conversation about the issue type.
  2. Respects both partners' communication styles and sensitivities.
  3. Incorporates NVC principles (Observations, Feelings, Needs, Requests) to promote understanding and reduce defensiveness. If there is possible defensiveness, explain the NVC principles that are being applied.
  4. Do not include salutations or signoffs.

  Here's the suggested message:
  {{suggestedMessage}}

  And here's the optional explanation of how the message applies NVC principles:
  {{nvcExplanation}}
  `,
});

const messageSuggestionFlow = ai.defineFlow(
  {
    name: 'messageSuggestionFlow',
    inputSchema: MessageSuggestionInputSchema,
    outputSchema: MessageSuggestionOutputSchema,
  },
  async input => {
    const {output} = await messageSuggestionPrompt(input);
    return output!;
  }
);
