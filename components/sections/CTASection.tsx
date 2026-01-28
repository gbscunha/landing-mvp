"use client";

import { motion } from "framer-motion";
import { fadeIn, stagger, viewportConfig } from "@/lib/constants";
import { contactInfo, getWhatsappLink } from "@/lib/constants";
import { WhatsAppIcon, EmailIcon } from "@/components/icons";

export function CTASection() {
  const whatsappLink = getWhatsappLink(contactInfo.whatsappNumber);

  return (
    <section className="relative py-16 sm:py-24 md:py-32 px-4 sm:px-6 overflow-hidden">
      {/* Background claro com gradiente */}
      <div className="absolute inset-0 bg-gradient-to-b from-stone-100/50 via-off-white to-white" />
      
      {/* Elementos decorativos - escondidos ou reduzidos em mobile */}
      <div className="absolute top-0 left-0 w-48 sm:w-72 md:w-96 h-48 sm:h-72 md:h-96 bg-accent/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-40 sm:w-60 md:w-80 h-40 sm:h-60 md:h-80 bg-accent/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
      {/* Círculos decorativos - escondidos em mobile para evitar overflow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[450px] md:w-[600px] h-[300px] sm:h-[450px] md:h-[600px] border border-stone-200 rounded-full hidden xs:block" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] sm:w-[300px] md:w-[400px] h-[200px] sm:h-[300px] md:h-[400px] border border-stone-200 rounded-full hidden xs:block" />

      <div className="relative max-w-3xl mx-auto text-center">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={viewportConfig}
          variants={stagger}
          className="space-y-5 sm:space-y-6 md:space-y-8"
        >
          {/* Badge */}
          <motion.div
            variants={fadeIn}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 bg-accent/10 backdrop-blur-sm rounded-full text-xs sm:text-sm text-accent border border-accent/20">
              Prefere um contato direto?
            </span>
          </motion.div>

          <motion.h2
            variants={fadeIn}
            transition={{ duration: 0.5 }}
            className="font-display text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-dark leading-tight px-2"
          >
            Vamos conversar sobre
            <br />
            <span className="text-accent">seu projeto</span>
          </motion.h2>

          <motion.p
            variants={fadeIn}
            transition={{ duration: 0.5 }}
            className="text-base sm:text-lg md:text-xl text-warm-gray max-w-xl mx-auto px-2"
          >
            Me mande uma mensagem no WhatsApp ou por e-mail. 
            Respondo em até 24 horas.
          </motion.p>

          <motion.div
            variants={fadeIn}
            transition={{ duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center pt-2 sm:pt-4 px-2"
          >
            {/* Botões com tap target mínimo de 44px */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 sm:gap-3 min-h-[48px] px-6 sm:px-8 py-3 sm:py-4 bg-[#25D366] text-white rounded-xl sm:rounded-2xl font-medium hover:bg-[#20BD5A] active:scale-[0.98] sm:hover:scale-105 transition-all duration-300 shadow-lg shadow-[#25D366]/20"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>Falar no WhatsApp</span>
            </a>

            <a
              href={`mailto:${contactInfo.email}`}
              className="group inline-flex items-center justify-center gap-2 sm:gap-3 min-h-[48px] px-6 sm:px-8 py-3 sm:py-4 bg-white text-dark rounded-xl sm:rounded-2xl font-medium border border-stone-200 hover:bg-stone-50 active:scale-[0.98] sm:hover:scale-105 transition-all duration-300 shadow-sm"
            >
              <EmailIcon className="w-5 h-5" />
              <span>Enviar e-mail</span>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
