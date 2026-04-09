import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import BookingForm from "@/components/BookingForm";
import BilingualBanner from "@/components/BilingualBanner";
import Footer from "@/components/Footer";
import AiChatbot from "@/components/AiChatbot";

const Index = () => (
  <div className="min-h-screen">
    <Header />
    <Hero />
    <Services />
    <Gallery />
    <Reviews />
    <BilingualBanner />
    <BookingForm />
    <Footer />
    <AiChatbot />
  </div>
);

export default Index;