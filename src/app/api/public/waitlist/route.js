import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

export async function POST(request) {
  try {
    const body = await request.json();
    const service = String(body.service || "").trim();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const businessType = String(body.businessType || "").trim();
    const needMost = String(body.needMost || "").trim();

    if (!service || !name || !email || !businessType || !needMost) {
      return NextResponse.json(
        { error: "All fields (name, email, business type, what you need most) are required." },
        { status: 400 }
      );
    }

    const db = await getDb();
    const doc = {
      service,
      name,
      email,
      businessType,
      needMost,
      status: "new",
      createdAt: new Date(),
    };

    const result = await db.collection("waitlist").insertOne(doc);

    return NextResponse.json(
      { success: true, id: result.insertedId.toString() },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/public/waitlist error:", error);
    return NextResponse.json(
      { error: "Failed to save waitlist submission." },
      { status: 500 }
    );
  }
}
