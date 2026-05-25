export default function Hero() {
  return (
    <section className="min-h-screen pt-28 gradient-bg flex items-center">
      <div className="container-custom grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <div className="inline-flex items-center gap-2 bg-white border rounded-full px-5 py-2 shadow-sm mb-6">
            <span className="w-2 h-2 bg-green-600 rounded-full"></span>
            <span className="text-sm font-semibold text-slate-700">
              India’s Premium Real Estate Platform
            </span>
          </div>

          <h1 className="heading-xl text-slate-950 mb-6">
            Find Your Dream Home Across India
          </h1>

          <p className="text-muted text-lg max-w-xl mb-8">
            Explore verified apartments, villas, plots, luxury homes and
            commercial spaces in top Indian cities with trusted agents.
          </p>

          <div className="bg-white p-4 rounded-3xl shadow-2xl grid md:grid-cols-4 gap-4 mb-8">
            <select className="input">
              <option>Mumbai</option>
              <option>Delhi</option>
              <option>Bangalore</option>
              <option>Hyderabad</option>
              <option>Pune</option>
            </select>

            <select className="input">
              <option>Buy</option>
              <option>Rent</option>
            </select>

            <select className="input">
              <option>₹50L - ₹1Cr</option>
              <option>₹1Cr - ₹3Cr</option>
              <option>₹3Cr+</option>
            </select>

            <button className="btn-primary">
              Search
            </button>
          </div>

          <div className="flex flex-wrap gap-4">
            <a href="/properties" className="btn-primary">
              Browse Properties
            </a>

            <a href="/contact" className="btn-dark">
              Contact Agent
            </a>
          </div>

          <div className="grid grid-cols-3 gap-6 mt-12 max-w-lg">
            <div>
              <h3 className="text-3xl font-black text-slate-950">10K+</h3>
              <p className="text-muted text-sm">Properties</p>
            </div>

            <div>
              <h3 className="text-3xl font-black text-slate-950">25+</h3>
              <p className="text-muted text-sm">Cities</p>
            </div>

            <div>
              <h3 className="text-3xl font-black text-slate-950">5K+</h3>
              <p className="text-muted text-sm">Happy Clients</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80"
            alt="Luxury home"
            className="rounded-[40px] shadow-2xl w-full h-[560px] object-cover"
          />

          <div className="absolute -bottom-8 left-8 bg-white rounded-3xl p-6 shadow-2xl max-w-xs">
            <p className="text-sm text-muted">Featured Property</p>
            <h3 className="text-xl font-black text-slate-950">
              Luxury Villa
            </h3>
            <p className="text-green-600 font-bold mt-1">
              ₹2.8 Cr · Bangalore
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}