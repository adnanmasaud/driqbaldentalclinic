import React, {useState} from 'react';
import {Building2} from 'lucide-react';

interface ClinicImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  fallbackLabel?: string;
}

export function ClinicImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  fallbackLabel = 'BrightSmile Dental Care',
}: ClinicImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#F2FAFA] via-[#E1F3F3] to-[#B8E8E8]/50 text-[#087E8B] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Building2 className="w-10 h-10 opacity-70" strokeWidth={1.5} />
        <span className="font-display text-sm font-semibold text-[#20343D]">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#F2FAFA] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
