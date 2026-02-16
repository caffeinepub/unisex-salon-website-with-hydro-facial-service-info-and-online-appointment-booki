import { Card, CardContent } from '@/components/ui/card';
import { Check } from 'lucide-react';

interface ServiceCardOptionProps {
  service: string;
  selected: boolean;
  onClick: () => void;
}

export default function ServiceCardOption({ service, selected, onClick }: ServiceCardOptionProps) {
  return (
    <Card
      onClick={onClick}
      className={`cursor-pointer transition-all hover:shadow-premium ${
        selected
          ? 'border-primary bg-primary/5 ring-2 ring-primary'
          : 'border-border/50 hover:border-primary/50'
      }`}
    >
      <CardContent className="p-6 flex items-center justify-between">
        <span className="font-medium text-lg">{service}</span>
        <div
          className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
            selected ? 'bg-primary text-primary-foreground' : 'border-2 border-muted'
          }`}
        >
          {selected && <Check className="h-4 w-4" />}
        </div>
      </CardContent>
    </Card>
  );
}
