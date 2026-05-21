import { NextRequest, NextResponse } from "next/server";

type DocumentRouteContext = {
  params: Promise<{
    id: string;
  }>;
};

// This is a sample API route for a specific document
// Replace with your actual implementation

export async function GET(request: NextRequest, context: DocumentRouteContext) {
  try {
    const { id } = await context.params;

    // Fetch document by ID - replace with actual database query
    const document = {
      id,
      name: `Document ${id}`,
      type: "inward",
      createdAt: new Date(),
      size: 1024000,
    };

    return NextResponse.json(document);
  } catch (error) {
    return NextResponse.json({ error: "Document not found" }, { status: 404 });
  }
}

export async function PUT(request: NextRequest, context: DocumentRouteContext) {
  try {
    const { id } = await context.params;
    const body = await request.json();

    // Update document - replace with actual database operation
    const updatedDocument = {
      id,
      ...body,
      updatedAt: new Date(),
    };

    return NextResponse.json(updatedDocument);
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, context: DocumentRouteContext) {
  try {
    const { id } = await context.params;

    // Delete document - replace with actual database operation
    return NextResponse.json({ message: "Document deleted", id });
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
