import Navbar from "@/components/Navbar";
import RoomCard from "@/components/RoomCard";
import Footer from "@/components/Footer";
import { rooms } from "@/data/rooms";

export default function RoomsPage() {
  return (
    <>
      <Navbar />

      {/* Header Section */}
      <div className="bg-gray-900 text-white py-16 text-center">
        <h1 className="text-4xl font-bold mb-2">Our Rooms</h1>
        <p className="text-gray-300">
          Choose from our luxurious and comfortable rooms
        </p>
      </div>

      {/* Rooms Grid */}
      <div className="px-8 py-16 bg-gray-100 min-h-screen">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {rooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}
