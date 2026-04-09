import { motion } from "framer-motion";
import { Sparkles, Gem, Star, Heart } from "lucide-react";

const categories = [
  {
    icon: Sparkles,
    title: "Manicures",
    items: [
      { name: "Classic Manicure", price: "$15+" },
      { name: "Gel Manicure", price: "$30+" },
      { name: "Dip Powder Manicure", price: "$35+" },
      { name: "Acrylic Full Set", price: "$40+" },
      { name: "Nail Art (per nail)", price: "$5+" },
    ],
  },
  {
    icon: Gem,
    title: "Pedicures",
    items: [
      { name: "Classic Pedicure", price: "$25+" },
      { name: "Gel Pedicure", price: "$40+" },
      { name: "Spa Pedicure", price: "$45+" },
      { name: "Hot Stone Pedicure", price: "$55+" },
    ],
  },
  {
    icon: Star,
    title: "Russian Pedicure",
    description: "Our signature specialty — a meticulous, drill-based technique for perfectly clean and smooth cuticles and skin. A 1.5–4 hour transformative experience.",
    items: [
      { name: "Russian Pedicure", price: "$65+" },
      { name: "Russian Pedi + Gel", price: "$85+" },
      { name: "Russian Mani-Pedi Combo", price: "$110+" },
    ],
  },
  {
    icon: Heart,
    title: "Specials & Add-Ons",
    items: [
      { name: "Paraffin Treatment", price: "$10+" },
      { name: "French Tips", price: "$10+" },
      { name: "Chrome / Cat Eye Finish", price: "$15+" },
      { name: "Nail Repair (per nail)", price: "$5+" },
    ],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

const Services = () => (
  <section id="services" className="section-padding bg-blush">
    <div className="container-narrow">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <p className="text-primary text-sm tracking-[0.2em] uppercase mb-2">What We Offer</p>
        <h2 className="text-3xl sm:text-4xl font-heading">Our Services</h2>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.title}
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="bg-card rounded-lg p-6 sm:p-8 border border-border shadow-sm"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                <cat.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-xl font-heading font-semibold">{cat.title}</h3>
            </div>
            {cat.description && (
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{cat.description}</p>
            )}
            <ul className="space-y-3">
              {cat.items.map((item) => (
                <li key={item.name} className="flex justify-between items-center text-sm">
                  <span className="text-foreground">{item.name}</span>
                  <span className="text-primary font-medium">{item.price}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
