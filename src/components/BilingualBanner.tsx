import { motion } from "framer-motion";

const BilingualBanner = () => (
  <motion.section
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    className="bg-primary py-10 sm:py-14 text-center px-4"
  >
    <p className="text-primary-foreground/80 text-sm tracking-[0.2em] uppercase mb-3">
      Bienvenidos
    </p>
    <p className="text-primary-foreground font-heading text-xl sm:text-2xl italic max-w-2xl mx-auto leading-relaxed">
      "En Lily's Nail & Spa nos complace brindarte un servicio excepcional."
    </p>
    <p className="text-primary-foreground/70 text-sm mt-4">
      We proudly serve our bilingual community in English & Spanish.
    </p>
  </motion.section>
);

export default BilingualBanner;
