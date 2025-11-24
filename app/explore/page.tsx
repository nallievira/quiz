import Link from "next/link";

type OpenLibraryDoc = {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  publisher?: string[];
};

type OpenLibraryResponse = {
  docs: OpenLibraryDoc[];
};

async function getBooks(): Promise<OpenLibraryDoc[]> {
  const res = await fetch(
    "https://openlibrary.org/search.json?q=harry+potter&limit=12",
    {
      cache: "no-store",
    }
  );
  const data: OpenLibraryResponse = await res.json();
  return data.docs;
}

export default async function ExplorePage() {
  const books = await getBooks();

  return (
    <div>
      <h2 className="mb-3">Explore Books (External API)</h2>
      <p className="mb-4">
        Data di bawah ini diambil dari API publik{" "}
        <a
          href="https://openlibrary.org"
          target="_blank"
          rel="noreferrer"
          className="text-decoration-none"
        >
          Open Library
        </a>
        .
      </p>
      <div className="row g-3">
        {books.map((book) => (
          <div className="col-md-4" key={book.key}>
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">{book.title}</h5>
                <p className="card-text mb-1">
                  <strong>Author:</strong>{" "}
                  {book.author_name?.join(", ") || "Unknown"}
                </p>
                <p className="card-text mb-1">
                  <strong>First Published:</strong>{" "}
                  {book.first_publish_year || "-"}
                </p>
                {book.publisher && book.publisher.length > 0 && (
                  <p className="card-text mb-0">
                    <strong>Publisher:</strong> {book.publisher[0]}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <Link href="/" className="btn btn-link mt-4">
        ← Back to Home
      </Link>
    </div>
  );
}
