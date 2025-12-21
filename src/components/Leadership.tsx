'use client';

import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

export default function Leadership() {
  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 max-w-5xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <Quote className="text-adobe-red mx-auto mb-8 opacity-50" size={48} />
        <blockquote className="text-2xl md:text-4xl font-medium text-white leading-tight mb-8">
          &quot;I don&apos;t adopt tech for the sake of tech. I lead with AI because I want my team to have the freedom to solve the next big problem, not repeat the last one.&quot;
        </blockquote>
        <cite className="not-italic text-zinc-500 font-medium tracking-wide text-sm uppercase">
          — Leadership Philosophy
        </cite>
      </motion.div>
    </section>
  );
}
