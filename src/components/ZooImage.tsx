import { useState } from "react";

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
