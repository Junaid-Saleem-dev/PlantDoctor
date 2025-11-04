"use client";

import { motion } from "framer-motion";
import { Product } from "@/lib/types";
import { ToxicityWarning } from "./ToxicityWarning";
import { cn } from "@/lib/utils";

interface ProductSuggestionProps {
  product: Product;
  onSelect?: (product: Product) => void;
  className?: string;
}

export function ProductSuggestion({ product, onSelect, className }: ProductSuggestionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn("glass dark:glass-dark rounded-2xl p-4", className)}
    >
      <div className="mb-2">
        <h4 className="ios-sub">{product.genericName}</h4>
        {product.name !== product.genericName && (
          <p className="ios-caption ios-tertiary">{product.name}</p>
        )}
      </div>
      
      <div className="mb-3 flex flex-wrap gap-2">
        <ToxicityWarning level={product.toxicity} petSafe={product.petSafe} />
        {product.priceRange && (
          <span className="ios-caption rounded-full bg-white/10 px-2 py-1 capitalize">
            {product.priceRange} price
          </span>
        )}
      </div>
      
      {onSelect && (
        <motion.button
          onClick={() => onSelect(product)}
          className="tap w-full rounded-xl bg-(--pd-purple) px-4 py-2 text-sm text-white"
          whileTap={{ scale: 0.95 }}
        >
          Add to Shopping List
        </motion.button>
      )}
    </motion.div>
  );
}

