// src/ai/flows/generate-healthcare-faqs.ts
'use server';
/**
 * @fileOverview Generates frequently asked questions (FAQs) related to healthcare and clinic procedures.
 *
 * - generateHealthcareFAQs - A function that generates healthcare FAQs.
 * - GenerateHealthcareFAQsInput - The input type for the generateHealthcareFAQs function.
 * - GenerateHealthcareFAQsOutput - The return type for the generateHealthcareFAQs function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateHealthcareFAQsInputSchema = z.object({
  clinicDescription: z
    .string()
    .describe('Description of the clinic and its services.'),
  targetAudience: z
    .string()
    .describe('Description of the target audience of the clinic.'),
  numberOfFAQs: z
    .number()
    .default(5)
    .describe('The number of FAQs to generate.'),
});
export type GenerateHealthcareFAQsInput = z.infer<
  typeof GenerateHealthcareFAQsInputSchema
>;

const GenerateHealthcareFAQsOutputSchema = z.object({
  faqs: z.array(
    z.object({
      question: z.string().describe('The frequently asked question.'),
      answer: z.string().describe('The answer to the question.'),
    })
  ).
describe('A list of frequently asked questions and their answers.'),
});
export type GenerateHealthcareFAQsOutput = z.infer<
  typeof GenerateHealthcareFAQsOutputSchema
>;

export async function generateHealthcareFAQs(
  input: GenerateHealthcareFAQsInput
): Promise<GenerateHealthcareFAQsOutput> {
  return generateHealthcareFAQsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateHealthcareFAQsPrompt',
  input: {schema: GenerateHealthcareFAQsInputSchema},
  output: {schema: GenerateHealthcareFAQsOutputSchema},
  prompt: `You are a helpful AI assistant specialized in generating FAQs for healthcare clinics.

  Based on the following clinic description and target audience, generate a list of {{numberOfFAQs}} frequently asked questions and their answers.

  Clinic Description: {{{clinicDescription}}}
  Target Audience: {{{targetAudience}}}

  Format the output as a JSON array of objects, where each object has a "question" and an "answer" field.
  Do not include any additional text or formatting outside of the JSON array.
  `,
});

const generateHealthcareFAQsFlow = ai.defineFlow(
  {
    name: 'generateHealthcareFAQsFlow',
    inputSchema: GenerateHealthcareFAQsInputSchema,
    outputSchema: GenerateHealthcareFAQsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
