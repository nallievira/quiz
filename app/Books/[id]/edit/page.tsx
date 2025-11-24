import { prisma } from "@/lib/prisma";
import Link from "next/link";
import BookForm from "../../BookForm";

type Props = { params: Promise<{ id: string }> };

export default async function EditBookPage({ params }: Props) {
  const { id: paramId } = await params;
  const id = Number(paramId);
  const book = await prisma.book.findUnique({ where: { id } });

  if (!book) {
    return (
      <div>
        <p>Book not found.</p>
        <Link href="/Books" className="btn btn-link">
          ← Back to List
        </Link>
      </div>
    );
  }

  return (
    <div className="col-lg-8">
      <h2 className="mb-3">Edit Book</h2>
      <BookForm
        submitUrl={`/api/Book/${id}`}
        method="PUT"
        initialData={book}
      />
      <Link href={`/Books/${id}`} className="btn btn-link mt-3">
        ← Back to Detail
      </Link>
    </div>
  );
}
