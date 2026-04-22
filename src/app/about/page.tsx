import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function About() {
  return (
    <>
      <Navbar />

      <div className="p-10">
        <h1 className="text-3xl font-bold mb-4">About Us</h1>
        <p>
          We provide high-quality fuel services with modern
          infrastructure and customer satisfaction.
        </p>
      </div>

      <Footer />
    </>
  );
}