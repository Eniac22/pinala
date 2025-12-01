import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { createPageUrl } from '@/utils';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Truck, RotateCcw, ShieldCheck, MapPin } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import ImageWithFallback from '@/components/ImageWithFallback';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function ProductPage() {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get('id');
  
  const [selectedSize, setSelectedSize] = useState(null);
  const [activeImage, setActiveImage] = useState(0);

  const { data: product, isLoading } = useQuery({
    queryKey: ['product', productId],
    queryFn: async () => {
      if (!productId) return null;
      const results = await base44.entities.Product.list({ filter: { id: productId } });
      return results[0];
    },
    enabled: !!productId
  });

  if (isLoading) return <div className="h-screen flex items-center justify-center">Loading...</div>;
  if (!product) return <div className="h-screen flex items-center justify-center">Product not found</div>;

  return (
    <div className="container mx-auto px-4 md:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="aspect-[3/4] bg-gray-100 overflow-hidden">
            <motion.div
              key={activeImage}
              initial={{ opacity: 0.8 }}
              animate={{ opacity: 1 }}
            >
              <ImageWithFallback 
                src={product.images?.[activeImage]} 
                alt={product.name}
                className="w-full h-full object-cover"
                zoom
                zoomIntensity={0.1}
              />
            </motion.div>
          </div>
          <div className="grid grid-cols-4 gap-4">
            {product.images?.map((img, idx) => (
              <button 
                key={idx}
                onClick={() => setActiveImage(idx)}
                className={`aspect-[3/4] bg-gray-100 overflow-hidden border-2 transition-all ${
                  activeImage === idx ? 'border-gray-900' : 'border-transparent hover:border-gray-200'
                }`}
              >
                <ImageWithFallback 
                  src={img} 
                  alt={`View ${idx + 1}`} 
                  className="w-full h-full object-cover"
                  zoom={false}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="lg:sticky lg:top-32 h-fit space-y-8">
          <div className="space-y-2 border-b border-gray-100 pb-6">
            <h2 className="text-sm text-gray-500 uppercase tracking-widest">{product.category}</h2>
            <h1 className="text-3xl md:text-4xl font-bold uppercase tracking-wide text-gray-900">{product.name}</h1>
            <p className="text-2xl font-light mt-2">₹ {product.price?.toLocaleString()}</p>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm font-bold uppercase tracking-widest">Select Size</span>
              <button className="text-xs text-gray-500 underline">Size Guide</button>
            </div>
            <div className="flex flex-wrap gap-3">
              {product.sizes?.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-[3rem] h-12 px-4 flex items-center justify-center text-sm border transition-all ${
                    selectedSize === size 
                      ? 'border-gray-900 bg-gray-900 text-white' 
                      : 'border-gray-200 hover:border-gray-900'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4 pt-6">
            <Button 
              size="lg" 
              className="w-full h-14 rounded-none uppercase tracking-widest text-sm font-bold bg-gray-900 hover:bg-gray-800"
              disabled={!selectedSize}
              onClick={() => toast.info("Online checkout is opening soon!", {
                description: "Please visit our Kozhikode store to purchase this item today."
              })}
            >
              {selectedSize ? 'Add to Bag' : 'Select a Size'}
            </Button>
            <p className="text-xs text-center text-gray-500 uppercase tracking-wider">
              Free shipping on orders over ₹5000
            </p>
          </div>
          
          {/* Online Store Warning */}
          <div className="bg-amber-50 p-4 flex gap-3 items-start border border-amber-100">
            <MapPin className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-bold text-amber-900 uppercase tracking-wide">Available In-Store</p>
              <p className="text-xs text-amber-800 leading-relaxed">
                Online purchasing is currently in beta. Please visit our Kozhikode flagship store to purchase this item immediately, or add to bag to reserve.
              </p>
            </div>
          </div>

          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="description">
              <AccordionTrigger className="text-sm uppercase tracking-widest">Description</AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed">
                {product.description}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="shipping">
              <AccordionTrigger className="text-sm uppercase tracking-widest">Shipping & Returns</AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed">
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <Truck className="w-5 h-5 text-gray-400" />
                    <p className="text-sm">Standard shipping: 3-5 business days</p>
                  </div>
                  <div className="flex gap-3">
                    <RotateCcw className="w-5 h-5 text-gray-400" />
                    <p className="text-sm">30-day return policy for unworn items</p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="care">
              <AccordionTrigger className="text-sm uppercase tracking-widest">Material & Care</AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed">
                <div className="flex gap-3">
                  <ShieldCheck className="w-5 h-5 text-gray-400" />
                  <p className="text-sm">Premium quality materials. Hand wash or dry clean recommended to maintain the fabric integrity.</p>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>

      {/* Similar Products */}
      <div className="mt-24 border-t border-gray-100 pt-16">
        <h3 className="text-2xl font-bold uppercase tracking-wide mb-8 text-center">You May Also Like</h3>
        {/* Similar products grid implementation would go here */}
      </div>
    </div>
  );
}

