'use client';

import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 max-w-7xl mx-auto pt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6">
          Engineering Enterprise <br className="hidden lg:block" />
          <span className="text-adobe-red">Capacity</span> through Experimentation.
        </h1>
        <p className="text-xl md:text-2xl text-zinc-400 max-w-3xl leading-relaxed">
          I lead high-performing teams at Adobe that turn &quot;what if&quot; into &quot;automated.&quot; From accounting to AI-first architecture, I build the systems that give time back to the business.
        </p>
      </motion.div>
    </section>
  );
}
