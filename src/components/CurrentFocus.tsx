'use client';

import { motion } from 'framer-motion';
import { Target, Bot, Zap } from 'lucide-react';

export default function CurrentFocus() {
  return (
    <section className="py-20 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-10"
      >
        <h2 className="text-sm font-semibold text-adobe-red uppercase tracking-widest mb-2">The North Star</h2>
        <h3 className="text-3xl font-bold text-white">Current Focus</h3>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 md:p-12 relative overflow-hidden group hover:border-zinc-700 transition-colors"
      >
        <div className="absolute top-0 right-0 p-12 opacity-5 group-hover:opacity-10 transition-opacity">
          <Target size={200} />
        </div>

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-adobe-red/10 text-adobe-red text-sm font-medium mb-6">
            <Bot size={16} />
            <span>DT/DI Team</span>
          </div>

          <h4 className="text-2xl md:text-4xl font-bold text-white mb-6">
            Redesigning workflows to create <span className="text-adobe-red">4,000+ hours</span> of capacity.
          </h4>

          <p className="text-zinc-400 text-lg mb-8 max-w-2xl">
            Our 2026 goal is driven by AI Agents and Azure/ChatGPT 5.0 integration, fundamentally shifting how the enterprise operates by automating complex, high-touch processes.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-zinc-800 rounded-lg text-white">
                <Zap size={24} />
              </div>
              <div>
                <h5 className="font-semibold text-white">AI-First Workflows</h5>
                <p className="text-sm text-zinc-500">Moving beyond simple automation to intelligent agents.</p>
              </div>
            </div>
             <div className="flex items-start gap-4">
              <div className="p-2 bg-zinc-800 rounded-lg text-white">
                <Bot size={24} />
              </div>
              <div>
                <h5 className="font-semibold text-white">Azure / ChatGPT 5.0</h5>
                <p className="text-sm text-zinc-500">Leveraging cutting-edge LLMs for enterprise scale.</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
