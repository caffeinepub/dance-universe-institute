import { SiFacebook, SiInstagram, SiYoutube, SiLinkedin, SiTelegram, SiX } from 'react-icons/si';
import { Heart, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Footer() {
  const socialLinks = [
    { icon: SiFacebook, label: 'Facebook', href: '#' },
    { icon: SiInstagram, label: 'Instagram', href: '#' },
    { icon: SiYoutube, label: 'YouTube', href: '#' },
    { icon: SiLinkedin, label: 'LinkedIn', href: '#' },
    { icon: SiTelegram, label: 'Telegram', href: '#' },
    { icon: SiX, label: 'X (Twitter)', href: '#' },
  ];

  return (
    <footer className="border-t border-border/40 bg-card">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src="/assets/generated/du-logo.dim_512x512.png" alt="Dance Universe Institute" className="h-10 w-10" />
              <span className="text-lg font-bold text-neon-primary">Dance Universe</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Step Into Confidence. Dance Into Excellence.
            </p>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Contact</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <a href="tel:+918983984999" className="flex items-center gap-2 transition-colors hover:text-neon-primary">
                <Phone className="h-4 w-4" />
                +91 8983984999
              </a>
              <a href="mailto:danceuniversal.studio@gmail.com" className="flex items-center gap-2 transition-colors hover:text-neon-primary">
                <Mail className="h-4 w-4" />
                danceuniversal.studio@gmail.com
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Quick Links</h3>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <a href="/" className="transition-colors hover:text-neon-primary">Home</a>
              <a href="/about" className="transition-colors hover:text-neon-primary">About Us</a>
              <a href="/courses" className="transition-colors hover:text-neon-primary">Courses</a>
              <a href="/contact" className="transition-colors hover:text-neon-primary">Contact Us</a>
            </div>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Follow Us</h3>
            <div className="flex flex-wrap gap-2">
              {socialLinks.map((social) => (
                <Button
                  key={social.label}
                  variant="outline"
                  size="icon"
                  asChild
                  className="h-9 w-9 border-border/40 transition-colors hover:border-neon-primary hover:text-neon-primary"
                >
                  <a href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label}>
                    <social.icon className="h-4 w-4" />
                  </a>
                </Button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-border/40 pt-8 text-center text-sm text-muted-foreground">
          <p className="flex flex-wrap items-center justify-center gap-1">
            © 2026. Built with <Heart className="h-4 w-4 fill-neon-accent text-neon-accent" /> using{' '}
            <a href="https://caffeine.ai" target="_blank" rel="noopener noreferrer" className="font-medium text-neon-primary hover:underline">
              caffeine.ai
            </a>
          </p>
          <p className="mt-2 text-xs">Designed for performance & growth</p>
        </div>
      </div>
    </footer>
  );
}
