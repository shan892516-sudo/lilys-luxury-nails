import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarIcon, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

const services = [
  "Classic Manicure",
  "Gel Manicure",
  "Dip Powder Manicure",
  "Acrylic Full Set",
  "Classic Pedicure",
  "Gel Pedicure",
  "Spa Pedicure",
  "Russian Pedicure",
  "Russian Pedi + Gel",
  "Russian Mani-Pedi Combo",
];

const BookingForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Appointment request sent! We'll call you to confirm.", {
      description: `${formData.service} — ${formData.date} at ${formData.time}`,
    });
    setFormData({ name: "", phone: "", service: "", date: "", time: "" });
  };

  return (
    <section id="booking" className="section-padding">
      <div className="container-narrow max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <p className="text-primary text-sm tracking-[0.2em] uppercase mb-2">Schedule a Visit</p>
          <h2 className="text-3xl sm:text-4xl font-heading">Request an Appointment</h2>
          <p className="text-muted-foreground text-sm mt-3">
            Fill out the form and we'll confirm your appointment by phone.
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="bg-card border border-border rounded-lg p-6 sm:p-8 space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                required
                maxLength={100}
                placeholder="Jane Doe"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                required
                type="tel"
                maxLength={20}
                placeholder="(551) 342-4943"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Service Type</Label>
            <Select
              value={formData.service}
              onValueChange={(v) => setFormData({ ...formData, service: v })}
              required
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a service" />
              </SelectTrigger>
              <SelectContent>
                {services.map((s) => (
                  <SelectItem key={s} value={s}>{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <Label htmlFor="date">Preferred Date</Label>
              <div className="relative">
                <Input
                  id="date"
                  required
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="time">Preferred Time</Label>
              <Input
                id="time"
                required
                type="time"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              />
            </div>
          </div>

          <Button type="submit" size="lg" className="w-full rounded-full">
            <Send className="w-4 h-4 mr-2" />
            Request Appointment
          </Button>
        </motion.form>
      </div>
    </section>
  );
};

export default BookingForm;
