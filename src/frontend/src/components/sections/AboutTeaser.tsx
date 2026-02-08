import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Award, Users, Music } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import Reveal from '@/components/motion/Reveal';

export default function AboutTeaser() {
  const highlights = [
    { icon: Award, label: 'Since 2008' },
    { icon: Users, label: 'Expert Faculty' },
    { icon: Music, label: '20+ Dance Styles' },
  ];

  return (
    <section className="border-y border-border/40 bg-card py-20">
      <div className="container">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="mb-12 text-center">
              <Badge className="mb-4 bg-neon-primary/10 text-neon-primary hover:bg-neon-primary/20">
                About Us
              </Badge>
              <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
                Welcome to <span className="text-neon-primary">Dance Universe Institute</span>
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <Reveal delay={0.1}>
              <div className="space-y-6">
                <p className="text-lg text-muted-foreground">
                  Founded in 2008 by renowned choreographer <span className="font-semibold text-foreground">Mr. Sagar Hanuman Alchetti</span>,
                  Dance Universe Institute has become Ahmednagar's most trusted name in dance education.
                </p>
                <p className="text-muted-foreground">
                  With over 10 years of excellence, we offer comprehensive training in more than 20 dance styles,
                  from Bollywood and Hip Hop to Classical and Contemporary. Our mission is to build confidence,
                  nurture talent, and create a vibrant community of dancers.
                </p>
                <p className="text-muted-foreground">
                  We also provide professional choreography services for events, schools, and special functions,
                  bringing creativity and energy to every performance.
                </p>
                <Button asChild className="bg-neon-primary text-background hover:bg-neon-primary/90">
                  <Link to="/about">Learn More About Us</Link>
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <Card className="border-border/40 bg-background/50 backdrop-blur">
                <CardContent className="p-8">
                  <div className="space-y-6">
                    {highlights.map((item, index) => (
                      <div key={index} className="flex items-center gap-4">
                        <div className="flex-shrink-0 rounded-lg bg-neon-primary/10 p-3 text-neon-primary">
                          <item.icon className="h-6 w-6" />
                        </div>
                        <span className="text-lg font-semibold">{item.label}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
