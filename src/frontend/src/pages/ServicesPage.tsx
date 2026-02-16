import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from '@tanstack/react-router';
import { Sparkles } from 'lucide-react';
import { SmartImage } from '@/components/media/SmartImage';

export default function ServicesPage() {
  const navigate = useNavigate();

  const services = [
    {
      name: 'Haircut',
      description: 'Professional cuts tailored to your style',
      image: '/assets/generated/service-haircut.dim_1200x800.png',
      startingPrice: '₹70',
      featured: false,
    },
    {
      name: 'Styling',
      description: 'Expert styling for any occasion',
      image: '/assets/generated/service-styling.dim_1200x800.png',
      startingPrice: '₹100',
      featured: false,
    },
    {
      name: 'Hair Colour',
      description: 'Premium color treatments with latest techniques',
      image: '/assets/generated/service-hair-colour.dim_1200x800.png',
      startingPrice: '₹200',
      featured: false,
    },
    {
      name: 'Hair Treatment',
      description: 'Nourishing treatments for healthy, vibrant hair',
      image: '/assets/generated/service-hair-treatment.dim_1200x800.png',
      startingPrice: '₹200',
      featured: false,
    },
    {
      name: 'Hydro Facial',
      description: 'Advanced machine treatment for deep skin rejuvenation',
      image: '/assets/generated/service-hydro-facial.dim_1200x800.png',
      startingPrice: '₹1800',
      featured: true,
    },
  ];

  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Our Premium <span className="text-primary">Services</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience luxury and expertise with our comprehensive range of salon services at affordable prices
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <Card
              key={index}
              className={`group overflow-hidden border-border/50 hover:border-primary/50 transition-all shadow-soft hover:shadow-premium ${
                service.featured ? 'lg:col-span-3 md:col-span-2' : ''
              }`}
            >
              <div className={`relative ${service.featured ? 'lg:flex' : ''}`}>
                {/* Image */}
                <div className={`relative overflow-hidden ${service.featured ? 'lg:w-1/2' : 'aspect-[4/3]'}`}>
                  <SmartImage
                    src={service.image}
                    alt={service.name}
                    fallbackText={service.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                  
                  {/* Starting Price Badge - Visible on Image */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-black/60 backdrop-blur-sm rounded-lg px-4 py-2 border border-primary/30">
                      <p className="text-xs text-white/80 mb-1">Starting from</p>
                      <p className="text-2xl font-bold text-primary">{service.startingPrice}</p>
                    </div>
                  </div>

                  {service.featured && (
                    <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground border-0 shadow-premium">
                      <Sparkles className="h-3 w-3 mr-1" />
                      Featured
                    </Badge>
                  )}
                </div>

                {/* Content */}
                <div className={service.featured ? 'lg:w-1/2 flex flex-col justify-center' : ''}>
                  <CardHeader>
                    <CardTitle className="text-2xl">{service.name}</CardTitle>
                    <CardDescription className="text-base">{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Button
                      onClick={() => navigate({ to: '/book', search: { service: service.name } })}
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
                    >
                      Book Now
                    </Button>
                  </CardContent>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <Card className="bg-card/50 border-border/50 max-w-2xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">Not Sure Which Service?</h3>
              <p className="text-muted-foreground mb-6">
                Our expert team can help you choose the perfect treatment for your needs.
              </p>
              <Button
                size="lg"
                onClick={() => navigate({ to: '/contact' })}
                variant="outline"
                className="border-primary/30 hover:bg-primary/10 hover:border-primary font-semibold"
              >
                Contact Us
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
