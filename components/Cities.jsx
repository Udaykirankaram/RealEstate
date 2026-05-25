const cities = [
  {
    name: "Mumbai",
    count: "2,450 Properties",
    image:
      "https://images.unsplash.com/photo-1566552881560-0be862a7c445?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Delhi",
    count: "1,890 Properties",
    image:
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Bangalore",
    count: "2,120 Properties",
    image:
      "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Hyderabad",
    count: "1,760 Properties",
    image:
      "https://images.unsplash.com/photo-1577086664693-894d8405334a?auto=format&fit=crop&w=900&q=80",
  },
];

export default function Cities() {
  return (
    <section className="section-padding gradient-bg">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-green-600 font-bold mb-2">
            Top Indian Cities
          </p>

          <h2 className="heading-lg">
            Explore Properties By City
          </h2>

          <p className="text-muted mt-4">
            Discover homes and commercial spaces in India’s most active real
            estate markets.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-7">
          {cities.map((city) => (
            <div
              key={city.name}
              className="relative h-80 rounded-[32px] overflow-hidden group shadow-xl"
            >
              <img
                src={city.image}
                alt={city.name}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>

              <div className="absolute bottom-6 left-6 right-6 text-white">
                <h3 className="text-2xl font-black">
                  {city.name}
                </h3>

                <p className="text-gray-200 mt-1">
                  {city.count}
                </p>

                <a
                  href="/cities"
                  className="inline-block mt-5 bg-white text-slate-950 px-5 py-2 rounded-full font-bold"
                >
                  Explore
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}