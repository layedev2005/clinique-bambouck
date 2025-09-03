import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HeartPulse, Pill, Microscope, Activity, Phone, Mail, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const services = [
    {
      icon: <HeartPulse className="w-10 h-10 text-primary" />,
      title: "Cardiologie",
      description: "Des soins experts pour la santé de votre cœur. Nous offrons des diagnostics et des options de traitement avancés.",
    },
    {
      icon: <Pill className="w-10 h-10 text-primary" />,
      title: "Pharmacie",
      description: "Pharmacie pratique sur place pour exécuter rapidement et facilement vos ordonnances.",
    },
    {
      icon: <Microscope className="w-10 h-10 text-primary" />,
      title: "Laboratoire",
      description: "Laboratoire à la pointe de la technologie pour des résultats de tests de diagnostic précis et rapides.",
    },
    {
      icon: <Activity className="w-10 h-10 text-primary" />,
      title: "Bilan de santé général",
      description: "Bilans de santé complets pour surveiller et maintenir votre bien-être général.",
    },
  ];

  return (
    <div className="flex flex-col">
      <section className="bg-card py-20 sm:py-32">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
                Votre Santé, Notre Priorité
              </h1>
              <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0">
                Bienvenue à la Clinique Bambouck. Nous nous engageons à fournir des soins de santé compatissants et complets pour vous et votre famille.
              </p>
              <div className="mt-10">
                <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                  <Link href="/appointment">Prendre un rendez-vous</Link>
                </Button>
              </div>
            </div>
            <div className="relative h-64 md:h-96 lg:h-auto lg:aspect-square rounded-2xl overflow-hidden shadow-2xl">
               <Image
                  src="https://picsum.photos/800/800"
                  alt="Patient heureux à la Clinique Bambouck"
                  fill
                  className="object-cover"
                  data-ai-hint="smiling doctor"
                />
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-20 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Nos Services</h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              Nous offrons une large gamme de services médicaux pour répondre à vos besoins de santé.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="items-center">
                  {service.icon}
                  <CardTitle className="font-headline mt-4">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

       <section id="contact" className="py-20 sm:py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Contactez-nous</h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
             Nous sommes là pour vous aider. Contactez-nous pour toute demande ou pour planifier une visite.
            </p>
          </div>
          <div className="mt-16 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <div className="bg-background p-4 rounded-full">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-headline text-xl font-semibold mt-4">Adresse</h3>
              <p className="text-muted-foreground mt-2">123 Health St, Wellness City, 12345</p>
            </div>
            <div className="flex flex-col items-center">
               <div className="bg-background p-4 rounded-full">
                <Phone className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-headline text-xl font-semibold mt-4">Téléphone</h3>
              <p className="text-muted-foreground mt-2">(123) 456-7890</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-background p-4 rounded-full">
                <Mail className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-headline text-xl font-semibold mt-4">Email</h3>
              <p className="text-muted-foreground mt-2">contact@bambouckclinic.com</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
