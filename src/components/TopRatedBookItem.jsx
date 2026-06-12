import { BsFillStarFill } from 'react-icons/bs'
import './TopRatedBookItem.css'

const TopRatedBookItem = ({ book, onBookClick }) => {
  return (
    <div className="top-rated-book-item" data-testid="topRatedBookItem">
      <button
        className="book-image-button"
        onClick={onBookClick}
        aria-label={`View details for ${book.title}`}
      >
        <img
          src={book.cover_pic}
          alt={book.title}
          className="book-image"
        />
      </button>
      <div className="book-info">
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">{book.author_name}</p>
      </div>
    </div>
  )
}

export default TopRatedBookItem
