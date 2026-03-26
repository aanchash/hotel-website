import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const data = await req.json();

  console.log("Booking Data:", data);

  return NextResponse.json({
    message: "Booking successful!",
  });
}
