import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from '@tanstack/react-router';
import { Sparkles } from 'lucide-react';
import { SmartImage } from '@/components/media/SmartImage';

export default function PricingPage() {
  const navigate = useNavigate();

  const pricingCategories = [
    {
      category: 'Haircut',
      image: '/assets/generated/service-haircut.dim_1200x800.png',
      services: [
        { name: 'Basic Haircut', price: '₹70' },
        { name: 'Premium Haircut & Styling', price: '₹150' },
      ],
      startingPrice: '₹70',
    },
    {
      category: 'Styling',
      image: '/assets/generated/service-styling.dim_1200x800.png',
      services: [
        { name: 'Basic Styling', price: '₹100' },
        { name: 'Special Occasion Styling', price: '₹250' },
      ],
      startingPrice: '₹100',
    },
    {
      category: 'Hair Colour',
      image: '/assets/generated/service-hair-colour.dim_1200x800.png',
      services: [
        { name: 'Root Touch-Up', price: '₹200' },
        { name: 'Full Color', price: '₹500' },
        { name: 'Highlights/Balayage', price: '₹800' },
      ],
      startingPrice: '₹200',
    },
    {
      category: 'Hair Treatment',
      image: '/assets/generated/service-hair-treatment.dim_1200x800.png',
      services: [
        { name: 'Deep Conditioning', price: '₹200' },
        { name: 'Keratin Treatment', price: '₹1500' },
      ],
      startingPrice: '₹200',
    },
    {
      category: 'Hydro Facial',
      image: '/assets/generated/service-hydro-facial.dim_1200x800.png',
      featured: true,
      services: [
        { name: 'Express Hydro Facial (30 min)', price: '₹1800' },
        { name: 'Signature Hydro Facial (60 min)', price: '₹3000' },
      ],
      startingPrice: '₹1800',
    },
  ];

  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Transparent <span className="text-primary">Pricing</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Premium services at competitive prices. No hidden fees, just exceptional value.
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {pricingCategories.map((category, index) => (
            <Card
              key={index}
              className={`group overflow-hidden border-border/50 hover:border-primary/50 transition-all shadow-soft hover:shadow-premium ${
                category.featured ? 'lg:col-span-3 md:col-span-2 border-primary/30' : ''
              }`}
            >
              <div className={`relative ${category.featured ? 'lg:flex' : ''}`}>
                {/* Image */}
                <div className={`relative overflow-hidden ${category.featured ? 'lg:w-1/2' : 'aspect-[4/3]'}`}>
                  <SmartImage
                    src={category.image}
                    alt={category.category}
                    fallbackText={category.category}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                  
                  {category.featured && (
                    <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground border-0 shadow-premium">
                      <Sparkles className="h-3 w-3 mr-1" />
                      Featured
                    </Badge>
                  )}
                  
                  {/* Category Name and Starting Price - Visible on Image */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-bold text-white mb-2">{category.category}</h3>
                    <div className="bg-black/60 backdrop-blur-sm rounded-lg px-4 py-2 inline-block border border-primary/30">
                      <p className="text-xs text-white/80">Starting from</p>
                      <p className="text-xl font-bold text-primary">{category.startingPrice}</p>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className={category.featured ? 'lg:w-1/2 flex flex-col justify-center' : ''}>
                  <CardContent className="p-6 space-y-4">
                    {category.services.map((service, serviceIndex) => (
                      <div key={serviceIndex} className="flex justify-between items-center py-2 border-b border-border/30 last:border-0">
                        <span className="text-sm font-medium">{service.name}</span>
                        <span className="text-primary font-bold">{service.price}</span>
                      </div>
                    ))}
                    <Button
                      onClick={() => navigate({ to: '/book', search: { service: category.category } })}
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold mt-4"
                    >
                      Book Now
                    </Button>
                  </CardContent>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-12 max-w-4xl mx-auto">
          <Card className="bg-card/50 border-border/50">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold mb-4">Pricing Notes</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Prices may vary based on hair length, thickness, and service complexity</li>
                <li>• Complimentary consultations available for all services</li>
                <li>• Package deals and loyalty programs available - ask our team for details</li>
                <li>• We accept all major payment methods</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
