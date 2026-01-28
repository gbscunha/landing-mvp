"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { fadeIn, stagger } from "@/lib/constants";
import { ChevronDownIcon } from "@/components/icons";
import Chat from "@/components/Chat";

export function HeroSection() {
  return (
    <section className="relative min-h-[100dvh] flex flex-col justify-center px-4 sm:px-6 py-12 sm:py-16 md:py-20">
      {/* Background image */}
      <div className="absolute inset-0 -z-20">
        <Image
          src="/landing-mvp.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority
        />
      </div>
      {/* Overlay para legibilidade */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm -z-10" />

      <div className="max-w-4xl mx-auto w-full">
        <motion.div
          initial="initial"
          animate="animate"
          variants={stagger}
          className="text-center mb-6 sm:mb-8 md:mb-12"
        >
          <motion.h1
            variants={fadeIn}
            transition={{ duration: 0.5 }}
            className="font-display text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-4 sm:mb-6 text-balance px-2"
          >
            Explique sua ideia.
            <br />
            <span className="text-accent">Eu analiso e te respondo.</span>
          </motion.h1>

          <motion.p
            variants={fadeIn}
            transition={{ duration: 0.5 }}
            className="text-base sm:text-lg md:text-xl text-white/90 max-w-xl mx-auto px-2"
          >
            Responda algumas perguntas e eu te retorno com um caminho claro para
            seu projeto.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Chat />
        </motion.div>
      </div>

      {/* Scroll indicator - escondido em telas pequenas para não sobrepor o chat */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 hidden sm:block"
      >
        <div className="flex flex-col items-center gap-2 text-stone-400">
          <ChevronDownIcon className="w-5 h-5 animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
}
