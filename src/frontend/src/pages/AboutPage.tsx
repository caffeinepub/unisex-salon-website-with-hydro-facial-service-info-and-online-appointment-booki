import { Card, CardContent } from '@/components/ui/card';
import { Award, Heart, Users, Sparkles } from 'lucide-react';

export default function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: 'Inclusive & Welcoming',
      description:
        'We believe beauty has no gender. Our salon is a safe, comfortable space where everyone is celebrated and respected.',
    },
    {
      icon: Award,
      title: 'Excellence in Service',
      description:
        'Our team of certified professionals stays current with the latest techniques and trends to deliver exceptional results.',
    },
    {
      icon: Sparkles,
      title: 'Premium Quality',
      description:
        'We use only the finest products and state-of-the-art equipment, including our advanced hydro facial machine.',
    },
    {
      icon: Users,
      title: 'Client-Centered',
      description:
        'Your satisfaction is our priority. We listen, consult, and customize every service to your unique needs.',
    },
  ];

  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            About <span className="text-primary">Big Boss Salon</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Where expertise meets inclusivity in a premium, welcoming environment.
          </p>
        </div>

        {/* Story Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <Card className="bg-gradient-to-br from-card via-card to-accent/5 border-primary/20 shadow-premium">
            <CardContent className="p-8 md:p-12">
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                <p>
                  Welcome to Big Boss Unisex Salon, where luxury meets expertise. For over a decade, we've been the premier destination for discerning clients seeking exceptional hair and beauty services.
                </p>
                <p>
                  Our team of highly skilled stylists and beauty professionals are dedicated to bringing out your natural beauty. We combine cutting-edge techniques with premium products to deliver results that exceed expectations. From precision haircuts to advanced treatments like our signature Hydro Facial Machine service, every visit is a transformative experience.
                </p>
                <p className="italic border-l-4 border-primary pl-4 text-foreground font-medium">
                  "At Big Boss, we don't just style hair – we create confidence, enhance beauty, and build lasting relationships with our clients."
                  <span className="block text-primary text-sm mt-2 not-italic">- The Big Boss Team</span>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Values Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="border-border/50 hover:border-primary/50 transition-all shadow-soft">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                        <p className="text-muted-foreground">{value.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Team Section */}
        <div className="max-w-4xl mx-auto">
          <Card className="bg-card/50 border-border/50">
            <CardContent className="p-8 md:p-12 text-center">
              <h2 className="text-3xl font-bold mb-4">Meet Our Team</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Our talented professionals are certified, experienced, and dedicated to continuous learning. Each team
                member brings unique skills and a shared commitment to making you look and feel amazing.
              </p>
              <p className="text-muted-foreground">
                We regularly attend industry workshops and training sessions to stay at the forefront of beauty trends
                and techniques, ensuring you always receive the highest quality service.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
