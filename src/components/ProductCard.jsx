import React from 'react';
import { createPageUrl } from '@/utils';
import { Link } from 'react-router-dom';
import ImageWithFallback from '@/components/ImageWithFallback';

export default function ProductCard({ product }) {
  return (
    <Link to={`${createPageUrl('product')}?id=${product.id}`} className="group block">
      <div className="relative aspect-[3/4] bg-gray-100 mb-4 overflow-hidden">
        <ImageWithFallback 
          src={product.images?.[0]} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.is_new_arrival && (
          <span className="absolute top-2 left-2 bg-black text-white text-xs px-2 py-1">NEW</span>
        )}
      </div>
      <h3 className="font-medium text-gray-900 group-hover:underline decoration-1 underline-offset-4">{product.name}</h3>
      <p className="text-gray-500 text-sm mt-1">₹ {product.price?.toLocaleString()}</p>
    </Link>
  );
}

