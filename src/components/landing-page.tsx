import Image from 'next/image';
import Link from 'next/link';
import { UtensilsCrossed, CalendarDays, PartyPopper } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { menu, MenuCategory } from '@/lib/data';
import { ReservationForm } from './reservation-form';
import { EventForm } from './event-form';
import { Header } from './header';
import { Footer } from './footer';

function Section({ id, children, className }: { id: string; children: React.ReactNode, className?: string }) {
  return (
    <section id={id} className={`w-full py-16 md:py-24 lg:py-32 animate-in fade-in duration-700 ${className || ''}`}>
      <div className="container mx-auto px-4 md:px-6">
        {children}
      </div>
    </section>
  );
}

function SectionHeading({ icon, title, description }: { icon: React.ReactNode; title: string; description: string; }) {
  return (
    <div className="mx-auto mb-12 flex max-w-2xl flex-col items-center gap-4 text-center">
      <div className="flex items-center justify-center rounded-full bg-primary/10 p-3">
        {icon}
      </div>
      <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
        {title}
      </h2>
      <p className="text-lg text-muted-foreground">{description}</p>
    </div>
  );
}

export default function LandingPage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');

  const findImage = (imageId: string) => {
    return PlaceHolderImages.find((img) => img.id === imageId);
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section id="home" className="relative h-[80vh] w-full md:h-[90vh]">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
            <div className="container mx-auto px-4 md:px-6 animate-in fade-in slide-in-from-bottom-12 duration-1000">
              <h1 className="font-headline text-5xl font-bold tracking-tight md:text-7xl lg:text-8xl">
                Velvet Room
              </h1>
              <p className="mt-4 max-w-2xl text-lg md:text-xl">
                Where every bite tells a story of passion and flavor.
              </p>
              <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="#reservations">Make a Reservation</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Menu Section */}
        <Section id="menu" className="bg-card">
          <SectionHeading 
            icon={<UtensilsCrossed className="h-8 w-8 text-primary" />}
            title="Our Menu"
            description="Crafted with the freshest ingredients and a dash of culinary magic."
          />
          <Tabs defaultValue={menu[0].name} className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto">
              {menu.map((category) => (
                <TabsTrigger key={category.name} value={category.name} className="py-2">{category.name}</TabsTrigger>
              ))}
            </TabsList>
            {menu.map((category: MenuCategory) => (
              <TabsContent key={category.name} value={category.name}>
                <div className="grid grid-cols-1 gap-8 pt-8 md:grid-cols-2 lg:grid-cols-3">
                  {category.items.map((item) => {
                    const itemImage = findImage(item.imageId);
                    return (
                    <Card key={item.name} className="overflow-hidden shadow-lg transition-transform duration-300 hover:scale-105">
                      {itemImage && (
                        <Image
                          src={itemImage.imageUrl}
                          alt={item.name}
                          width={400}
                          height={300}
                          className="h-48 w-full object-cover"
                          data-ai-hint={itemImage.imageHint}
                        />
                      )}
                      <CardHeader>
                        <div className="flex items-baseline justify-between">
                            <CardTitle className="font-headline text-xl">{item.name}</CardTitle>
                            <p className="text-lg font-semibold text-primary">{item.price}</p>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <CardDescription>{item.description}</CardDescription>
                      </CardContent>
                    </Card>
                  )})}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </Section>

        {/* Reservation Section */}
        <Section id="reservations">
          <SectionHeading 
            icon={<CalendarDays className="h-8 w-8 text-primary" />}
            title="Reserve Your Table"
            description="Book your dining experience with us. Use our AI assistant to find the perfect time."
          />
          <div className="mx-auto max-w-2xl">
            <Card className="shadow-2xl">
              <CardContent className="p-6 md:p-8">
                <ReservationForm />
              </CardContent>
            </Card>
          </div>
        </Section>
        
        {/* Event Booking Section */}
        <Section id="events" className="bg-card">
          <SectionHeading 
            icon={<PartyPopper className="h-8 w-8 text-primary" />}
            title="Book Your Event"
            description="Host your special occasions in our elegant event space. Let us make it memorable."
          />
          <div className="mx-auto max-w-4xl">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
                <div>
                  <h3 className="font-headline text-2xl font-bold mb-4">Host with Elegance</h3>
                  <p className="text-muted-foreground mb-4">Our private event space is perfect for birthdays, corporate events, and celebrations. With customizable menus and dedicated staff, we ensure your event is a resounding success.</p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2">
                    <li>Capacity for up to 50 guests</li>
                    <li>Customizable food and drink packages</li>
                    <li>Audio-visual equipment available</li>
                    <li>Personalized service</li>
                  </ul>
                </div>
                <Card className="shadow-2xl">
                    <CardContent className="p-6 md:p-8">
                        <EventForm />
                    </CardContent>
                </Card>
             </div>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
