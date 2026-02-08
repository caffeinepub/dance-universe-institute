import { Card, CardContent } from '@/components/ui/card';
import { Activity, Users, Heart, Sparkles, Shield, Smile } from 'lucide-react';
import Reveal from '@/components/motion/Reveal';

export default function FeaturesBenefits() {
  const features = [
    {
      icon: Activity,
      title: 'Regular Exercise & Stage Showcases',
      description: 'Stay fit and perform on stage to build confidence and showcase your talent.',
    },
    {
      icon: Users,
      title: 'Child Personality Development',
      description: 'Nurture creativity, discipline, and social skills through structured dance programs.',
    },
    {
      icon: Heart,
      title: 'Meditation & Mindfulness',
      description: 'Integrate mind-body wellness with meditation and mindful movement practices.',
    },
    {
      icon: Sparkles,
      title: 'Confidence Building',
      description: 'Develop self-esteem and stage presence through performance opportunities.',
    },
    {
      icon: Shield,
      title: 'Ethical & Transparent Teaching',
      description: 'Learn in a safe, supportive environment with clear communication and integrity.',
    },
    {
      icon: Smile,
      title: 'Parent Satisfaction Focus',
      description: 'We prioritize parent involvement and ensure visible progress in every student.',
    },
  ];

  return (
    <section className="border-y border-border/40 bg-card py-20">
      <div className="container">
        <Reveal>
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Features & <span className="text-neon-primary">Benefits</span>
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              More than just dance lessons—we focus on holistic development and lifelong skills.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Reveal key={index} delay={index * 0.1}>
              <Card className="group h-full border-border/40 bg-background/50 backdrop-blur transition-all hover:border-neon-primary/50 hover:shadow-lg hover:shadow-neon-primary/10">
                <CardContent className="p-6">
                  <div className="mb-4 inline-flex rounded-lg bg-neon-primary/10 p-3 text-neon-primary transition-colors group-hover:bg-neon-primary/20">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
