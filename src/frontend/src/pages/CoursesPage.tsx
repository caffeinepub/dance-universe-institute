import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Reveal from '@/components/motion/Reveal';
import { Clock, Users, Sparkles, MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '@/lib/cta';

export default function CoursesPage() {
  useDocumentMeta(
    'Courses & Batches - Dance Universe Institute',
    'Explore our dance courses and batch timings. Kids batches available on weekdays and weekends. Limited seats available. New batch starting soon!'
  );

  const batches = [
    {
      title: 'Weekdays Kids Batch',
      time: '6:00 PM – 7:00 PM',
      days: 'Monday to Friday',
      ageGroup: 'Ages 5-15',
      highlight: 'Most Popular',
    },
    {
      title: 'Weekends Kids Batch',
      time: '6:00 PM – 7:30 PM',
      days: 'Saturday & Sunday',
      ageGroup: 'Ages 5-15',
      highlight: 'Extended Sessions',
    },
  ];

  const handleWhatsAppEnquiry = () => {
    window.open(buildWhatsAppLink('I would like to enquire about course enrollment at Dance Universe Institute.'), '_blank');
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/40 bg-gradient-to-b from-background to-card py-20">
        <div className="container">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <Badge className="mb-4 bg-neon-accent/10 text-neon-accent hover:bg-neon-accent/20">
                <Sparkles className="mr-1 h-3 w-3" />
                New Batch Starting Soon
              </Badge>
              <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Courses & <span className="text-neon-primary">Batches</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                Join our expertly designed dance programs tailored for kids. Limited seats available!
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Batches Section */}
      <section id="batches" className="py-20">
        <div className="container">
          <div className="mx-auto max-w-5xl">
            <Reveal>
              <div className="mb-12 text-center">
                <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
                  Available <span className="text-neon-primary">Batches</span>
                </h2>
                <p className="text-muted-foreground">
                  Choose the batch that fits your schedule. All batches include comprehensive training across multiple dance styles.
                </p>
              </div>
            </Reveal>

            <div className="grid gap-6 md:grid-cols-2">
              {batches.map((batch, index) => (
                <Reveal key={index} delay={index * 0.1}>
                  <Card className="group relative overflow-hidden border-border/40 bg-card/50 backdrop-blur transition-all hover:border-neon-primary/50 hover:shadow-lg hover:shadow-neon-primary/10">
                    {batch.highlight && (
                      <div className="absolute right-0 top-0">
                        <Badge className="rounded-bl-lg rounded-tr-lg border-0 bg-neon-accent text-background">
                          {batch.highlight}
                        </Badge>
                      </div>
                    )}
                    <CardHeader>
                      <CardTitle className="text-2xl">{batch.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="h-5 w-5 text-neon-primary" />
                        <span className="text-lg font-semibold text-foreground">{batch.time}</span>
                      </div>
                      <div className="space-y-2 text-sm text-muted-foreground">
                        <p>📅 {batch.days}</p>
                        <p>👥 {batch.ageGroup}</p>
                      </div>
                      <div className="pt-4">
                        <Badge variant="outline" className="border-neon-accent/50 text-neon-accent">
                          <Users className="mr-1 h-3 w-3" />
                          Limited Seats Available
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.3}>
              <div className="mt-12 text-center">
                <Button
                  size="lg"
                  onClick={handleWhatsAppEnquiry}
                  className="bg-neon-primary text-background hover:bg-neon-primary/90"
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Enquire on WhatsApp
                </Button>
                <p className="mt-4 text-sm text-muted-foreground">
                  Or call us at{' '}
                  <a href="tel:+918983984999" className="font-medium text-neon-primary hover:underline">
                    +91 8983984999
                  </a>
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* What You'll Learn */}
      <section className="border-t border-border/40 bg-gradient-to-b from-card to-background py-20">
        <div className="container">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl">
                What You'll <span className="text-neon-primary">Learn</span>
              </h2>
              <div className="grid gap-4 text-left sm:grid-cols-2">
                {[
                  'Bollywood & Contemporary Dance',
                  'Hip Hop & Freestyle',
                  'Classical & Semi-Classical',
                  'Stage Performance Skills',
                  'Confidence & Self-Expression',
                  'Fitness & Flexibility',
                  'Choreography Basics',
                  'Meditation & Mindfulness',
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-neon-primary" />
                    <span className="text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
