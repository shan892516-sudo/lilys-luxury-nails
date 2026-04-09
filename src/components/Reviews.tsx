import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Maria G.",
    text: "Great prices, great quality and great service. I always leave feeling beautiful!",
    rating: 5,
  },
  {
    name: "Daniela R.",
    text: "The best Russian pedicure I've ever had. They take their time and the results are flawless.",
    rating: 5,
  },
  {
    name: "Jessica L.",
    text: "Love this place! The staff is super friendly and the nail art options are amazing. Highly recommend!",
    rating: 5,
  },
  {
    name: "Ana P.",
    text: "Me encanta el servicio. Siempre me hacen exactamente lo que quiero. The color selection is huge!",
    rating: 5,
  },
];

const Reviews = () => (
  <section id="reviews" className="section-padding bg-blush">
    <div className="container-narrow">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <p className="text-primary text-sm tracking-[0.2em] uppercase mb-2">Testimonials</p>
        <h2 className="text-3xl sm:text-4xl font-heading">What Our Clients Say</h2>
        <div className="flex items-center justify-center gap-1 mt-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="w-5 h-5 fill-gold text-gold" />
          ))}
          <span className="ml-2 text-sm text-muted-foreground font-medium">4.9 on Google</span>
        </div>
      </motion.div>

      <div className="grid sm:grid-cols-2 gap-6">
        {reviews.map((review, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="bg-card rounded-lg p-6 border border-border relative"
          >
            <Quote className="w-8 h-8 text-primary/20 absolute top-4 right-4" />
            <div className="flex gap-1 mb-3">
              {Array.from({ length: review.rating }).map((_, j) => (
                <Star key={j} className="w-4 h-4 fill-gold text-gold" />
              ))}
            </div>
            <p className="text-foreground text-sm leading-relaxed mb-4 italic">"{review.text}"</p>
            <p className="text-muted-foreground text-xs font-medium">— {review.name}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Reviews;
