import Link from "next/link";

type Book = {
  id: number;
  title: string;
  year: number;
  genre: string;
  notes: string | null;
};

async function getBooks(): Promise<Book[]> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/Book`, {
    cache: "no-store",
  });
  return res.json();
}

export default async function BooksPage() {
  const books = await getBooks();

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Book Reading List</h2>
        <Link href="/Books/new" className="btn btn-primary">
          + Add Book
        </Link>
      </div>

      {books.length === 0 ? (
        <p>Belum ada buku. Klik &quot;Add Book&quot; untuk menambahkan.</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th>Title</th>
                <th>Year</th>
                <th>Genre</th>
                <th style={{ width: "160px" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {books.map((book) => (
                <tr key={book.id}>
                  <td>
                    <Link href={`/Books/${book.id}`}>{book.title}</Link>
                  </td>
                  <td>{book.year}</td>
                  <td>{book.genre}</td>
                  <td>
                    <div className="d-flex gap-2">
                      <Link
                        href={`/Books/${book.id}/edit`}
                        className="btn btn-sm btn-outline-secondary"
                      >
                        Edit
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Link href="/" className="btn btn-link mt-3">
        ← Back to Home
      </Link>
    </div>
  );
}
