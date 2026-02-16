import { useState } from 'react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackText?: string;
}

export function SmartImage({ src, alt, className = '', fallbackText }: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-primary/20 via-primary/10 to-accent/20 ${className}`}
      >
        <div className="text-center p-8">
          <div className="text-2xl font-bold text-primary mb-2">{fallbackText || alt}</div>
          <div className="text-sm text-muted-foreground">Image preview</div>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setHasError(true)}
      loading="lazy"
    />
  );
}
