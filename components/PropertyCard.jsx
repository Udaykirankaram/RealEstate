export default function PropertyCard({ property }) {
  return (
    <div className="card group">
      <div className="relative overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="h-64 w-full object-cover group-hover:scale-110 transition duration-500"
        />

        <span className="absolute top-5 left-5 bg-green-600 text-white px-4 py-2 rounded-full text-sm font-bold">
          {property.tag || "Verified"}
        </span>
      </div>

      <div className="p-6">
        <p className="text-green-600 font-black text-xl">
          {property.price}
        </p>

        <h3 className="heading-md mt-2 text-slate-950">
          {property.title}
        </h3>

        <p className="text-muted mt-2">
          📍 {property.location}
        </p>

        <div className="grid grid-cols-3 gap-3 mt-5 text-sm">
          <div className="bg-slate-100 rounded-2xl p-3 text-center">
            <b>{property.beds}</b>
            <p>Beds</p>
          </div>

          <div className="bg-slate-100 rounded-2xl p-3 text-center">
            <b>{property.baths}</b>
            <p>Baths</p>
          </div>

          <div className="bg-slate-100 rounded-2xl p-3 text-center">
            <b>{property.area}</b>
            <p>Area</p>
          </div>
        </div>

        <button className="btn-dark w-full mt-6">
          View Details
        </button>
      </div>
    </div>
  );
}