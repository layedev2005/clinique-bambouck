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
      console.error('Échec de la génération des FAQ:', error);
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
              <CardTitle className="font-headline text-2xl">Générer des FAQ</CardTitle>
              <CardDescription>
                Décrivez votre clinique et votre public cible pour générer des FAQ pertinentes à l'aide de l'IA.
              </CardDescription>
            </CardHeader>
            <form onSubmit={handleSubmit}>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="clinicDescription">Description de la clinique</Label>
                  <Textarea
                    id="clinicDescription"
                    name="clinicDescription"
                    placeholder="par exemple, une clinique moderne spécialisée en médecine familiale et pédiatrie."
                    defaultValue="Une clinique moderne spécialisée en médecine familiale et pédiatrie, offrant des services tels que des bilans de santé généraux, des vaccinations et des interventions mineures. Nous nous concentrons sur la fourniture de soins personnalisés et préventifs dans un environnement convivial."
                    rows={5}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="targetAudience">Public cible</Label>
                  <Textarea
                    id="targetAudience"
                    name="targetAudience"
                    placeholder="par exemple, jeunes familles et patients âgés de la communauté locale."
                    defaultValue="Jeunes familles avec enfants, professionnels en activité et patients âgés du quartier de banlieue de Willow Creek."
                    rows={3}
                    required
                  />
                </div>
              </CardContent>
              <CardFooter>
                <Button type="submit" disabled={isLoading} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                  {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {isLoading ? 'Génération...' : 'Générer des FAQ'}
                </Button>
              </CardFooter>
            </form>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <h2 className="font-headline text-3xl md:text-4xl font-bold mb-6">Foire aux questions</h2>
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
                <p className="text-muted-foreground">Vos FAQ générées apparaîtront ici.</p>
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
