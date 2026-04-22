export default function Services() {
  return (
    <section className="p-10 bg-gray-100">
      <h2 className="text-3xl font-bold mb-6 text-center">
        Our Services
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-5 shadow rounded-xl">
          <h3 className="text-xl font-semibold">Fuel Supply</h3>
          <p>High quality petrol and diesel.</p>
        </div>

        <div className="bg-white p-5 shadow rounded-xl">
          <h3 className="text-xl font-semibold">Car Wash</h3>
          <p>Modern washing system.</p>
        </div>

        <div className="bg-white p-5 shadow rounded-xl">
          <h3 className="text-xl font-semibold">Mini Mart</h3>
          <p>Snacks and daily essentials.</p>
        </div>
      </div>
    </section>
  );
}