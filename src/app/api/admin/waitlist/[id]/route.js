import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/mongodb";
import { requireAdminSession } from "@/lib/admin-auth";

export async function PATCH(request, { params }) {
  const { error } = await requireAdminSession(request);
  if (error) return error;

  try {
    const { id } = await params;
    const body = await request.json();
    const status = body.status === "contacted" ? "contacted" : "new";

    const db = await getDb();
    const result = await db.collection("waitlist").findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: { status, updatedAt: new Date() } },
      { returnDocument: "after" }
    );

    if (!result) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json({ ...result, _id: result._id.toString() });
  } catch (err) {
    console.error("PATCH /api/admin/waitlist/[id] error:", err);
    return NextResponse.json({ error: "Failed to update" }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const { error } = await requireAdminSession(request);
  if (error) return error;

  try {
    const { id } = await params;
    const db = await getDb();
    const result = await db.collection("waitlist").deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("DELETE /api/admin/waitlist/[id] error:", err);
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}
