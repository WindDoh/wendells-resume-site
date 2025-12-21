'use client';

import { motion } from 'framer-motion';

const history = [
  {
    year: '2022 — Present',
    role: 'Group Manager, DT/DI',
    description: 'Leading AI-first transformation. Focusing on AI Agents, RPA, and ETL to drive enterprise capacity.',
    badge: 'Current'
  },
  {
    year: '2014 — 2022',
    role: 'Head of Tech & Global Contract Ops',
    description: 'Scaled global data integrity. Managed 40k contracts/year and expanded operations to India.',
  },
  {
    year: '2009 — 2014',
    role: 'Manager, Order Management',
    description: 'Led Omniture integration. Built custom SQL reconciliation engines and the first automated reconciliation engines.',
  },
  {
    year: '2006 — 2009',
    role: 'Associate Accountant',
    description: 'Started at Omniture. Developed foundational financial logic for SaaS operations.',
  }
];

export default function Timeline() {
  return (
    <section className="py-20 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <h2 className="text-sm font-semibold text-adobe-red uppercase tracking-widest mb-2">The Pivot</h2>
        <h3 className="text-3xl font-bold text-white">20 Years of Evolution</h3>
      </motion.div>

      <div className="relative border-l border-zinc-800 ml-3 space-y-12">
        {history.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative pl-8 md:pl-12"
          >
            <span className={`absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full ring-4 ring-zinc-950 ${index === 0 ? 'bg-adobe-red' : 'bg-zinc-600'}`} />

            <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 mb-2">
              <span className="text-sm font-mono text-zinc-500 min-w-[120px]">{item.year}</span>
              <h4 className="text-xl font-bold text-white">{item.role}</h4>
            </div>

            <p className="text-zinc-400 max-w-2xl">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
