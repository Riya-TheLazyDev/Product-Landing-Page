"use client";

import { Instagram, Twitter, Facebook } from "lucide-react";
import { motion } from "framer-motion";
import { useMedia } from "@/hooks/useMedia";
import { resolveMediaUrl } from "@/services/mediaService";

export default function Footer() {
  const { bySection } = useMedia();
  const logoUrl = resolveMediaUrl(bySection.website_logo?.media_url);
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: [0.2, 0, 0.2, 1] as any } 
    }
  };

  return (
    <footer className="glass-premium relative mt-8 overflow-hidden rounded-t-3xl border-t border-white/10 pt-16 pb-10 sm:pt-20 md:pt-24 md:pb-12">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="container-page mb-12 grid grid-cols-1 gap-10 sm:mb-16 sm:grid-cols-2 sm:gap-12 md:mb-20 lg:grid-cols-4"
      >
        <motion.div variants={itemVariants} className="flex flex-col items-center md:items-start text-center md:text-left">
          {logoUrl ? (
            <img src={logoUrl} alt="Elevara" className="mb-4 max-h-12 max-w-[180px] object-contain" />
          ) : (
            <h3 className="text-2xl font-serif mb-4 tracking-[0.2em] gradient-text">ELEVARA</h3>
          )}
          <p className="text-[10px] uppercase tracking-[0.3em] text-foreground/40 mb-8">Facial & skincare</p>
          
          <div className="flex gap-6 text-foreground/40">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <Instagram size={18} className="hover:text-primary transition-all cursor-pointer" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <Twitter size={18} className="hover:text-primary transition-all cursor-pointer" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <Facebook size={18} className="hover:text-primary transition-all cursor-pointer" />
            </a>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="text-center md:text-left">
          <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-8 text-primary/60">Collection</h4>
          <ul className="space-y-4 text-[10px] uppercase tracking-widest text-foreground/40 font-bold">
            <li><a href="/#shop" className="hover:text-foreground transition-all cursor-pointer">Fragrances</a></li>
            <li><a href="/#shop" className="hover:text-foreground transition-all cursor-pointer">Rituals</a></li>
            <li><a href="/#shop" className="hover:text-foreground transition-all cursor-pointer">Bespoke</a></li>
            <li><a href="/#shop" className="hover:text-foreground transition-all cursor-pointer">Gifts</a></li>
          </ul>
        </motion.div>

        <motion.div variants={itemVariants} className="text-center md:text-left">
          <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-8 text-primary/60">Assistance</h4>
          <ul className="space-y-4 text-[10px] uppercase tracking-widest text-foreground/40 font-bold">
            <li><a href="#subscribe" className="hover:text-foreground transition-all cursor-pointer">Contact</a></li>
            <li><a href="#" className="hover:text-foreground transition-all cursor-pointer">Shipping</a></li>
            <li><a href="#" className="hover:text-foreground transition-all cursor-pointer">Policies</a></li>
            <li><a href="#" className="hover:text-foreground transition-all cursor-pointer">FAQ</a></li>
          </ul>
        </motion.div>

        <motion.div variants={itemVariants} className="text-center md:text-left">
          <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-8 text-primary/60">Philosophy</h4>
          <p className="text-[10px] uppercase tracking-widest text-foreground/30 leading-loose font-bold">
            Crafting cinematic experiences through the art of scent and liquid glass technology.
          </p>
        </motion.div>
      </motion.div>

      <div className="container-page pt-8 sm:pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 text-[9px] uppercase tracking-[0.25em] sm:tracking-[0.3em] text-foreground/30 font-bold text-center md:text-left">
        <p>© 2024 ELEVARA BEAUTY. ALL RIGHTS RESERVED.</p>
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 sm:gap-10">
          <a href="#" className="hover:text-foreground cursor-pointer transition-all">Privacy</a>
          <a href="#" className="hover:text-foreground cursor-pointer transition-all">Terms</a>
          <a href="#" className="hover:text-foreground cursor-pointer transition-all">Cookies</a>
        </div>
      </div>
    </footer>
  );
}
