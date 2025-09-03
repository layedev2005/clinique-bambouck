import Link from "next/link";
import { Stethoscope, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Stethoscope className="h-6 w-6 text-primary" />
              <span className="font-headline text-lg font-semibold text-foreground">
                Clinique Bambouck
              </span>
            </Link>
            <p className="text-muted-foreground max-w-sm">
              Dédié à fournir des soins de santé compatissants et complets pour vous et votre famille.
            </p>
          </div>
          <div>
            <h3 className="font-headline text-md font-semibold mb-4">Liens rapides</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-muted-foreground hover:text-primary transition-colors">Accueil</Link></li>
              <li><Link href="/appointment" className="text-muted-foreground hover:text-primary transition-colors">Rendez-vous</Link></li>
              <li><Link href="/faq" className="text-muted-foreground hover:text-primary transition-colors">FAQ</Link></li>
              <li><Link href="/#services" className="text-muted-foreground hover:text-primary transition-colors">Services</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-headline text-md font-semibold mb-4">Contactez-nous</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 mt-1 text-primary shrink-0" />
                <span className="text-muted-foreground">123 Health St, Wellness City, 12345</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span className="text-muted-foreground">(123) 456-7890</span>
              </li>
               <li className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span className="text-muted-foreground">contact@bambouckclinic.com</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Assistant Clinique Bambouck. Tous les droits sont réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
