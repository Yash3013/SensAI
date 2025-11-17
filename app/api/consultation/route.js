import { NextResponse } from "next/server";
import { db } from "@/lib/prisma";

export async function POST(req) {
  try {
    const { name, email, message } = await req.json();
    if (!name || !email || !message) {
      return NextResponse.json({ error: "All fields are required." }, { status: 400 });
    }

    // Store the consultation request in the database
    await db.consultationRequest.create({
      data: { name, email, message }
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Consultation request failed:", error);
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
  }
}
