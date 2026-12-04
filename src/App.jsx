import { useEffect, useState } from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import './App.css'

function Books() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('https://seussology.info/api/books')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Could not load books')
        }

        return response.json()
      })
      .then((data) => {
        setBooks(data)
        setLoading(false)
      })
      .catch(() => {
        setError('Could not load the books. Please try refreshing.')
        setLoading(false)
      })
  }, [])

  return (
    <section>
      <h1>Books</h1>
      {loading && <p>Loading books...</p>}
      {error && <p>{error}</p>}

      <div className="book-grid">
        {books.map((book) => (
          <Link key={book.id} to={`/books/${book.id}`} className="book-card">
            <img src={book.image} alt={book.title} />
            <h2>{book.title}</h2>
          </Link>
        ))}
      </div>
    </section>
  )
}

function App() {
  return (
    <BrowserRouter>
      <header>
        <p>Seuss Treasury</p>
        <nav>
          <Link to="/">Books</Link>
          <Link to="/quotes">Quotes</Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Books />} />
          <Route path="/books/:id" element={<h1>Book Details</h1>} />
          <Route path="/quotes" element={<h1>Quotes</h1>} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App