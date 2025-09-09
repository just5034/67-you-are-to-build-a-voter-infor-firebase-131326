'use server';

/**
 * @fileOverview Generates a brief AI-powered summary of each representative's key policy positions or recent activities.
 *
 * - summarizeRepresentative - A function that takes a representative's information and returns a summary.
 * - SummarizeRepresentativeInput - The input type for the summarizeRepresentative function.
 * - SummarizeRepresentativeOutput - The return type for the summarizeRepresentative function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeRepresentativeInputSchema = z.object({
  name: z.string().describe("The representative's name."),
  position: z.string().describe('The position held by the representative.'),
  bio: z.string().describe("A detailed biography of the representative."),
});
export type SummarizeRepresentativeInput = z.infer<
  typeof SummarizeRepresentativeInputSchema
>;

const SummarizeRepresentativeOutputSchema = z.object({
  summary: z.string().describe(
    "A one-sentence summary of the representative's key policy positions or recent activities."
  ),
});
export type SummarizeRepresentativeOutput = z.infer<
  typeof SummarizeRepresentativeOutputSchema
>;

export async function summarizeRepresentative(
  input: SummarizeRepresentativeInput
): Promise<SummarizeRepresentativeOutput> {
  return summarizeRepresentativeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeRepresentativePrompt',
  input: {schema: SummarizeRepresentativeInputSchema},
  output: {schema: SummarizeRepresentativeOutputSchema},
  prompt: `Summarize the following representative in one sentence, focusing on their key policy positions or recent activities.\n\nRepresentative Name: {{{name}}}\nPosition: {{{position}}}\nBiography: {{{bio}}}`,
});

const summarizeRepresentativeFlow = ai.defineFlow(
  {
    name: 'summarizeRepresentativeFlow',
    inputSchema: SummarizeRepresentativeInputSchema,
    outputSchema: SummarizeRepresentativeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
