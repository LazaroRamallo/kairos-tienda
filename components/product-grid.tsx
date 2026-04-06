"use client";

import { useState, useEffect } from "react";
import { ProductCard } from "./product-card";
import { motion, AnimatePresence } from "framer-motion";
import { client, urlFor } from "@/lib/sanity";

interface Product {
  _id: string;
  name: string;
  price: number;
  image: any;
  description: string;
  category: string;
}

interface ProductGridProps {
  selectedCategory?: string | null;
}

const categoryLabels: Record<string, string> = {
  lenceria: "Lencería",
  body: "Body",
  tops: "Tops",
  vestidos: "Vestidos",
  polleras: "Polleras",
};

export function ProductGrid({ selectedCategory }: ProductGridProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const query = `*[_type == "product"] {
          _id,
          name,
          price,
          image,
          description,
          category
        }`;
        const data = await client.fetch(query);
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products from Sanity:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  const filteredProducts = selectedCategory
    ? products.filter((product) => product.category === selectedCategory)
    : products;

  const categoryTitle = selectedCategory
    ? categoryLabels[selectedCategory] || selectedCategory
    : "Nuestra Colección";

  if (loading) {
    return (
      <section id="productos" className="py-20 md:py-28 bg-background text-center">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-muted-foreground italic">Explorando la colección...</p>
        </div>
      </section>
    );
  }

  return (
    <section id="productos" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <motion.h2
            key={categoryTitle}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="text-2xl md:text-3xl font-light tracking-[0.1em] text-foreground mb-4"
          >
            {categoryTitle}
          </motion.h2>
          <p className="text-sm text-muted-foreground max-w-md mx-auto text-pretty">
            {selectedCategory
              ? `Explorá nuestra selección de ${categoryLabels[selectedCategory]?.toLowerCase() || selectedCategory.toLowerCase()}`
              : "Piezas únicas diseñadas con los mejores materiales para que te sientas radiante"}
          </p>
        </div>

        {/* Product Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                key={product._id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <ProductCard
                  name={product.name}
                  price={product.price}
                  image={product.image ? urlFor(product.image).url() : "/placeholder.svg"}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* No products message */}
        {filteredProducts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-muted-foreground">
              No hay productos disponibles en esta categoría por el momento.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
