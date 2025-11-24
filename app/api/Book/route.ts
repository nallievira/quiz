import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const Books = await prisma.book.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(Books);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { title, year, genre, notes } = body;

  if (!title || !year || !genre) {
    return NextResponse.json(
      { message: "Title, year, dan genre wajib diisi" },
      { status: 400 }
    );
  }

  const Book = await prisma.book.create({
    data: {
      title,
      year: Number(year),
      genre,
      notes: notes || null,
    },
  });

  return NextResponse.json(Book, { status: 201 });
}

