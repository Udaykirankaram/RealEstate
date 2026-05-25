const reviews = [
  {
    name: "Sneha Kapoor",
    city: "Bangalore",
    text:
      "IndiaHomes made our apartment search simple and stress-free. Verified listings and quick agent support helped a lot.",
  },
  {
    name: "Arjun Mehta",
    city: "Pune",
    text:
      "The property details were clear and the agents were professional. I found a rental home within a week.",
  },
  {
    name: "Kavya Nair",
    city: "Hyderabad",
    text:
      "Very clean platform with premium property options. It felt trustworthy compared to many other websites.",
  },
];

export default function Testimonials() {
  return (
    <section className="section-padding gradient-bg">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-green-600 font-bold mb-2">
            Client Reviews
          </p>

          <h2 className="heading-lg">
            Trusted By Home Buyers
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="card p-8"
            >
              <p className="text-yellow-500 text-xl mb-5">
                ★★★★★
              </p>

              <p className="text-muted">
                “{review.text}”
              </p>

              <div className="mt-8 pt-6 border-t">
                <h4 className="font-black text-slate-950">
                  {review.name}
                </h4>

                <p className="text-green-600 font-semibold">
                  {review.city}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}