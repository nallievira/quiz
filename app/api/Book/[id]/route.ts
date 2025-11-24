import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type Params = { params: Promise<{ id: string }> };

export async function GET(_req: Request, { params }: Params) {
  const { id: paramId } = await params;
  const id = Number(paramId);
  const book = await prisma.book.findUnique({ where: { id } });

  if (!book) {
    return NextResponse.json({ message: "Book not found" }, { status: 404 });
  }

  return NextResponse.json(book);
}

export async function PUT(request: Request, { params }: Params) {
  const { id: paramId } = await params;
  const id = Number(paramId);
  const body = await request.json();
  const { title, year, genre, notes } = body;

  const book = await prisma.book.update({
    where: { id },
    data: {
      title,
      year: Number(year),
      genre,
      notes: notes || null,
    },
  });

  return NextResponse.json(book);
}

export async function DELETE(_req: Request, { params }: Params) {
  const { id: paramId } = await params;
  const id = Number(paramId);
  await prisma.book.delete({ where: { id } });
  return NextResponse.json({ message: "Deleted" });
}