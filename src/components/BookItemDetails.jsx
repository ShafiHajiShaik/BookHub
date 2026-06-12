import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { BsFillStarFill } from 'react-icons/bs'
import { ThreeDots } from 'react-loader-spinner'
import Cookies from 'js-cookie'
import axios from 'axios'
import HeaderComponent from './HeaderComponent'
import FooterComponent from './FooterComponent'
import SomethingWentWrongComponent from './SomethingWentWrongComponent'
import './BookItemDetails.css'

const BookItemDetails = () => {
  const { id } = useParams()
  const [bookDetails, setBookDetails] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  const fetchBookDetails = async () => {
    setIsLoading(true)
    setHasError(false)

    try {
      const jwtToken = Cookies.get('jwt_token')
      const response = await axios.get(
        `/book-hub/books/${id}`,
        {
          headers: {
            Authorization: `Bearer ${jwtToken}`,
          },
        }
      )
      if (response.status === 200) {
        setBookDetails(response.data.book_details)
      }
    } catch (error) {
      setHasError(true)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchBookDetails()
  }, [id])

  return (
    <div className="book-item-details">
      <HeaderComponent />
      <main className="book-details-main">
        <div className="book-details-container">
          {isLoading && (
            <div className="loader-container" data-testid="loader">
              <ThreeDots color="#ffffff" height={50} width={50} />
            </div>
          )}

          {hasError && (
            <SomethingWentWrongComponent onRetry={fetchBookDetails} />
          )}

          {!isLoading && !hasError && bookDetails && (
            <div className="book-details-content">
              <div className="book-details-cover">
                <img
                  src={bookDetails.cover_pic}
                  alt={bookDetails.title}
                  className="book-details-image"
                />
              </div>
              <div className="book-details-info">
                <h1 className="book-details-title">{bookDetails.title}</h1>
                <p className="book-details-author">
                  <span className="label">Author:</span> {bookDetails.author_name}
                </p>
                <div className="book-details-rating">
                  <BsFillStarFill className="star-icon" />
                  <span className="rating-value">{bookDetails.rating}</span>
                </div>
                <p className="book-details-status">
                  <span className="label">Read Status:</span> {bookDetails.read_status}
                </p>
                <div className="book-details-description">
                  <h2 className="description-title">About the Book</h2>
                  <p className="description-text">{bookDetails.about_book}</p>
                </div>
                <div className="book-details-author-info">
                  <h2 className="author-info-title">About the Author</h2>
                  <p className="author-info-text">{bookDetails.about_author}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <FooterComponent />
    </div>
  )
}

export default BookItemDetails
