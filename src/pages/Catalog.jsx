import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { createPageUrl } from '@/utils';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import ImageWithFallback from '@/components/ImageWithFallback';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function CatalogPage() {
  const urlParams = new URLSearchParams(window.location.search);
  const initialCategory = urlParams.get('category') || 'all';
  
  const [category, setCategory] = useState(initialCategory);
  const [priceRange, setPriceRange] = useState([0, 10000]);

  const { data: products, isLoading } = useQuery({
    queryKey: ['products', 'all'],
    queryFn: () => base44.entities.Product.list({ limit: 100 }),
    initialData: []
  });

  const filteredProducts = React.useMemo(() => {
    let filtered = category === 'all' 
      ? products 
      : products.filter(p => p.category === category);
    
    // Apply price filter
    filtered = filtered.filter(p => 
      p.price >= priceRange[0] && p.price <= priceRange[1]
    );
    
    return filtered;
  }, [products, category, priceRange]);

  return (
    <div className="container mx-auto px-4 md:px-8 py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-gray-100 pb-8">
        <div>
          <h1 className="text-4xl font-bold uppercase tracking-wide mb-4">Collection</h1>
          <div className="flex gap-2 text-sm text-gray-500">
            <Link to={createPageUrl('Home')} className="hover:text-gray-900">Home</Link>
            <span>/</span>
            <span className="text-gray-900 font-medium capitalize">{category}</span>
          </div>
        </div>
        <div className="mt-4 md:mt-0 text-sm text-gray-500">
          Showing {filteredProducts.length} Products
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 shrink-0 space-y-8">
          <div>
            <h3 className="font-bold uppercase tracking-widest text-sm mb-6">Categories</h3>
            <div className="space-y-3">
              {['all', 'boys', /* 'girls', */ /* 'infants', */ 'accessories'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`block w-full text-left text-sm hover:text-gray-900 transition-colors uppercase tracking-wide ${
                    category === cat ? 'font-bold text-gray-900 underline underline-offset-4' : 'text-gray-500'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <Accordion type="single" collapsible defaultValue="price" className="w-full">
            <AccordionItem value="price" className="border-none">
              <AccordionTrigger className="text-sm font-bold uppercase tracking-widest hover:no-underline py-2">
                Price Range
              </AccordionTrigger>
              <AccordionContent className="pt-4">
                <div className="space-y-4">
                  <Slider 
                    defaultValue={[0, 10000]} 
                    max={10000} 
                    step={100} 
                    onChange={setPriceRange}
                    className="mb-4" 
                  />
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-700 font-medium">₹{priceRange[0].toLocaleString()}</span>
                    <span className="text-gray-500">-</span>
                    <span className="text-gray-700 font-medium">₹{priceRange[1].toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>₹0</span>
                    <span>₹10,000+</span>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="aspect-[3/4] bg-gray-100 animate-pulse" />
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No products found in this category.</p>
              <Button 
                variant="link" 
                onClick={() => setCategory('all')}
                className="mt-4"
              >
                View All Products
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {filteredProducts.map((product, idx) => (
                <motion.div 
                  key={product.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  className="group cursor-pointer"
                >
                  <Link to={`${createPageUrl('product')}?id=${product.id}`}>
                    <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 mb-4">
                      <ImageWithFallback 
                        src={product.images?.[0]} 
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        zoom
                        zoomIntensity={0.08}
                      />
                      {product.is_new_arrival && (
                        <div className="absolute top-0 left-0 bg-gray-900 text-white text-[10px] px-3 py-1.5 uppercase tracking-widest font-bold">
                          New Arrival
                        </div>
                      )}
                    </div>
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <h3 className="text-sm font-medium uppercase tracking-wide group-hover:text-gray-600 transition-colors">
                          {product.name}
                        </h3>
                        <p className="text-xs text-gray-500 capitalize">{product.category}</p>
                      </div>
                      <p className="text-sm font-medium">₹ {product.price?.toLocaleString()}</p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

