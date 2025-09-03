'use server';

import { generateHealthcareFAQs, type GenerateHealthcareFAQsInput, type GenerateHealthcareFAQsOutput } from "@/ai/flows/generate-healthcare-faqs";

export async function getFaqsAction(input: GenerateHealthcareFAQsInput): Promise<GenerateHealthcareFAQsOutput> {
  try {
    const result = await generateHealthcareFAQs({
        ...input,
        numberOfFAQs: 5,
    });
    return result;
  } catch (error) {
    console.error("Error generating FAQs:", error);
    // In a real app, you might want to throw a more specific error
    // or return an object with an error key.
    throw new Error("Failed to generate FAQs.");
  }
}
