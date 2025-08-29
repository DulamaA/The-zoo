import { useState } from "react";

// Component to display an image with fallback for missing images
export default function ZooImage({
  src,
  alt,
  className,
}: {
  src?: string;
  alt: string;
  className?: string;
}) {
  const [ok, setOk] = useState(true);

  if (!src || !ok) {
    return <div className={`img-fallback ${className || ""}`}>Bild saknas</div>;
  }

  // Render the image with lazy loading and error handling
  return (
    <img
      src={src}
      alt={alt}
      className={`image ${className || ""}`}
      loading="lazy"
      onError={() => setOk(false)}
    />
  );
}
