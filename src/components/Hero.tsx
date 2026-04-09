import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-nails.jpg";

const Hero = () => (
  <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0">
      <img
        src={heroImage}
        alt="Luxury spa setting with pink flowers and towels"
        className="w-full h-full object-cover"
        width={1920}
        height={800}
      />
      <div className="absolute inset-0 bg-foreground/40" />
    </div>

    <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-primary-foreground/80 text-sm tracking-[0.3em] uppercase font-body mb-4"
      >
        West New York, NJ
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.15 }}
        className="text-4xl sm:text-5xl md:text-7xl font-heading text-primary-foreground leading-tight mb-6"
      >
        Excellence in <br className="hidden sm:block" />
        <em>Every Detail</em>
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.35 }}
        className="text-primary-foreground/90 text-base sm:text-lg max-w-xl mx-auto mb-8 font-body font-light"
      >
        Experience the premier nail salon in West New York. Specialized in Russian Pedicures and luxury nail care.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-4"
      >
        <Button asChild size="lg" className="rounded-full px-8 text-base">
          <a href="#booking">Request Appointment</a>
        </Button>
        <Button asChild variant="outline" size="lg" className="rounded-full px-8 text-base bg-primary-foreground/10 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20 hover:text-primary-foreground">
          <a href="#services">View Services</a>
        </Button>
      </motion.div>
    </div>

    <motion.a
      href="#services"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1, duration: 0.6 }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 text-primary-foreground/60 hover:text-primary-foreground transition-colors"
    >
      <ArrowDown className="w-6 h-6 animate-bounce" />
    </motion.a>
  </section>
);

export default Hero;
