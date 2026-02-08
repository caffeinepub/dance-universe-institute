import { Button } from '@/components/ui/button';
import { Phone, MessageCircle } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';
import { buildWhatsAppLink } from '@/lib/cta';
import Reveal from '@/components/motion/Reveal';

export default function CTABand() {
  const navigate = useNavigate();

  const handleWhatsApp = () => {
    window.open(buildWhatsAppLink('I would like to enquire about enrolling at Dance Universe Institute.'), '_blank');
  };

  const handleContact = () => {
    navigate({ to: '/contact' });
  };

  return (
    <section className="py-20">
      <div className="container">
        <Reveal>
          <div className="mx-auto max-w-4xl rounded-2xl border border-neon-primary/20 bg-gradient-to-br from-neon-primary/10 to-neon-accent/10 p-8 text-center backdrop-blur md:p-12">
            <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to Start Your <span className="text-neon-primary">Dance Journey?</span>
            </h2>
            <p className="mb-8 text-lg text-muted-foreground">
              Join hundreds of students who have transformed their lives through dance. Limited seats available!
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                size="lg"
                onClick={handleWhatsApp}
                className="w-full bg-neon-primary text-background hover:bg-neon-primary/90 sm:w-auto"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Enquire on WhatsApp
              </Button>
              <Button
                size="lg"
                onClick={handleContact}
                variant="outline"
                className="w-full border-neon-primary/50 text-neon-primary hover:bg-neon-primary/10 sm:w-auto"
              >
                <Phone className="mr-2 h-5 w-5" />
                Contact Us
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
