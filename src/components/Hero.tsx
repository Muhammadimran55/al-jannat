export default function Hero() {
  return (
    <section className="relative h-[90vh] w-full">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/hero.jpg')",
        }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex items-center h-full px-6 md:px-20">
        <div className="max-w-2xl text-white">

          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4">
            Powering <span className="text-green-400">Your Journey</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-200 mb-6">
            High-quality fuel, modern services, and a premium experience
            for every customer on the road.
          </p>

          <div className="flex gap-4">
            <button className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-lg font-semibold transition">
              Our Services
            </button>

            <button className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-black transition">
              Contact Us
            </button>
          </div>

        </div>
      </div>

    </section>
  );
}