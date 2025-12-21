'use client';

import { motion } from 'framer-motion';

const stack = [
  "Azure Integration",
  "ChatGPT 5.0 / LLMs",
  "ETL Pipelines",
  "RPA Automation",
  "SQL Server",
  "Python",
  "Scrum / Agile"
];

export default function TechStack() {
  return (
    <section className="py-20 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
       <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-10 text-center"
      >
        <h2 className="text-sm font-semibold text-adobe-red uppercase tracking-widest mb-2">Toolbox</h2>
        <h3 className="text-3xl font-bold text-white">Technical Stack</h3>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stack.map((tech, index) => (
          <motion.div
            key={tech}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="bg-zinc-900 border border-zinc-800 hover:border-adobe-red/50 p-6 rounded-xl flex items-center justify-center text-center hover:bg-zinc-800 transition-colors"
          >
            <span className="font-semibold text-zinc-200">{tech}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
