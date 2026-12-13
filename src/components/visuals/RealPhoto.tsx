import React, { useEffect, useState } from 'react';
import { Camera } from 'lucide-react';
import { PhotoSpec, resolveRealPhotoUrl } from '../../utils/wikiPhotos';

interface RealPhotoProps {
  spec: PhotoSpec;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallback?: React.ReactNode;
  caption?: string;
  showBadge?: boolean;
  badgeText?: string;
}

export const RealPhoto: React.FC<RealPhotoProps> = ({
  spec,
  alt,
  className = '',
  imgClassName = 'object-cover',
  fallback,
  caption,
  showBadge = false,
  badgeText = 'Foto Asli',
}) => {
  const [url, setUrl] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  const specKey = `${spec.wikiTitle}|${spec.searchQuery || ''}`;

  useEffect(() => {
    let cancelled = false;
    setLoaded(false);
    setErrored(false);
    setUrl(null);

    resolveRealPhotoUrl(spec).then((resolved) => {
      if (!cancelled && resolved) {
        setUrl(resolved);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [specKey]);

  const showImg = Boolean(url && !errored);

  return (
    <div className={`relative overflow-hidden rounded-2xl bg-slate-100 ${className}`}>
      {/* Fallback rendered immediately while photo resolves or if offline */}
      <div
        className={`w-full h-full transition-opacity duration-300 ${
          showImg && loaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        {fallback}
      </div>

      {showImg && url && (
        <img
          src={url}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          className={`absolute inset-0 w-full h-full transition-opacity duration-300 ${imgClassName} ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {showBadge && showImg && loaded && (
        <span className="absolute top-2.5 left-2.5 z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-900/75 text-white text-[10px] font-extrabold backdrop-blur-xs shadow-sm pointer-events-none">
          <Camera className="w-3 h-3 text-[#FFD65A]" />
          {badgeText}
        </span>
      )}

      {caption && (
        <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent px-3 pt-6 pb-2 pointer-events-none">
          <p className="text-[11px] font-bold text-white leading-tight line-clamp-1">
            {caption}
          </p>
        </div>
      )}
    </div>
  );
};
