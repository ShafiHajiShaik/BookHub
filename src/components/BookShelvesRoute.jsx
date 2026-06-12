import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { BsSearch } from 'react-icons/bs'
import { ThreeDots } from 'react-loader-spinner'
import Cookies from 'js-cookie'
import axios from 'axios'
import HeaderComponent from './HeaderComponent'
import FooterComponent from './FooterComponent'
import SomethingWentWrongComponent from './SomethingWentWrongComponent'
import NoBooksComponent from './NoBooksComponent'
import SearchResultsComponent from './SearchResultsComponent'
import './BookShelvesRoute.css'

const bookshelvesList = [
  { id: 'ALL', value: 'ALL', label: 'All' },
  { id: 'READ', value: 'READ', label: 'Read' },
  { id: 'CURRENTLY_READING', value: 'CURRENTLY_READING', label: 'Currently Reading' },
  { id: 'WANT_TO_READ', value: 'WANT_TO_READ', label: 'Want to Read' },
]

const BookShelvesRoute = () => {
  const [books, setBooks] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  const [activeShelf, setActiveShelf] = useState('ALL')
  const [searchInput, setSearchInput] = useState('')
  const [shelfHeading, setShelfHeading] = useState('All Books')
  const navigate = useNavigate()
  const location = useLocation()

  const fetchBooks = async (shelf = 'ALL', search = '') => {
    setIsLoading(true)
    setHasError(false)

    try {
      const jwtToken = Cookies.get('jwt_token')
      const queryParams = `shelf=${shelf}&search=${search}`
      const response = await axios.get(
        `/book-hub/books?${queryParams}`,
        {
          headers: {
            Authorization: `Bearer ${jwtToken}`,
          },
        }
      )
      if (response.status === 200) {
        setBooks(response.data.books)
      }
    } catch (error) {
      setHasError(true)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchBooks('ALL', '')
  }, [])

  const handleShelfClick = (shelf) => {
    setActiveShelf(shelf.value)
    const label = shelf.label === 'All' ? 'All Books' : `${shelf.label} Books`
    setShelfHeading(label)
    setSearchInput('')
    fetchBooks(shelf.value, '')
  }

  const handleSearch = () => {
    if (searchInput.trim() !== '') {
      fetchBooks(activeShelf, searchInput)
    }
  }

  const handleSearchInputChange = (e) => {
    setSearchInput(e.target.value)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  return (
    <div className="bookshelves-route">
      <HeaderComponent />
      <main className="bookshelves-main">
        <div className="bookshelves-container">
          <aside className="bookshelves-sidebar">
            <h2 className="bookshelves-sidebar-title">Bookshelves</h2>
            <div className="bookshelves-list">
              {bookshelvesList.map((shelf) => (
                <button
                  key={shelf.id}
                  className={`bookshelf-button ${
                    activeShelf === shelf.value ? 'active' : ''
                  }`}
                  onClick={() => handleShelfClick(shelf)}
                >
                  {shelf.label}
                </button>
              ))}
            </div>
          </aside>

          <section className="bookshelves-content">
            <h1 className="books-heading">{shelfHeading}</h1>

            <div className="search-container">
              <input
                type="search"
                placeholder="Search books..."
                className="search-input"
                value={searchInput}
                onChange={handleSearchInputChange}
                onKeyPress={handleKeyPress}
              />
              <button
                className="search-button"
                onClick={handleSearch}
                data-testid="searchButton"
                aria-label="Search books"
              >
                <BsSearch size={16} />
              </button>
            </div>

            {isLoading && (
              <div className="loader-container" data-testid="loader">
                <ThreeDots color="#ffffff" height={50} width={50} />
              </div>
            )}

            {hasError && (
              <SomethingWentWrongComponent onRetry={() => fetchBooks(activeShelf, searchInput)} />
            )}

            {!isLoading && !hasError && books.length === 0 && (
              <NoBooksComponent />
            )}

            {!isLoading && !hasError && books.length > 0 && (
              <SearchResultsComponent
                books={books}
                onBookClick={(bookId) => navigate(`/books/${bookId}`)}
              />
            )}
          </section>
        </div>
      </main>
      <FooterComponent />
    </div>
  )
}

export default BookShelvesRoute
