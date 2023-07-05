import React, { useState } from "react";

const ImageWithFallback = ({ src, fallbackSrc, alt, className, ...props }) => {
  const [imageSrc, setImageSrc] = useState(src);

  const handleImageError = () => {
    setImageSrc(fallbackSrc);
  };

  return (
    <img
      loading="lazy"
      src={imageSrc}
      alt={alt}
      onError={handleImageError}
      className={className}
      {...props}
    />
  );
};

export default ImageWithFallback;
