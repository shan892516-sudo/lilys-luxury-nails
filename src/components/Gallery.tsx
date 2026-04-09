import { motion } from "framer-motion";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";

const images = [
  { src: gallery1, alt: "Intricate nail art with gold details" },
  { src: gallery2, alt: "Russian pedicure tools and treatment" },
  { src: gallery3, alt: "Chrome nail finish" },
  { src: gallery4, alt: "Classic French tip manicure" },
  { src: gallery5, alt: "Colorful nail art collection" },
  { src: gallery6, alt: "Lily's Nail & Spa interior" },
];

const Gallery = () => (
  <section id="gallery" className="section-padding">
    <div className="container-narrow">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <p className="text-primary text-sm tracking-[0.2em] uppercase mb-2">Our Work</p>
        <h2 className="text-3xl sm:text-4xl font-heading">Gallery</h2>
        <p className="text-muted-foreground mt-3 text-sm">130+ designs and counting</p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
        {images.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="aspect-square overflow-hidden rounded-lg group"
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              width={640}
              height={640}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Gallery;
