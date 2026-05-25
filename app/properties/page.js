import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PropertyCard from "@/components/PropertyCard";

const properties = [
  {
    title: "Luxury Apartment",
    price: "₹1.25 Cr",
    location: "Mumbai",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
  },

  {
    title: "Modern Villa",
    price: "₹2.8 Cr",
    location: "Bangalore",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
  },
];

export default function PropertiesPage() {

  return (
    <>
      <Navbar />

      <section className="pt-32 section-padding">

        <div className="container-custom">

          <h1 className="heading-lg mb-12">
            Properties
          </h1>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {properties.map((property) => (
              <PropertyCard
                key={property.title}
                property={property}
              />
            ))}

          </div>

        </div>

      </section>

      <Footer />
    </>
  );
}