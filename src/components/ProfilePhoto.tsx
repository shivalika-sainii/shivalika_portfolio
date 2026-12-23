import { useState } from 'react';
import { PROFILE } from '../data/portfolio';

interface ProfilePhotoProps {
  className?: string;
  alt?: string;
}

export function ProfilePhoto({
  className = 'w-56 h-56 sm:w-64 sm:h-64',
  alt = 'Professional headshot of Shivalika Saini',
}: ProfilePhotoProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative rounded-full overflow-hidden bg-[#ECE9FC] shrink-0 ${className}`}
    >
      {failed ? (
        <div
          className="w-full h-full flex items-center justify-center bg-[#0F1E3D] text-white font-display font-semibold text-5xl tracking-tight select-none"
          aria-label={alt}
        >
          {PROFILE.initials}
        </div>
      ) : (
        <img
          src={PROFILE.photoUrl}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover object-center scale-[1.05]"
        />
      )}
    </div>
  );
}
