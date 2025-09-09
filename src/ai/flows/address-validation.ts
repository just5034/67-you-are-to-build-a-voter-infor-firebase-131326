'use server';

/**
 * @fileOverview Validates and corrects address input using AI.
 *
 * - validateAddress - A function that validates and corrects an address.
 * - AddressValidationInput - The input type for the validateAddress function.
 * - AddressValidationOutput - The return type for the validateAddress function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AddressValidationInputSchema = z.object({
  address: z.string().describe('The address to validate and correct.'),
});
export type AddressValidationInput = z.infer<typeof AddressValidationInputSchema>;

const AddressValidationOutputSchema = z.object({
  isValid: z.boolean().describe('Whether the address is valid.'),
  correctedAddress: z.string().describe('The corrected address, if any.'),
});
export type AddressValidationOutput = z.infer<typeof AddressValidationOutputSchema>;

export async function validateAddress(input: AddressValidationInput): Promise<AddressValidationOutput> {
  return validateAddressFlow(input);
}

const addressValidationPrompt = ai.definePrompt({
  name: 'addressValidationPrompt',
  input: {schema: AddressValidationInputSchema},
  output: {schema: AddressValidationOutputSchema},
  prompt: `You are an address validation expert.

  Determine if the following address is valid and properly formatted. If not, correct it. Respond in JSON format.

  Address: {{{address}}}
  {
    "isValid": true/false,
    "correctedAddress": "corrected address here"
  }`,
});

const validateAddressFlow = ai.defineFlow(
  {
    name: 'validateAddressFlow',
    inputSchema: AddressValidationInputSchema,
    outputSchema: AddressValidationOutputSchema,
  },
  async input => {
    const {output} = await addressValidationPrompt(input);
    return output!;
  }
);
