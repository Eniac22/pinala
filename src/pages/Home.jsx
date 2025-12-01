import React from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Bell, Star } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ImageWithFallback from '@/components/ImageWithFallback';

export default function HomePage() {
  const { data: products, isLoading } = useQuery({
    queryKey: ['products', 'featured'],
    queryFn: () => base44.entities.Product.list({
      sort: { created_date: -1 },
      limit: 8
    }),
    initialData: []
  });

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[85vh] w-full overflow-hidden bg-gray-100">
        <div className="absolute inset-0">
          <ImageWithFallback 
            src="https://images.unsplash.com/photo-1519457431-44ccd64a579b?q=80&w=1935&auto=format&fit=crop" 
            alt="Pinala Kids Fashion"
            className="w-full h-full object-cover object-center"
            fallback="https://images.unsplash.com/photo-1602826278167-5e18337b355b?q=80&w=1935&auto=format&fit=crop"
            zoom
            zoomIntensity={0.05}
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>
        
        <div className="relative h-full container mx-auto px-4 md:px-8 flex flex-col justify-center items-start">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-2xl text-white space-y-6"
          >
            <span className="inline-block px-4 py-1 bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs uppercase tracking-[0.3em] rounded-full">
              New Season 2025
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl leading-[1.05] tracking-[0.02em]" style={{ 
              fontFamily: "'Cormorant Garamond', serif", 
              fontWeight: 600, 
              letterSpacing: '0.02em',
              textShadow: '0 2px 20px rgba(0,0,0,0.4), 0 1px 3px rgba(0,0,0,0.3)'
            }}>
              Redefining <br/>
              <span style={{ fontStyle: 'italic', fontWeight: 400 }}>Little</span> Luxury
            </h1>
            <p className="text-lg md:text-xl text-white/90 font-light max-w-lg leading-relaxed">
              Discover international premium wear for your little ones. 
              Coming soon to your screens, available now in Kozhikode.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button 
                className="bg-white text-black hover:bg-gray-100 px-8 py-6 text-sm tracking-widest uppercase rounded-none font-bold"
                asChild
              >
                <Link to={createPageUrl('catalog')}>View Collection</Link>
              </Button>
              <Button 
                variant="outline" 
                className="border-white bg-white/10 text-black hover:bg-white hover:text-black px-8 py-6 text-sm tracking-widest uppercase rounded-none backdrop-blur-sm font-bold"
                asChild
              >
                <Link to={createPageUrl('visit-us')}>Visit Store</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Collections Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold uppercase tracking-wide mb-2">Latest Drops</h2>
              <p className="text-gray-500 italic font-serif">Exquisitely crafted for special moments</p>
            </div>
            <Link to={createPageUrl('catalog')} className="hidden md:flex items-center gap-2 text-sm uppercase tracking-widest hover:text-gray-600 transition-colors group">
              View All <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {isLoading ? (
              [...Array(4)].map((_, i) => (
                <div key={i} className="aspect-[3/4] bg-gray-100 animate-pulse" />
              ))
            ) : (
              products.map((product, idx) => (
                <motion.div 
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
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
                        <div className="absolute top-4 left-4 bg-white text-[10px] px-3 py-1 uppercase tracking-widest font-bold">
                          New
                        </div>
                      )}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                      <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                        <Button className="w-full bg-white text-gray-900 hover:bg-gray-100 rounded-none uppercase text-xs tracking-widest">
                          View Details
                        </Button>
                      </div>
                    </div>
                    <div className="space-y-1 text-center md:text-left">
                      <h3 className="text-sm font-medium uppercase tracking-wide group-hover:text-gray-600 transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-sm text-gray-500">₹ {product.price?.toLocaleString()}</p>
                    </div>
                  </Link>
                </motion.div>
              ))
            )}
          </div>
          
          <div className="mt-12 text-center md:hidden">
            <Link to={createPageUrl('catalog')} className="inline-flex items-center gap-2 text-sm uppercase tracking-widest border-b border-gray-900 pb-1">
              View All Products <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Marquee / Ticker */}
      <div className="bg-amber-50 py-6 overflow-hidden border-y border-amber-100">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="mx-8 text-sm font-medium uppercase tracking-[0.2em] text-amber-900 flex items-center gap-4">
              <Star className="w-4 h-4 fill-amber-900" /> Premium Fashions
            </span>
          ))}
        </div>
      </div>

      {/* Categories Banner */}
      <section className="grid grid-cols-1 md:grid-cols-2 h-[600px]">
        <div className="relative group overflow-hidden">
          <ImageWithFallback 
            src="https://images.unsplash.com/photo-1594633313593-bab3825d0caf?q=80&w=1974&auto=format&fit=crop" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            alt="Girls Collection"
            fallback="https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1974&auto=format&fit=crop"
            zoom
            zoomIntensity={0.12}
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
            <h3 className="text-5xl italic mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>For Her</h3>
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-gray-900 uppercase tracking-widest rounded-none font-bold">
              Shop Girls
            </Button>
          </div>
        </div>
        <div className="relative group overflow-hidden">
          <ImageWithFallback 
            src="https://images.unsplash.com/photo-1503919545885-7f494119963c?q=80&w=1974&auto=format&fit=crop" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            alt="Boys Collection"
            zoom
            zoomIntensity={0.12}
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
            <h3 className="text-5xl italic mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>For Him</h3>
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-gray-900 uppercase tracking-widest rounded-none font-bold">
              Shop Boys
            </Button>
          </div>
        </div>
      </section>

      {/* Offline Store & Newsletter */}
      <section className="py-24 bg-gray-900 text-white relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 border border-gray-700 rounded-full text-xs uppercase tracking-widest text-gray-300">
                <MapPin className="w-3 h-3" /> Flagship Store
              </div>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                Experience Pinala <br/>
                <span className="text-gray-500">in Kozhikode</span>
              </h2>
              <p className="text-gray-400 text-lg max-w-md">
                Visit our exclusive boutique to feel the premium fabrics and explore our complete collection in person.
              </p>
              <div className="bg-gray-800 p-6 max-w-md">
                <p className="font-medium text-white mb-2">Opening Hours</p>
                <div className="flex justify-between text-sm text-gray-400 border-b border-gray-700 pb-2 mb-2">
                  <span>Mon - Sat</span>
                  <span>10:00 AM - 9:00 PM</span>
                </div>
                <div className="flex justify-between text-sm text-gray-400">
                  <span>Sunday</span>
                  <span>11:00 AM - 8:00 PM</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 md:p-12 text-gray-900 max-w-md mx-auto lg:ml-auto w-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-amber-100 rounded-full">
                  <Bell className="w-6 h-6 text-amber-700" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Online Store Coming Soon</h3>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">Be the first to know</p>
                </div>
              </div>
              <p className="text-gray-600 mb-8">
                We are putting the final touches on our online boutique. Sign up for exclusive early access and launch offers.
              </p>
              <div className="space-y-4">
                <Input 
                  type="email" 
                  placeholder="Your email address" 
                  className="bg-gray-50 border-gray-200 h-12 rounded-none focus-visible:ring-gray-900"
                />
                <Button className="w-full h-12 bg-gray-900 text-white hover:bg-gray-800 rounded-none uppercase tracking-widest">
                  Notify Me
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

