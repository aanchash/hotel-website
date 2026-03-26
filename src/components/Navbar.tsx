import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-black text-white shadow-md">
      <h1 className="text-2xl font-semibold tracking-wide">
        Royal Stay
      </h1>

      <div className="space-x-6 text-lg">
        <Link href="/" className="hover:text-gray-300">Home</Link>
        <Link href="/rooms" className="hover:text-gray-300">Rooms</Link>
        <Link href="/booking" className="hover:text-gray-300">Book</Link>
      </div>
    </nav>
  );
}
