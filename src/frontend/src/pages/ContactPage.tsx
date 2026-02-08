import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Reveal from '@/components/motion/Reveal';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import EnquiryWhatsAppForm from '@/components/contact/EnquiryWhatsAppForm';
import { buildWhatsAppLink } from '@/lib/cta';

export default function ContactPage() {
  useDocumentMeta(
    'Contact Us - Dance Universe Institute',
    'Get in touch with Dance Universe Institute. Visit us at Savedi, Ahilyanagar or call +91 8983984999. We are here to answer all your queries about dance classes and enrollment.'
  );

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      content: 'Basement of Keshar Villa, Sadhana Society, Professor Chowk, Savedi, Ahilyanagar – 414003',
    },
    {
      icon: Phone,
      title: 'Call Us',
      content: (
        <div className="space-y-1">
          <a href="tel:+918983984999" className="block hover:text-neon-primary">
            +91 8983984999
          </a>
          <a href="tel:+919637139552" className="block hover:text-neon-primary">
            +91 9637139552
          </a>
        </div>
      ),
    },
    {
      icon: Mail,
      title: 'Email Us',
      content: (
        <div className="space-y-1">
          <a href="mailto:danceuniversal.studio@gmail.com" className="block hover:text-neon-primary">
            danceuniversal.studio@gmail.com
          </a>
          <a href="mailto:sagaralchetti@gmail.com" className="block hover:text-neon-primary">
            sagaralchetti@gmail.com
          </a>
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/40 bg-gradient-to-b from-background to-card py-20">
        <div className="container">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Get In <span className="text-neon-primary">Touch</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-20">
        <div className="container">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-8 lg:grid-cols-2">
              {/* Contact Information */}
              <div className="space-y-6">
                <Reveal>
                  <h2 className="mb-6 text-2xl font-bold">Contact Information</h2>
                </Reveal>
                {contactInfo.map((info, index) => (
                  <Reveal key={index} delay={index * 0.1}>
                    <Card className="border-border/40 bg-card/50 backdrop-blur">
                      <CardContent className="flex gap-4 p-6">
                        <div className="flex-shrink-0">
                          <div className="inline-flex rounded-lg bg-neon-primary/10 p-3 text-neon-primary">
                            <info.icon className="h-6 w-6" />
                          </div>
                        </div>
                        <div>
                          <h3 className="mb-2 font-semibold">{info.title}</h3>
                          <div className="text-sm text-muted-foreground">{info.content}</div>
                        </div>
                      </CardContent>
                    </Card>
                  </Reveal>
                ))}

                <Reveal delay={0.3}>
                  <Button
                    size="lg"
                    onClick={() => window.open(buildWhatsAppLink('Hello! I would like to know more about Dance Universe Institute.'), '_blank')}
                    className="w-full bg-neon-primary text-background hover:bg-neon-primary/90"
                  >
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Chat on WhatsApp
                  </Button>
                </Reveal>
              </div>

              {/* Enquiry Form */}
              <Reveal delay={0.2}>
                <EnquiryWhatsAppForm />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="border-t border-border/40 py-20">
        <div className="container">
          <Reveal>
            <div className="mx-auto max-w-6xl">
              <h2 className="mb-6 text-center text-2xl font-bold">Find Us Here</h2>
              <div className="overflow-hidden rounded-lg border border-border/40">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3767.8!2d74.7!3d19.1!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDA2JzAwLjAiTiA3NMKwNDInMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Dance Universe Institute Location"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
