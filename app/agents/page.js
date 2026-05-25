import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const agents = [
  {
    name: "Rahul Sharma",
    city: "Mumbai",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Priya Reddy",
    city: "Hyderabad",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Amit Verma",
    city: "Delhi",
    image: "https://randomuser.me/api/portraits/men/54.jpg",
  },
  {
    name: "Sneha Kapoor",
    city: "Bangalore",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
  },
];

export default function AgentsPage() {
  return (
    <>
      <Navbar />

      <section className="pt-32 section-padding bg-gray-50">
        <div className="container-custom">
          <h1 className="heading-lg mb-4">Trusted Agents</h1>

          <p className="text-muted mb-12">
            Connect with verified real estate experts in India.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {agents.map((agent) => (
              <div
                key={agent.name}
                className="card p-8 text-center bg-white"
              >
                <img
                  src={agent.image}
                  alt={agent.name}
                  className="w-24 h-24 rounded-full object-cover mx-auto"
                />

                <h3 className="heading-md mt-5">
                  {agent.name}
                </h3>

                <p className="text-muted">
                  {agent.city}
                </p>

                <p className="text-yellow-500 mt-2">
                  ★★★★★
                </p>

                <button className="btn-primary mt-6">
                  Contact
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