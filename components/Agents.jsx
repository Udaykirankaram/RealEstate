const agents = [
  {
    name: "Rahul Sharma",
    city: "Mumbai",
    role: "Luxury Property Expert",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Priya Reddy",
    city: "Hyderabad",
    role: "Residential Consultant",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Amit Verma",
    city: "Delhi",
    role: "Commercial Space Advisor",
    image: "https://randomuser.me/api/portraits/men/54.jpg",
  },
];

export default function Agents() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-green-600 font-bold mb-2">
            Verified Experts
          </p>

          <h2 className="heading-lg">
            Meet Our Trusted Agents
          </h2>

          <p className="text-muted mt-4">
            Professional agents helping you buy, rent, and invest with
            confidence.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {agents.map((agent) => (
            <div
              key={agent.name}
              className="card p-8 text-center"
            >
              <div className="relative w-28 h-28 mx-auto">
                <img
                  src={agent.image}
                  alt={agent.name}
                  className="w-28 h-28 rounded-full object-cover border-4 border-white shadow-xl"
                />

                <span className="absolute bottom-1 right-1 w-5 h-5 bg-green-600 border-4 border-white rounded-full"></span>
              </div>

              <h3 className="heading-md mt-6">
                {agent.name}
              </h3>

              <p className="text-green-600 font-semibold mt-1">
                {agent.role}
              </p>

              <p className="text-muted">
                {agent.city}
              </p>

              <p className="text-yellow-500 mt-3 text-lg">
                ★★★★★
              </p>

              <button className="btn-dark mt-6 w-full">
                Contact Agent
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}