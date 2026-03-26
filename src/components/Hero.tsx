export default function Hero() {
  return (
    <div
      className="h-[90vh] bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1566073771259-6a8506099945')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative flex flex-col items-center justify-center h-full text-white text-center px-4">
        <h1 className="text-5xl md:text-6xl font-bold mb-4">
          Experience Luxury Like Never Before
        </h1>

        <p className="text-lg md:text-xl mb-6">
          Comfort, elegance and unforgettable stay
        </p>

        <a
          href="/booking"
          className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition"
        >
          Book Now
        </a>
      </div>
    </div>
  );
}
