export default function RoomCard({ room }: any) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 hover:shadow-2xl transition duration-300">
      <img
        src={room.image}
        className="w-full h-52 object-cover"
        alt={room.name}
      />

      <div className="p-5">
        <h2 className="text-xl font-semibold">{room.name}</h2>

        <p className="text-gray-600 mt-1">
          ₹{room.price} / night
        </p>

        <button className="mt-4 w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800">
          Book Now
        </button>
      </div>
    </div>
  );
}
