import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Sparkles, Clock, Award, Heart } from 'lucide-react';

export default function HomePage() {
  const navigate = useNavigate();

  const highlights = [
    {
      icon: Sparkles,
      title: 'Premium Services',
      description: 'Expert stylists and advanced treatments including our signature Hydro Facial Machine.',
    },
    {
      icon: Clock,
      title: 'Easy Booking',
      description: 'Book your appointment online 24/7 with instant confirmation.',
    },
    {
      icon: Award,
      title: 'Experienced Team',
      description: 'Certified professionals dedicated to bringing out your natural beauty.',
    },
    {
      icon: Heart,
      title: 'Inclusive Space',
      description: 'A welcoming, gender-neutral environment where everyone feels at home.',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img
            src="/assets/generated/bb-hero.dim_1600x900.png"
            alt="Big Boss Salon"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-background"></div>
        </div>

        {/* Hero Content */}
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 lg:py-40">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">Premium Salon Experience</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              <span className="text-foreground">Big Boss</span>
              <br />
              <span className="text-primary">Unisex Salon</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Where luxury meets expertise. Experience world-class styling, treatments, and personalized care in an elegant atmosphere.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button
                size="lg"
                onClick={() => navigate({ to: '/book' })}
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-base px-8 shadow-premium-lg"
              >
                Book Your Appointment
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate({ to: '/services' })}
                className="border-primary/30 text-foreground hover:bg-primary/10 hover:border-primary font-semibold text-base px-8"
              >
                Explore Services
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-16 md:py-24 bg-card/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((highlight, index) => {
              const Icon = highlight.icon;
              return (
                <Card key={index} className="border-border/50 bg-card hover:border-primary/30 transition-all shadow-soft">
                  <CardContent className="p-6 text-center space-y-4">
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                      <Icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold">{highlight.title}</h3>
                    <p className="text-sm text-muted-foreground">{highlight.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="bg-gradient-to-br from-card via-card to-accent/5 border-primary/20 shadow-premium-lg">
            <CardContent className="p-8 md:p-12 text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">
                Ready to Transform Your Look?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Book your appointment today and experience the Big Boss difference. Our expert team is ready to bring your vision to life.
              </p>
              <Button
                size="lg"
                onClick={() => navigate({ to: '/book' })}
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-base px-8 shadow-premium"
              >
                Schedule Now
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
