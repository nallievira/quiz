import Link from "next/link";
import BookForm from "../BookForm";

export default function NewBookPage() {
  return (
    <div className="col-lg-8">
      <h2 className="mb-3">Add New Book</h2>
      <BookForm submitUrl="/api/Book" method="POST" />
      <Link href="/Books" className="btn btn-link mt-3">
        ← Back to List
      </Link>
    </div>
  );
}
