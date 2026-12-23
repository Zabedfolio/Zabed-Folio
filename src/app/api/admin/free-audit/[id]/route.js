import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/mongodb";
import { requireAdminSession } from "@/lib/admin-auth";

const ALLOWED_STATUSES = new Set(["new", "sent", "contacted"]);

export async function PATCH(request, { params }) {
  const { error } = await requireAdminSession(request);
  if (error) return error;

  try {
    const { id } = await params;
    const body = await request.json();
    const status = ALLOWED_STATUSES.has(body.status) ? body.status : "new";

    const db = await getDb();
    const result = await db.collection("free_audits").findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: { status, updatedAt: new Date() } },
      { returnDocument: "after" }
    );

    if (!result) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json({ ...result, _id: result._id.toString() });
  } catch (err) {
    console.error("PATCH /api/admin/free-audit/[id] error:", err);
    return NextResponse.json({ error: "Failed to update" }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const { error } = await requireAdminSession(request);
  if (error) return error;

  try {
    const { id } = await params;
    const db = await getDb();
    const result = await db
      .collection("free_audits")
      .deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("DELETE /api/admin/free-audit/[id] error:", err);
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}
