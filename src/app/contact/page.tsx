import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";

export default function Contact() {
  return (
    <>
      <Navbar />

      <div className="p-10">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Contact Us
        </h1>
        <ContactForm />
      </div>

      <Footer />
    </>
  );
}