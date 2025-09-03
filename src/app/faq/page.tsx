'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import type { GenerateHealthcareFAQsOutput } from '@/ai/flows/generate-healthcare-faqs';
import { getFaqsAction } from '@/lib/actions';
import { Loader2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

type FAQs = GenerateHealthcareFAQsOutput['faqs'];

export default function FAQPage() {
  const [faqs, setFaqs] = useState<FAQs>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setFaqs([]);

    const formData = new FormData(event.currentTarget);
    const clinicDescription = formData.get('clinicDescription') as string;
    const targetAudience = formData.get('targetAudience') as string;

    try {
      const result = await getFaqsAction({ clinicDescription, targetAudience });
      setFaqs(result.faqs);
    } catch (error) {
      console.error('Failed to generate FAQs:', error);
      // You could show a toast notification here
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 sm:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Generate FAQs</CardTitle>
              <CardDescription>
                Describe your clinic and target audience to generate relevant FAQs using AI.
              </CardDescription>
            </CardHeader>
            <form onSubmit={handleSubmit}>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="clinicDescription">Clinic Description</Label>
                  <Textarea
                    id="clinicDescription"
                    name="clinicDescription"
                    placeholder="e.g., A modern clinic specializing in family medicine and pediatrics."
                    defaultValue="A modern clinic specializing in family medicine and pediatrics, offering services like general checkups, vaccinations, and minor procedures. We focus on providing personalized and preventative care in a friendly environment."
                    rows={5}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="targetAudience">Target Audience</Label>
                  <Textarea
                    id="targetAudience"
                    name="targetAudience"
                    placeholder="e.g., Young families and elderly patients in the local community."
                    defaultValue="Young families with children, working professionals, and elderly patients in the suburban neighborhood of Willow Creek."
                    rows={3}
                    required
                  />
                </div>
              </CardContent>
              <CardFooter>
                <Button type="submit" disabled={isLoading} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                  {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {isLoading ? 'Generating...' : 'Generate FAQs'}
                </Button>
              </CardFooter>
            </form>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <h2 className="font-headline text-3xl md:text-4xl font-bold mb-6">Frequently Asked Questions</h2>
          {isLoading && (
             <div className="space-y-4">
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
            </div>
          )}

          {!isLoading && faqs.length === 0 && (
            <div className="flex items-center justify-center h-64 border-2 border-dashed rounded-lg">
                <p className="text-muted-foreground">Your generated FAQs will appear here.</p>
            </div>
          )}

          {faqs.length > 0 && (
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger className="font-headline text-left">{faq.question}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          )}
        </div>
      </div>
    </div>
  );
}
