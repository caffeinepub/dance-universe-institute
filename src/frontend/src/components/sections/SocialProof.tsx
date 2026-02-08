import { Card, CardContent } from '@/components/ui/card';
import { Calendar, Users, Award, MapPin } from 'lucide-react';
import Reveal from '@/components/motion/Reveal';

export default function SocialProof() {
  const stats = [
    {
      icon: Calendar,
      value: 'Since 2008',
      label: 'Years of Excellence',
      description: 'Over a decade of transforming lives through dance',
    },
    {
      icon: Users,
      value: '500+',
      label: 'Happy Students',
      description: 'Students and parents trust us for quality education',
    },
    {
      icon: Award,
      value: '20+',
      label: 'Dance Styles',
      description: 'Comprehensive training across diverse dance forms',
    },
    {
      icon: MapPin,
      value: 'Ahmednagar',
      label: 'Community Trust',
      description: 'Widely connected across the Ahilyanagar region',
    },
  ];

  return (
    <section className="border-y border-border/40 bg-gradient-to-b from-card to-background py-20">
      <div className="container">
        <Reveal>
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Trusted by the <span className="text-neon-primary">Community</span>
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Our commitment to excellence has earned us the trust of hundreds of families.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Reveal key={index} delay={index * 0.1}>
              <Card className="border-border/40 bg-card/50 text-center backdrop-blur">
                <CardContent className="p-6">
                  <div className="mb-4 inline-flex rounded-lg bg-neon-primary/10 p-3 text-neon-primary">
                    <stat.icon className="h-8 w-8" />
                  </div>
                  <div className="mb-2 text-3xl font-bold text-neon-primary">{stat.value}</div>
                  <div className="mb-2 font-semibold">{stat.label}</div>
                  <p className="text-sm text-muted-foreground">{stat.description}</p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
