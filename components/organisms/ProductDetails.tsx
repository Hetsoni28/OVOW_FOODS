"use client";

import { motion, Variants } from "framer-motion";
import { IconCheckCircle, IconClock, IconScale, IconChili } from "@/components/atoms/Icons";
import { AddToCartBlock } from "@/app/menu/[slug]/AddToCartBlock";
import type { Product } from "@/types";
import { pureVegLabel } from "@/lib/seo";

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
};

export function ProductDetails({ product }: { product: Product }) {
  return (
    <motion.div 
      variants={container} 
      initial="hidden" 
      animate="show" 
      className="relative z-10 -mx-4 -mt-6 flex flex-col justify-start rounded-t-[28px] bg-[#F8F4EA] px-4 pt-6 md:mx-0 md:mt-0 md:rounded-none md:bg-transparent md:px-0 md:pt-0"
    >
      
      {/* Tags Row */}
      <motion.div variants={item} className="flex flex-wrap items-center gap-4 mb-3 md:mb-6">
        {product.vegetarian !== false && (
          <div className="flex items-center gap-2">
            <span className="flex items-center justify-center w-5 h-5 border-2 border-[#2E7D4F] rounded-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-[#2E7D4F]" />
            </span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#2E7D4F]">
              100% Pure Vegetarian
            </span>
          </div>
        )}
        
        {product.isSpicy && (
          <div className="flex items-center gap-2">
            <IconChili size={16} />
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#DC2626]">
              Spicy
            </span>
          </div>
        )}
      </motion.div>

      {/* Luxury Typography */}
      <motion.h1 variants={item} className="font-serif text-[2rem] leading-[1.1] md:text-6xl lg:text-7xl text-primary md:leading-tight mb-2 md:mb-4">
        {product.seo?.heading?.trim() || product.name}
        <span className="block font-sans text-[11px] md:text-sm font-semibold uppercase tracking-[0.14em] md:tracking-[0.2em] text-primary/70 mt-2 md:mt-3">
          {pureVegLabel(product.category)} · OVOW FOODS Ahmedabad
        </span>
      </motion.h1>
      <motion.div variants={item} className="hidden md:block w-16 h-1 bg-[#C9A24A] mb-8 rounded-none" />
      
      <motion.p variants={item} className="text-2xl md:text-3xl font-serif text-primary mb-5 md:mb-8">
        ₹{product.price.toLocaleString("en-IN")}
        {product.originalPrice && (
          <span className="ml-4 text-lg text-primary/70 line-through">
            ₹{product.originalPrice.toLocaleString("en-IN")}
          </span>
        )}
      </motion.p>

      {/* Details Grid (Soft Cards) */}
      <motion.div variants={item} className="grid grid-cols-2 gap-3 md:gap-4 mb-5 md:mb-8 pb-5 md:pb-8 border-b border-primary/10">
        <div className="bg-white p-4 md:p-5 rounded-2xl md:rounded-none shadow-sm border border-primary/5 flex flex-col gap-1.5 md:gap-2 transition-transform hover:-translate-y-1 duration-300">
          <IconScale size={20} className="text-[#C9A24A]" />
          <p className="text-[10px] font-bold uppercase tracking-widest text-primary/70">Portion Size</p>
          {/* @ts-ignore */}
          <p className="text-[15px] md:text-lg font-medium text-primary">{product.servingSize || product.size || "1 Portion"}</p>
        </div>
        <div className="bg-white p-4 md:p-5 rounded-2xl md:rounded-none shadow-sm border border-primary/5 flex flex-col gap-1.5 md:gap-2 transition-transform hover:-translate-y-1 duration-300">
          <IconClock size={20} className="text-[#C9A24A]" />
          <p className="text-[10px] font-bold uppercase tracking-widest text-primary/70">Prep Time</p>
          <p className="text-[15px] md:text-lg font-medium text-primary">40-45 mins <span className="text-sm text-primary/70">+ Delivery</span></p>
        </div>
      </motion.div>

      {/* Description */}
      <motion.div variants={item} className="prose prose-p:text-primary/70 prose-p:leading-relaxed prose-p:text-[15px] md:prose-p:text-lg">
        <p>
          {product.description ||
            `Experience the authentic taste of our premium ${product.name}. Carefully prepared by our master chefs using hand-picked ingredients and traditional recipes to bring you an unforgettable culinary journey.`}
        </p>
      </motion.div>

      {/* Guarantees (Feature Grid) */}
      <motion.div variants={item} className="mt-6 md:mt-8 hidden md:grid gap-3">
        {[
          "Freshly prepared upon order",
          "Premium quality ingredients",
          "No artificial colors or preservatives"
        ].map((text, i) => (
          <div key={i} className="flex items-center gap-4 bg-primary/5 px-4 py-3 rounded-none border border-primary/10 hover:bg-primary/10 transition-colors">
            <div className="bg-white rounded-none p-1 shadow-sm">
              <IconCheckCircle size={16} className="text-[#C9A24A]" />
            </div>
            <span className="text-sm text-primary/80 font-medium">{text}</span>
          </div>
        ))}
      </motion.div>

      {/* Interactive Add to Cart Component */}
      <motion.div variants={item}>
        <AddToCartBlock product={product} />
      </motion.div>
    </motion.div>
  );
}
