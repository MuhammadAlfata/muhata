import { NextResponse } from "next/server";
import { getMongoClient } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    if (!process.env.MONGODB_URI) {
      return NextResponse.json({ notes: [] }, { status: 200 });
    }
    const client = await getMongoClient();
    const db = client.db("muhata");
    const docs = await db
      .collection("guestbook")
      .find({})
      .sort({ createdAt: -1 })
      .limit(50)
      .toArray();

    const notes = docs.map((doc) => ({
      author: String(doc.author || "Anonymous"),
      message: String(doc.message || ""),
      time: doc.createdAt
        ? new Date(doc.createdAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
          })
        : "Recent",
    }));

    return NextResponse.json({ notes }, { status: 200 });
  } catch (error) {
    console.error("GET /api/guestbook error:", error);
    return NextResponse.json({ error: "Failed to load guestbook notes" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const author = typeof body.author === "string" ? body.author.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!author || !message) {
      return NextResponse.json({ error: "Name and message are required" }, { status: 400 });
    }

    if (author.length > 80 || message.length > 500) {
      return NextResponse.json({ error: "Input exceeds maximum length" }, { status: 400 });
    }

    const client = await getMongoClient();
    const db = client.db("muhata");
    const createdAt = new Date();

    await db.collection("guestbook").insertOne({
      author,
      message,
      createdAt,
    });

    return NextResponse.json(
      {
        note: {
          author,
          message,
          time: "Just now",
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/guestbook error:", error);
    return NextResponse.json({ error: "Failed to save note" }, { status: 500 });
  }
}
