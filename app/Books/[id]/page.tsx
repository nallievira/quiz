import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";
import DeleteButton from "./DeleteButton";

type Props = { params: Promise<{ id: string }> };

export default async function BookDetailPage({ params }: Props) {
  const { id: paramId } = await params;
  const id = Number(paramId);
  const book = await prisma.book.findUnique({ where: { id } });

  if (!book) {
    notFound();
  }

  return (
    <div className="col-lg-8">
      <div className="card shadow-sm mb-3">
        <div className="card-body">
          <h2 className="card-title">{book.title}</h2>
          <p className="mb-1">
            <strong>Year:</strong> {book.year}
          </p>
          <p className="mb-1">
            <strong>Genre:</strong> {book.genre}
          </p>
          {book.notes && (
            <p className="mt-3">
              <strong>Notes:</strong> {book.notes}
            </p>
          )}
        </div>
      </div>

      <div className="d-flex gap-2 mb-3">
        <Link href={`/Books/${id}/edit`} className="btn btn-outline-secondary">
          Edit
        </Link>
        <DeleteButton id={id} />
      </div>

      <Link href="/Books" className="btn btn-link">
        ← Back to List
      </Link>
    </div>
  );
}
