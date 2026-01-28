"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { fadeIn, stagger } from "@/lib/constants";
import { ChevronDownIcon } from "@/components/icons";
import Chat from "@/components/Chat";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 py-20">
      {/* Background image */}
      <div className="absolute inset-0 -z-20">
        <Image
          src="/landing-mvp.png"
          alt=""
          fill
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
          className="text-center mb-12"
        >
          <motion.h1
            variants={fadeIn}
            transition={{ duration: 0.5 }}
            className="font-display text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6 text-balance"
          >
            Explique sua ideia.
            <br />
            <span className="text-accent">Eu analiso e te respondo.</span>
          </motion.h1>

          <motion.p
            variants={fadeIn}
            transition={{ duration: 0.5 }}
            className="text-lg md:text-xl text-white max-w-xl mx-auto"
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

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2 text-stone-400">
          {/* <span className="text-xs uppercase tracking-wider">Saiba mais</span> */}
          <ChevronDownIcon className="w-5 h-5 animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
}
