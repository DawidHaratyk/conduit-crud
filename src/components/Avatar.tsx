import { useState } from "react";

interface AvatarProps {
  src?: string | null;
  alt: string;
  className?: string;
}

const PLACEHOLDER_IMAGE = "https://static.productionready.io/images/smiley-cyrus.jpg";

export default function Avatar({ src, alt, className }: AvatarProps) {
  const [failed, setFailed] = useState(false);
  const imageSrc = !failed && src ? src : PLACEHOLDER_IMAGE;

  return <img src={imageSrc} alt={alt} className={className} onError={() => setFailed(true)} />;
}
