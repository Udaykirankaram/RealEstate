import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <section className="pt-32 section-padding">
        <div className="container-custom grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="heading-lg mb-6">
              About IndiaHomes
            </h1>

            <p className="text-muted mb-5">
              IndiaHomes is a modern real estate platform built to help people
              buy, rent, and explore premium properties across India.
            </p>

            <p className="text-muted">
              We focus on verified listings, trusted agents, transparent
              pricing, and a simple property discovery experience.
            </p>

            <div className="grid grid-cols-3 gap-6 mt-10">
              <div>
                <h3 className="text-3xl font-bold text-green-600">
                  10K+
                </h3>
                <p className="text-muted">Listings</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-green-600">
                  25+
                </h3>
                <p className="text-muted">Cities</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-green-600">
                  5K+
                </h3>
                <p className="text-muted">Customers</p>
              </div>
            </div>
          </div>

          <img
            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=80"
            alt="Real estate office"
            className="rounded-3xl shadow-xl"
          />
        </div>
      </section>

      <Footer />
    </>
  );
}