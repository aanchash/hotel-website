import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import RoomCard from "@/components/RoomCard";
import Footer from "@/components/Footer";
import { rooms } from "@/data/rooms";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />

      <section className="py-20 px-8 bg-gray-100">
        <h2 className="text-3xl font-semibold text-center mb-4">
          Our Rooms
        </h2>
        <p className="text-center text-gray-500 mb-10">
          Explore our best rooms with premium comfort
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
