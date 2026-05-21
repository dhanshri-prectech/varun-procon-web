import { NextRequest, NextResponse } from "next/server";

// This is a sample API route for documents
// Replace with your actual implementation

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const type = searchParams.get("type");

    // Sample data - replace with actual database queries
    const documents = [
      {
        id: "1",
        name: "Inward Letter 001",
        type: "inward",
        createdAt: new Date(),
        size: 1024000,
      },
      {
        id: "2",
        name: "Outward Delivery 001",
        type: "outward",
        createdAt: new Date(),
        size: 2048000,
      },
    ];

    if (type) {
      const filtered = documents.filter((doc) => doc.type === type);
      return NextResponse.json(filtered);
    }

    return NextResponse.json(documents);
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate request
    if (!body.name || !body.type) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Create document - replace with actual database operation
    const newDocument = {
      id: Date.now().toString(),
      name: body.name,
      type: body.type,
      createdAt: new Date(),
      size: 0,
    };

    return NextResponse.json(newDocument, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
