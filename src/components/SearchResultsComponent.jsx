import { BsFillStarFill } from 'react-icons/bs'
import './SearchResultsComponent.css'

const SearchResultsComponent = ({ books, onBookClick }) => {
  return (
    <div className="search-results">
      <div className="books-grid">
        {books.map((book) => (
          <div key={book.id} className="book-card" data-testid="bookItem">
            <button
              className="book-card-image-button"
              onClick={() => onBookClick(book.id)}
              aria-label={`View details for ${book.title}`}
            >
              <img
                src={book.cover_pic}
                alt={book.title}
                className="book-card-image"
              />
            </button>
            <div className="book-card-content">
              <h3 className="book-card-title">{book.title}</h3>
              <p className="book-card-author">{book.author_name}</p>
              <div className="book-card-rating">
                <BsFillStarFill className="star-icon" />
                <span className="rating-value">{book.rating}</span>
              </div>
              <p className="book-card-status">{book.read_status}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SearchResultsComponent
