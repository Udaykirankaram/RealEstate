import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const cities = [
  ["Mumbai", "2,450 Properties"],
  ["Delhi", "1,890 Properties"],
  ["Bangalore", "2,120 Properties"],
  ["Hyderabad", "1,760 Properties"],
  ["Pune", "1,430 Properties"],
  ["Chennai", "1,250 Properties"],
];

export default function CitiesPage() {
  return (
    <>
      <Navbar />

      <section className="pt-32 section-padding">
        <div className="container-custom">
          <h1 className="heading-lg mb-4">Popular Cities</h1>

          <p className="text-muted mb-12">
            Explore top real estate locations across India.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {cities.map(([city, count]) => (
              <div
                key={city}
                className="card p-8 bg-white"
              >
                <h3 className="heading-md text-slate-900">
                  {city}
                </h3>

                <p className="text-muted mt-3">
                  {count}
                </p>

                <button className="btn-primary mt-6">
                  Explore City
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}