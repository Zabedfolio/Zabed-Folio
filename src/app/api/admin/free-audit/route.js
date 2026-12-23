import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import { requireAdminSession } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function GET(request) {
  const { error } = await requireAdminSession(request);
  if (error) return error;

  try {
    const db = await getDb();
    const items = await db
      .collection("free_audits")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    return NextResponse.json(
      items.map((item) => ({
        ...item,
        _id: item._id.toString(),
      }))
    );
  } catch (err) {
    console.error("GET /api/admin/free-audit error:", err);
    return NextResponse.json(
      { error: "Failed to fetch free audit requests" },
      { status: 500 }
    );
  }
}
