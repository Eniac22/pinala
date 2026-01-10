import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function VisitUsPage() {
  return (
    <div className="w-full">
      {/* Map Section - Simulated with image/iframe placeholder */}
      <div className="w-full h-[50vh] bg-gray-200 relative">
         <iframe 
           src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62652.81001182417!2d75.75093676640717!3d11.258753099999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba65938563d4747%3A0x32150641ca32ecab!2sKozhikode%2C%20Kerala!5e0!3m2!1sen!2sin!4v1708100000000!5m2!1sen!2sin" 
           width="100%" 
           height="100%" 
           style={{border:0}} 
           allowFullScreen="" 
           loading="lazy"
           className="grayscale opacity-80 hover:opacity-100 transition-opacity duration-500"
         ></iframe>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white p-6 shadow-xl max-w-md w-[90%] hidden md:block">
         <h3 className="text-xl font-bold tracking-wide mb-2"><span className="square-peg-regular">Pinala</span> Flagship Store</h3>
        <p className="text-gray-500">Kozhikode, Kerala, India</p>
      </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Store Details */}
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-bold uppercase tracking-wide mb-6">Get in Touch</h2>
              <p className="text-gray-500 text-lg leading-relaxed">
                We love hearing from our customers. Whether you have a question about a product, 
                need styling advice for your little one, or want to know more about our upcoming online launch, 
                we are here to help.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-gray-900">
                  <MapPin className="w-5 h-5" />
                  <span className="font-bold uppercase tracking-wide text-sm">Address</span>
                </div>
                <p className="text-gray-500 pl-8">
                  <span><span className="square-peg-regular">Pinala</span> <span className="square-peg-regular">Premium Fashion</span></span><br/>
                  High Street, Calicut<br/>
                  Kozhikode, Kerala 673001
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-gray-900">
                  <Phone className="w-5 h-5" />
                  <span className="font-bold uppercase tracking-wide text-sm">Phone</span>
                </div>
                <p className="text-gray-500 pl-8">
                  +91 812 995 2555
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-gray-900">
                  <Mail className="w-5 h-5" />
                  <span className="font-bold uppercase tracking-wide text-sm">Email</span>
                </div>
                <p className="text-gray-500 pl-8">
                  pinalaclothing@gmail.com
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-gray-900">
                  <Clock className="w-5 h-5" />
                  <span className="font-bold uppercase tracking-wide text-sm">Hours</span>
                </div>
                <p className="text-gray-500 pl-8">
                  Mon-Sat: 10am - 9pm<br/>
                  Sun: 11am - 8pm
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gray-50 p-8 md:p-12">
            <h3 className="text-xl font-bold uppercase tracking-wide mb-8">Send us a message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">First Name</label>
                  <Input className="bg-white rounded-none border-gray-200 h-12" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Last Name</label>
                  <Input className="bg-white rounded-none border-gray-200 h-12" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Email</label>
                <Input type="email" className="bg-white rounded-none border-gray-200 h-12" />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Message</label>
                <Textarea className="bg-white rounded-none border-gray-200 min-h-[150px] resize-none" />
              </div>

              <Button className="w-full h-12 bg-gray-900 hover:bg-gray-800 text-white uppercase tracking-widest rounded-none">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

