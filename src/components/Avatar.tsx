import { useEffect, useState } from "react";

interface AvatarProps {
  src?: string | null;
  alt: string;
  className?: string;
}

const PLACEHOLDER_IMAGE = "/avatar-placeholder.svg";

export default function Avatar({ src, alt, className }: AvatarProps) {
  const [hasImageError, setHasImageError] = useState(false);

  const normalizedSrc = src?.trim();
  const imageSrc = !hasImageError && normalizedSrc ? normalizedSrc : PLACEHOLDER_IMAGE;

  useEffect(() => {
    setHasImageError(false);
  }, [normalizedSrc]);

  return (
    <img
      src={imageSrc}
      alt={alt}
      className={className}
      onError={() => {
        if (imageSrc !== PLACEHOLDER_IMAGE) {
          setHasImageError(true);
        }
      }}
    />
  );
}
