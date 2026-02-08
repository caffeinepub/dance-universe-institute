import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Reveal from '@/components/motion/Reveal';
import { Award, Users, Heart, Sparkles } from 'lucide-react';

export default function AboutPage() {
  useDocumentMeta(
    'About Us - Dance Universe Institute',
    'Learn about Dance Universe Institute, founded by Mr. Sagar Hanuman Alchetti in 2008. Over 10 years of excellence in dance education and professional choreography services in Ahmednagar.'
  );

  const milestones = [
    {
      icon: Award,
      title: '10+ Years of Excellence',
      description: 'Since 2008, we have been nurturing talent and building confidence through dance.',
    },
    {
      icon: Users,
      title: 'Community Trust',
      description: 'Widely recognized and trusted across Ahmednagar and Ahilyanagar region.',
    },
    {
      icon: Heart,
      title: 'Professional Choreography',
      description: 'Expert choreography services for events, schools, functions, and special occasions.',
    },
    {
      icon: Sparkles,
      title: 'Holistic Development',
      description: 'Focus on personality development, confidence building, and ethical teaching.',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/40 bg-gradient-to-b from-background to-card py-20">
        <div className="container">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <Badge className="mb-4 bg-neon-primary/10 text-neon-primary hover:bg-neon-primary/20">
                Established 2008
              </Badge>
              <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Our <span className="text-neon-primary">Story</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                Dance Universe Institute is more than just a dance school—it's a community where passion meets excellence,
                and dreams take flight through movement.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Founder Spotlight */}
      <section className="border-b border-border/40 py-20">
        <div className="container">
          <Reveal>
            <div className="mx-auto max-w-4xl">
              <Card className="overflow-hidden border-border/40 bg-card/50 backdrop-blur">
                <CardContent className="p-8 md:p-12">
                  <div className="grid gap-8 md:grid-cols-2 md:items-center">
                    <div className="space-y-4">
                      <Badge className="bg-neon-accent/10 text-neon-accent hover:bg-neon-accent/20">
                        Founder & Choreographer
                      </Badge>
                      <h2 className="text-3xl font-bold">Mr. Sagar Hanuman Alchetti</h2>
                      <p className="text-muted-foreground">
                        With over a decade of experience in dance education and choreography, Mr. Sagar Alchetti has
                        transformed countless lives through the art of dance. His vision of making dance accessible to
                        everyone—from children to adults—has made Dance Universe Institute a household name in Ahmednagar.
                      </p>
                      <p className="text-muted-foreground">
                        His expertise spans across 20+ dance styles, and his commitment to ethical teaching and student
                        development has earned the trust of hundreds of families in the region.
                      </p>
                    </div>
                    <div className="relative aspect-square overflow-hidden rounded-lg bg-gradient-to-br from-neon-primary/20 to-neon-accent/20">
                      <div className="flex h-full items-center justify-center">
                        <div className="text-center">
                          <div className="mb-4 text-6xl font-bold text-neon-primary">10+</div>
                          <div className="text-lg text-muted-foreground">Years of Excellence</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20">
        <div className="container">
          <Reveal>
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
                Why Choose <span className="text-neon-primary">Dance Universe</span>
              </h2>
              <p className="mx-auto max-w-2xl text-muted-foreground">
                Our commitment to excellence and holistic development sets us apart.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {milestones.map((milestone, index) => (
              <Reveal key={index} delay={index * 0.1}>
                <Card className="group h-full border-border/40 bg-card/50 backdrop-blur transition-all hover:border-neon-primary/50 hover:shadow-lg hover:shadow-neon-primary/10">
                  <CardContent className="p-6">
                    <div className="mb-4 inline-flex rounded-lg bg-neon-primary/10 p-3 text-neon-primary transition-colors group-hover:bg-neon-primary/20">
                      <milestone.icon className="h-6 w-6" />
                    </div>
                    <h3 className="mb-2 text-lg font-semibold">{milestone.title}</h3>
                    <p className="text-sm text-muted-foreground">{milestone.description}</p>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="border-t border-border/40 bg-gradient-to-b from-card to-background py-20">
        <div className="container">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl">
                Our <span className="text-neon-primary">Mission</span>
              </h2>
              <p className="mb-4 text-lg text-muted-foreground">
                To empower individuals through the transformative power of dance, fostering confidence, creativity, and
                community. We believe that dance is not just about movement—it's about self-expression, discipline, and joy.
              </p>
              <p className="text-lg text-muted-foreground">
                Located in the heart of Ahmednagar at Savedi, we serve the entire Ahilyanagar region with dedication,
                passion, and a commitment to excellence that has stood the test of time.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
