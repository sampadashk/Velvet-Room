import Image from 'next/image';
import Link from 'next/link';
import { Phone, Mail, MapPin, ChefHat } from 'lucide-react';
import { contactInfo } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Footer() {
  const mapImage = PlaceHolderImages.find((img) => img.id === 'map');

  return (
    <footer id="contact" className="bg-card/80 border-t">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 px-4 py-16 md:px-6">
        <div className="flex flex-col gap-4">
          <Link href="#home" className="flex items-center gap-2">
            <ChefHat className="h-8 w-8 text-primary" />
            <span className="text-2xl font-headline font-bold">Velvet Room</span>
          </Link>
          <p className="text-muted-foreground">
            Experience culinary excellence and warm hospitality.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="font-headline text-xl font-semibold">Contact Us</h3>
          <div className="flex flex-col gap-2 text-muted-foreground">
            <a href={`mailto:${contactInfo.email}`} className="flex items-center gap-3 hover:text-primary">
              <Mail className="h-5 w-5" />
              <span>{contactInfo.email}</span>
            </a>
            <a href={`tel:${contactInfo.phone}`} className="flex items-center gap-3 hover:text-primary">
              <Phone className="h-5 w-5" />
              <span>{contactInfo.phone}</span>
            </a>
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5" />
              <span>{contactInfo.address}</span>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col gap-4">
          <h3 className="font-headline text-xl font-semibold">Location</h3>
          {mapImage && (
            <div className="overflow-hidden rounded-lg border">
                <Image
                    src={mapImage.imageUrl}
                    alt={mapImage.description}
                    width={600}
                    height={400}
                    data-ai-hint={mapImage.imageHint}
                    className="h-auto w-full"
                />
            </div>
          )}
        </div>
      </div>
      <div className="border-t">
        <div className="container mx-auto flex flex-wrap items-center justify-between gap-4 px-4 py-6 md:px-6">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Velvet Room. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
