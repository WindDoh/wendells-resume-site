'use client';

import { motion } from 'framer-motion';
import { FileText, ArrowRight, Database } from 'lucide-react';

export default function ProjectSpotlight() {
  return (
    <section className="py-20 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto bg-zinc-900/30 border-y border-zinc-800">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
        >
          <h2 className="text-sm font-semibold text-adobe-red uppercase tracking-widest mb-2">Project Spotlight</h2>
          <h3 className="text-3xl font-bold text-white mb-6">&quot;Pied Piper&quot;</h3>
          <p className="text-xl text-zinc-300 mb-6">
            Intelligent Document Processing (IDP) system that transformed the CRM-to-ERP booking and billing lifecycle.
          </p>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
               <div className="mt-1 text-adobe-red"><FileText size={20} /></div>
               <p className="text-zinc-400">Extracted data from unstructured PDFs to automate entry.</p>
            </div>
            <div className="flex items-start gap-3">
               <div className="mt-1 text-adobe-red"><Database size={20} /></div>
               <p className="text-zinc-400">Drastically reduced &quot;time-to-cash&quot; via intelligent extraction and validation.</p>
            </div>
          </div>
        </motion.div>

        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
        >
             {/* Abstract visual representation of the process */}
            <div className="bg-zinc-950 p-6 rounded-xl border border-zinc-800 shadow-2xl relative overflow-hidden">
                <div className="flex justify-between items-center mb-8">
                    <div className="h-20 w-16 bg-zinc-800 rounded flex items-center justify-center border border-zinc-700">
                        <span className="text-xs text-zinc-500">PDF</span>
                    </div>
                    <ArrowRight className="text-zinc-600 animate-pulse" />
                    <div className="h-20 w-16 bg-adobe-red/10 rounded flex items-center justify-center border border-adobe-red/30">
                        <span className="text-xs text-adobe-red">JSON</span>
                    </div>
                    <ArrowRight className="text-zinc-600 animate-pulse" />
                     <div className="h-20 w-16 bg-zinc-800 rounded flex items-center justify-center border border-zinc-700">
                        <span className="text-xs text-zinc-500">ERP</span>
                    </div>
                </div>
                <div className="space-y-2 font-mono text-xs text-zinc-500">
                    <div className="flex justify-between"><span>Extraction Confidence:</span> <span className="text-green-500">98.5%</span></div>
                    <div className="flex justify-between"><span>Processing Time:</span> <span className="text-green-500">&lt; 2s</span></div>
                    <div className="w-full bg-zinc-900 h-1 mt-2 rounded-full overflow-hidden">
                        <div className="bg-adobe-red w-3/4 h-full"></div>
                    </div>
                </div>
            </div>
        </motion.div>
      </div>
    </section>
  );
}
