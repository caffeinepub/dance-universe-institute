import { Card, CardContent } from '@/components/ui/card';
import { Music, Baby, Users, Sparkles, Heart } from 'lucide-react';
import Reveal from '@/components/motion/Reveal';

export default function Services() {
  const services = [
    {
      icon: Music,
      title: 'Regular Dance Classes',
      description: 'Comprehensive dance training across multiple styles for all skill levels.',
    },
    {
      icon: Baby,
      title: 'Kids Dance Programs',
      description: 'Age-appropriate classes designed to nurture young talent and creativity.',
    },
    {
      icon: Users,
      title: 'Women-Focused Dance Classes',
      description: 'Empowering dance sessions tailored for women of all ages and backgrounds.',
    },
    {
      icon: Sparkles,
      title: 'Choreography Services',
      description: 'Professional choreography for events, schools, functions, and special occasions.',
    },
    {
      icon: Heart,
      title: 'Meditation & Fitness Sessions',
      description: 'Holistic wellness programs combining movement, meditation, and mindfulness.',
    },
  ];

  return (
    <section className="py-20">
      <div className="container">
        <Reveal>
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Our <span className="text-neon-primary">Services</span>
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              From regular classes to professional choreography, we offer a complete range of dance services.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={index} delay={index * 0.1}>
              <Card className="group h-full border-border/40 bg-card/50 backdrop-blur transition-all hover:border-neon-accent/50 hover:shadow-lg hover:shadow-neon-accent/10">
                <CardContent className="p-6">
                  <div className="mb-4 inline-flex rounded-lg bg-neon-accent/10 p-3 text-neon-accent transition-colors group-hover:bg-neon-accent/20">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{service.title}</h3>
                  <p className="text-sm text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
