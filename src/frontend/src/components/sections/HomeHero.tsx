import { Button } from '@/components/ui/button';
import { Phone, MessageCircle, Sparkles } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';
import { buildWhatsAppLink } from '@/lib/cta';

export default function HomeHero() {
  const navigate = useNavigate();

  const handleCall = () => {
    window.location.href = 'tel:+918983984999';
  };

  const handleWhatsApp = () => {
    window.open(buildWhatsAppLink('Hello! I would like to know more about Dance Universe Institute.'), '_blank');
  };

  const handleEnroll = () => {
    navigate({ to: '/courses' });
  };

  return (
    <section className="relative overflow-hidden bg-background">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="/assets/generated/hero-bg.dim_1920x1080.png"
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/80 to-background" />
      </div>

      {/* Content */}
      <div className="container relative py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-neon-primary/20 bg-neon-primary/10 px-4 py-2 text-sm font-medium text-neon-primary backdrop-blur">
            <Sparkles className="h-4 w-4" />
            10+ Years of Excellence Since 2008
          </div>

          <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Step Into Confidence.
            <br />
            <span className="text-neon-primary">Dance Into Excellence.</span>
          </h1>

          <p className="mb-10 text-lg text-muted-foreground sm:text-xl">
            Join Ahmednagar's most trusted dance institute. Expert training in 20+ dance styles for kids, youth, and
            women. Professional choreography by Mr. Sagar Alchetti.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              onClick={handleCall}
              variant="outline"
              className="w-full border-neon-primary/50 text-neon-primary hover:bg-neon-primary/10 sm:w-auto"
            >
              <Phone className="mr-2 h-5 w-5" />
              Call Now
            </Button>
            <Button
              size="lg"
              onClick={handleWhatsApp}
              variant="outline"
              className="w-full border-neon-accent/50 text-neon-accent hover:bg-neon-accent/10 sm:w-auto"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              WhatsApp Enquiry
            </Button>
            <Button
              size="lg"
              onClick={handleEnroll}
              className="w-full bg-neon-primary text-background hover:bg-neon-primary/90 sm:w-auto"
            >
              Enroll Now
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
