import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Card } from "./ui/card";
import {  Send } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-20 px-4 bg-gradient-to-br from-teal-900 via-emerald-800 to-teal-800 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(16,185,129,0.2),transparent_50%)]"></div>
      {/* <div className="absolute bottom-0 right-0 opacity-10">
        <img 
          src="figma:asset/eb870c87fd8d5505b0ffe04195f4fd611a91f3b7.png" 
          alt="" 
          className="w-[500px] h-[500px]"
        />
      </div> */}
      <div className="container mx-auto max-w-3xl relative z-10">
        <div className="text-center mb-12">
          <div className="inline-block mb-4 px-5 py-2 bg-emerald-400/20 backdrop-blur-sm border border-emerald-400/30 rounded-full text-emerald-300 text-sm font-semibold">
            LET'S TALK
          </div>
          <h2 className="mb-4 text-5xl font-bold text-white">Get In Touch</h2>
          <p className="text-teal-100 text-lg">
            Ready to grow your business? Let's talk.
          </p>
        </div>

        <form className="space-y-6 bg-white/95 backdrop-blur-lg rounded-3xl p-10 shadow-2xl border border-white/20">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-bold text-teal-900 mb-2">
                Name
              </label>
              <Input
                id="name"
                placeholder="Your name"
                className="border-2 border-gray-200 focus:border-teal-600 focus:ring-teal-600 rounded-xl h-12"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-bold text-teal-900 mb-2">
                Email
              </label>
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                className="border-2 border-gray-200 focus:border-teal-600 focus:ring-teal-600 rounded-xl h-12"
              />
            </div>
          </div>

          <div>
            <label htmlFor="service" className="block text-sm font-bold text-teal-900 mb-2">
              Service Interested In
            </label>
            <select
              id="service"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent h-12 font-medium"
            >
           
              <option>Search Engine Optimization (SEO)</option>
              <option>Digital Advertising</option>
              <option>Content Marketing</option>
              <option>Email Marketing</option>
              <option>Website Development and Analytics</option>
                 <option >Multiple Services</option>
            </select>
          </div>

          <div className="pl-2">
            <label htmlFor="message" className="block text-sm font-bold text-teal-900 mb-2">
              Message
            </label>
            <Textarea
              id="message"
              placeholder="Tell us about your project..."
              rows={6}
              className="border-2 border-gray-200 focus:border-teal-600 focus:ring-teal-600 rounded-xl"
            />
          </div>

          <Button className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white py-7 text-lg font-bold rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all">
            Send Message
            <Send className="ml-2 h-6 w-6" />
          </Button>
        </form>
      </div>
    </section>
  );
}