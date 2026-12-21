import { useState } from 'react';
import { Wind } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'lazy' | 'eager';
  fallbackTitle?: string;
}

export function MediaFrame({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  loading = 'lazy',
  fallbackTitle,
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#F5FAFC] text-[#053C60] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Wind className="w-8 h-8 text-[#039AA2] mb-2" strokeWidth={1.5} />
        {fallbackTitle && <span className="text-sm font-medium text-[#263746]">{fallbackTitle}</span>}
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#F5FAFC] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={imgClassName}
      />
    </div>
  );
}
