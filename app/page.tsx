import Link from "next/link";

export default function Home() {
  return (
    <div className="row justify-content-center">
      <div className="col-md-8">
        <div className="card shadow-sm">
          <div className="card-body">
            <h1 className="card-title mb-3">Quiz Frontend – Book ReadList</h1>
            <p className="mb-1">
              <strong>Nama:</strong> Ellen Elvira
            </p>
            <p className="mb-3">
              <strong>NIM:</strong> 535240023
            </p>
            <p className="mb-4">
              Topik project ini adalah <strong>Book ReadList</strong>, yaitu web
              aplikasi sederhana untuk menyimpan daftar Book Reading List yang ingin ditonton,
              lengkap dengan tahun rilis, genre, dan catatan singkat.
            </p>
            <div className="d-flex gap-2">
              <Link href="/Books" className="btn btn-primary">
                Kelola Book ReadList
              </Link>
              <Link href="/explore" className="btn btn-outline-secondary">
                Explore Books (API Eksternal)
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}