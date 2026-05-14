// app/faqs/page.tsx
import FAQHeader from "@/components/faq/FAQHeader";
import FAQSection from "@/components/faq/FAQSection";
import ContactSection from "@/components/faq/ContactSection";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";

export default function FAQPage() {
  return (
    <main className="bg-white">
      <Navbar />
      <FAQHeader />
      <FAQSection />
      <ContactSection />
      <Footer />
    </main>
  );
}