import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

function normalizeWebsiteUrl(raw) {
  const trimmed = String(raw || "").trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export async function POST(request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const websiteUrl = normalizeWebsiteUrl(body.websiteUrl);
    const biggestIssue = String(body.biggestIssue || "").trim();
    const notes = String(body.notes || "").trim();

    if (!name || !email || !websiteUrl || !biggestIssue) {
      return NextResponse.json(
        {
          error:
            "All required fields (name, email, website URL, biggest issue) must be filled.",
        },
        { status: 400 }
      );
    }

    try {
      new URL(websiteUrl);
    } catch {
      return NextResponse.json(
        { error: "Please enter a valid website URL (e.g. https://yoursite.com)." },
        { status: 400 }
      );
    }

    const db = await getDb();
    const doc = {
      name,
      email,
      websiteUrl,
      biggestIssue,
      notes,
      status: "new",
      createdAt: new Date(),
    };

    const result = await db.collection("free_audits").insertOne(doc);

    return NextResponse.json(
      { success: true, id: result.insertedId.toString() },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/public/free-audit error:", error);
    return NextResponse.json(
      { error: "Failed to save free audit request." },
      { status: 500 }
    );
  }
}
