function Stats({ books }) {
  const authors = [...new Set(books.map((book) => book.author))];
  const categories = [...new Set(books.map((book) => book.category))];

  return (
    <div className="row text-center mb-5">

      <div className="col-md-4 mb-3">
        <div className="card shadow border-0 rounded-4 p-4 h-100">
          <h1>📚</h1>
          <h2 className="fw-bold">{books.length}</h2>
          <h5 className="text-muted">Total Books</h5>
        </div>
      </div>

      <div className="col-md-4 mb-3">
        <div className="card shadow border-0 rounded-4 p-4 h-100">
          <h1>👨</h1>
          <h2 className="fw-bold">{authors.length}</h2>
          <h5 className="text-muted">Authors</h5>
        </div>
      </div>

      <div className="col-md-4 mb-3">
        <div className="card shadow border-0 rounded-4 p-4 h-100">
          <h1>📂</h1>
          <h2 className="fw-bold">{categories.length}</h2>
          <h5 className="text-muted">Categories</h5>
        </div>
      </div>

    </div>
  );
}

export default Stats;