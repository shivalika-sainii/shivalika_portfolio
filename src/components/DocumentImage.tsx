import { useState } from 'react';
import { Award } from 'lucide-react';

interface DocumentImageProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
}

export function DocumentImage({
  src,
  alt,
  title,
  className = 'w-full h-full object-contain',
}: DocumentImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-[#F2F0FA] rounded-lg px-4 text-center">
        <Award className="w-7 h-7 text-[#5B4FCF]" />
        <p className="text-xs font-medium text-[#0F1E3D] max-w-[24ch]">{title}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
