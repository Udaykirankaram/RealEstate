import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <section className="pt-32 section-padding bg-gray-50">
        <div className="container-custom grid lg:grid-cols-2 gap-12">
          <div>
            <h1 className="heading-lg mb-6">
              Contact Our Team
            </h1>

            <p className="text-muted mb-8">
              Have questions about buying, renting, or listing a property?
              Send us your inquiry.
            </p>

            <div className="space-y-5">
              <div className="card p-6">
                <h3 className="font-bold">Office Address</h3>
                <p className="text-muted">
                  Hyderabad, Telangana, India
                </p>
              </div>

              <div className="card p-6">
                <h3 className="font-bold">Phone</h3>
                <p className="text-muted">
                  +91 98765 43210
                </p>
              </div>

              <div className="card p-6">
                <h3 className="font-bold">Email</h3>
                <p className="text-muted">
                  support@indiahomes.in
                </p>
              </div>
            </div>
          </div>

          <form className="card p-8 space-y-5 bg-white">
            <input
              type="text"
              placeholder="Your Name"
              className="input"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="input"
            />

            <input
              type="text"
              placeholder="Phone Number"
              className="input"
            />

            <textarea
              placeholder="Message"
              className="input h-36"
            />

            <button className="btn-primary w-full">
              Send Inquiry
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </>
  );
}