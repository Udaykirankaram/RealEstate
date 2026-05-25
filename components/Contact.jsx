export default function Contact() {
  return (
    <section className="section-padding bg-slate-950 text-white">
      <div className="container-custom grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <p className="text-green-400 font-bold mb-3">
            Contact Us
          </p>

          <h2 className="heading-lg mb-6">
            Ready To Find Your Next Property?
          </h2>

          <p className="text-gray-300 leading-8 mb-10">
            Speak with our expert real estate team for buying, renting, selling,
            or investing in premium Indian properties.
          </p>

          <div className="grid sm:grid-cols-2 gap-5">
            <div className="bg-white/10 p-6 rounded-3xl">
              <h3 className="font-bold">Office</h3>
              <p className="text-gray-300 mt-2">
                Hyderabad, Telangana, India
              </p>
            </div>

            <div className="bg-white/10 p-6 rounded-3xl">
              <h3 className="font-bold">Phone</h3>
              <p className="text-gray-300 mt-2">
                +91 98765 43210
              </p>
            </div>

            <div className="bg-white/10 p-6 rounded-3xl">
              <h3 className="font-bold">Email</h3>
              <p className="text-gray-300 mt-2">
                support@indiahomes.in
              </p>
            </div>

            <div className="bg-white/10 p-6 rounded-3xl">
              <h3 className="font-bold">Hours</h3>
              <p className="text-gray-300 mt-2">
                Mon - Sat, 9 AM - 7 PM
              </p>
            </div>
          </div>
        </div>

        <form className="bg-white text-slate-950 p-8 rounded-[32px] shadow-2xl space-y-5">
          <input
            className="input"
            placeholder="Your Name"
          />

          <input
            className="input"
            placeholder="Email Address"
          />

          <input
            className="input"
            placeholder="Phone Number"
          />

          <textarea
            className="input h-36"
            placeholder="Tell us your requirement"
          />

          <button className="btn-primary w-full">
            Send Inquiry
          </button>
        </form>
      </div>
    </section>
  );
}