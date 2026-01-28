"use client";

import { motion } from "framer-motion";
import { fadeIn, stagger, viewportConfig } from "@/lib/constants";
import { contactInfo, getWhatsappLink } from "@/lib/constants";
import { WhatsAppIcon, EmailIcon } from "@/components/icons";

export function CTASection() {
  const whatsappLink = getWhatsappLink(contactInfo.whatsappNumber);

  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* Background claro com gradiente */}
      <div className="absolute inset-0 bg-gradient-to-b from-stone-100/50 via-off-white to-white" />
      
      {/* Elementos decorativos */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-stone-200 rounded-full" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-stone-200 rounded-full" />

      <div className="relative max-w-3xl mx-auto text-center">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={viewportConfig}
          variants={stagger}
          className="space-y-8"
        >
          {/* Badge */}
          <motion.div
            variants={fadeIn}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-4 py-2 bg-accent/10 backdrop-blur-sm rounded-full text-sm text-accent border border-accent/20">
              Prefere um contato direto?
            </span>
          </motion.div>

          <motion.h2
            variants={fadeIn}
            transition={{ duration: 0.5 }}
            className="font-display text-4xl md:text-5xl lg:text-6xl text-dark leading-tight"
          >
            Vamos conversar sobre
            <br />
            <span className="text-accent">seu projeto</span>
          </motion.h2>

          <motion.p
            variants={fadeIn}
            transition={{ duration: 0.5 }}
            className="text-lg md:text-xl text-warm-gray max-w-xl mx-auto"
          >
            Me mande uma mensagem no WhatsApp ou por e-mail. 
            Respondo em até 24 horas.
          </motion.p>

          <motion.div
            variants={fadeIn}
            transition={{ duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
          >
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#25D366] text-white rounded-2xl font-medium hover:bg-[#20BD5A] hover:scale-105 transition-all duration-300 shadow-lg shadow-[#25D366]/20"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Falar no WhatsApp
            </a>

            <a
              href={`mailto:${contactInfo.email}`}
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-dark rounded-2xl font-medium border border-stone-200 hover:bg-stone-50 hover:scale-105 transition-all duration-300 shadow-sm"
            >
              <EmailIcon className="w-5 h-5" />
              Enviar e-mail
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
