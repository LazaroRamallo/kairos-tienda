import Image from "next/image";
import { useState } from "react";
import { ShoppingBag } from "lucide-react";

interface ProductCardProps {
  name: string;
  price: number;
  image: string;
}

export function ProductCard({ name, price, image }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-secondary">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          quality={100} // Added quality prop
        />

        {/* Add to Cart Overlay */}
        <div
          className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-300 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        >
          <button className="flex items-center gap-2 px-6 py-3 bg-background text-foreground text-sm font-medium tracking-wide hover:bg-background/90 transition-colors duration-200 rounded-[4px]">
            <ShoppingBag size={18} />
            Add to Cart
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="mt-4 text-center">
        <h3 className="text-sm font-medium tracking-wide text-foreground">
          {name}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          ${price.toLocaleString("es-AR")}
        </p>
      </div>
    </div>
  );
}
