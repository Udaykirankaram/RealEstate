import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white pt-16 pb-8">
      <div className="container-custom">
        <div className="grid md:grid-cols-4 gap-10 border-b border-white/10 pb-12">
          <div>
            <Link
              href="/"
              className="text-3xl font-black"
            >
              India<span className="text-green-500">Homes</span>
            </Link>

            <p className="text-gray-400 mt-5 leading-7">
              Premium real estate platform for buying, renting and investing in
              verified Indian properties.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-5">Quick Links</h4>

            <div className="space-y-3 text-gray-400">
              <p>Home</p>
              <p>Properties</p>
              <p>Cities</p>
              <p>Agents</p>
              <p>Contact</p>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-5">Popular Cities</h4>

            <div className="space-y-3 text-gray-400">
              <p>Mumbai</p>
              <p>Delhi</p>
              <p>Bangalore</p>
              <p>Hyderabad</p>
              <p>Pune</p>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-5">Contact</h4>

            <div className="space-y-3 text-gray-400">
              <p>Hyderabad, India</p>
              <p>+91 98765 43210</p>
              <p>support@indiahomes.in</p>
            </div>
          </div>
        </div>

        <p className="text-gray-500 text-center mt-8">
          © 2026 IndiaHomes. All rights reserved.
        </p>
      </div>
    </footer>
  );
}