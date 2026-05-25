import PropertyCard from "./PropertyCard";

const properties = [
  {
    title: "Luxury Sea View Apartment",
    price: "₹1.25 Cr",
    location: "Bandra, Mumbai",
    beds: 3,
    baths: 2,
    area: "1450 sqft",
    tag: "For Sale",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Premium Family Villa",
    price: "₹2.8 Cr",
    location: "Whitefield, Bangalore",
    beds: 4,
    baths: 4,
    area: "3200 sqft",
    tag: "Luxury",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Modern Office Space",
    price: "₹95 Lakh",
    location: "Hitech City, Hyderabad",
    beds: 0,
    baths: 2,
    area: "1800 sqft",
    tag: "Commercial",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80",
  },
];

export default function Properties() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <p className="text-green-600 font-bold mb-2">
              Featured Listings
            </p>

            <h2 className="heading-lg">
              Premium Properties For You
            </h2>
          </div>

          <a href="/properties" className="btn-dark w-fit">
            View All Properties
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {properties.map((property) => (
            <PropertyCard key={property.title} property={property} />
          ))}
        </div>
      </div>
    </section>
  );
}