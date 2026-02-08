import { Card, CardContent } from '@/components/ui/card';
import Reveal from '@/components/motion/Reveal';

export default function DanceStylesGrid() {
  const danceStyles = [
    'Bollywood',
    'Freestyle',
    'Hip Hop',
    'Contemporary',
    'Classical',
    'Semi-Classical',
    'Folk',
    'Garba & Dandia',
    'Salsa & Latin',
    'Jazz',
    'Break Dance',
    'Locking & Popping',
    'Krumping',
    'B-Boying',
    'Acrobatic Dance',
    'Tap Dance',
    'Ballroom',
    'Rajasthani',
    'Western Dance',
    'Meditation Dance',
  ];

  return (
    <section className="py-20">
      <div className="container">
        <Reveal>
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Explore <span className="text-neon-primary">Dance Styles</span>
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Master over 20 different dance styles with expert guidance and personalized attention.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {danceStyles.map((style, index) => (
            <Reveal key={index} delay={index * 0.02}>
              <Card className="group cursor-pointer border-border/40 bg-card/50 backdrop-blur transition-all hover:scale-105 hover:border-neon-primary/50 hover:shadow-lg hover:shadow-neon-primary/10">
                <CardContent className="flex items-center gap-3 p-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-neon-primary/10 text-neon-primary transition-colors group-hover:bg-neon-primary/20">
                    <span className="text-lg">💃</span>
                  </div>
                  <span className="font-medium">{style}</span>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
