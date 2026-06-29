"use client";

import Image from "next/image";

interface EnhancedImageProps {
  src: string;
  alt?: string;
  priority?: boolean;
  [key: string]: unknown;
}

export function EnhancedImage({ src, alt, priority }: EnhancedImageProps) {
  return (
    <div 
      className="enhanced-image-wrapper" 
      style={{ 
        position: "relative", 
        width: "100%", 
        maxWidth: "560px", 
        aspectRatio: "16/9", 
        margin: "2.5rem auto", 
        borderRadius: "var(--radius)", 
        overflow: "hidden", 
        boxShadow: "var(--shadow)" 
      }}
    >
      {/* Fundo borrado estendido */}
      <div 
        style={{ 
          position: "absolute", 
          inset: "-10%", 
          zIndex: 0, 
          filter: "blur(20px) brightness(0.65)", 
          transform: "scale(1.1)" 
        }}
      >
        <Image 
          src={src} 
          alt="" 
          fill 
          sizes="560px" 
          style={{ objectFit: "cover" }} 
          priority={priority} 
        />
      </div>
      
      {/* Imagem real em contain */}
      <div style={{ position: "absolute", inset: 0, zIndex: 1 }}>
        <Image 
          src={src} 
          alt={alt || "Imagem do encontro"} 
          fill 
          sizes="(max-width: 768px) 100vw, 560px" 
          style={{ objectFit: "contain" }} 
          priority={priority} 
        />
      </div>
    </div>
  );
}
