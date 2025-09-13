'use server';

/**
 * @fileOverview An AI agent that suggests optimal reservation times based on historical data and current occupancy.
 *
 * - suggestOptimalReservationTimes - A function that suggests optimal reservation times.
 * - SuggestOptimalReservationTimesInput - The input type for the suggestOptimalReservationTimes function.
 * - SuggestOptimalReservationTimesOutput - The return type for the suggestOptimalReservationTimes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestOptimalReservationTimesInputSchema = z.object({
  date: z.string().describe('The date for the reservation (YYYY-MM-DD).'),
  partySize: z.number().describe('The number of people in the party.'),
  preferredTime: z
    .string()
    .describe('The preferred reservation time (HH:MM).'),
});
export type SuggestOptimalReservationTimesInput = z.infer<
  typeof SuggestOptimalReservationTimesInputSchema
>;

const SuggestOptimalReservationTimesOutputSchema = z.object({
  suggestedTimes: z
    .array(z.string())
    .describe('An array of suggested reservation times (HH:MM).'),
  reasoning: z
    .string()
    .describe('The reasoning behind the suggested reservation times.'),
});
export type SuggestOptimalReservationTimesOutput = z.infer<
  typeof SuggestOptimalReservationTimesOutputSchema
>;

export async function suggestOptimalReservationTimes(
  input: SuggestOptimalReservationTimesInput
): Promise<SuggestOptimalReservationTimesOutput> {
  return suggestOptimalReservationTimesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestOptimalReservationTimesPrompt',
  input: {schema: SuggestOptimalReservationTimesInputSchema},
  output: {schema: SuggestOptimalReservationTimesOutputSchema},
  prompt: `You are a reservation assistant for a restaurant.

  Based on the following information, suggest 3 optimal reservation times, considering historical booking data and current occupancy.
  Explain the reasoning behind your suggestions.

  Date: {{{date}}}
  Party Size: {{{partySize}}}
  Preferred Time: {{{preferredTime}}}

  Consider that the restaurant is typically busiest during peak hours (12:00-14:00 and 18:00-21:00).
  Suggest alternative times that are likely to be available and convenient for the user.
  Format the times in HH:MM format.
  `,
});

const suggestOptimalReservationTimesFlow = ai.defineFlow(
  {
    name: 'suggestOptimalReservationTimesFlow',
    inputSchema: SuggestOptimalReservationTimesInputSchema,
    outputSchema: SuggestOptimalReservationTimesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
