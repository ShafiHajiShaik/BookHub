import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Slider from 'react-slick'
import { ThreeDots } from 'react-loader-spinner'
import Cookies from 'js-cookie'
import axios from 'axios'
import HeaderComponent from './HeaderComponent'
import FooterComponent from './FooterComponent'
import SomethingWentWrongComponent from './SomethingWentWrongComponent'
import TopRatedBookItem from './TopRatedBookItem'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import './HomeRoute.css'

const HomeRoute = () => {
  const [books, setBooks] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  const navigate = useNavigate()

  const fetchTopRatedBooks = async () => {
    setIsLoading(true)
    setHasError(false)

    try {
      const jwtToken = Cookies.get('jwt_token')
      const response = await axios.get(
        '/book-hub/top-rated-books',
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
    fetchTopRatedBooks()
  }, [])

  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  }

  return (
    <div className="home-route">
      <HeaderComponent />
      <main className="home-main">
        <section className="banner-section">
          <h1 className="banner-title">Find Your Next Favorite Book</h1>
          <p className="banner-subtitle">
            Discover new books and explore different genres
          </p>
          <button
            className="find-books-button"
            onClick={() => navigate('/shelf')}
          >
            Find Books
          </button>
        </section>

        <section className="top-rated-section">
          <div className="section-container">
            <h2 className="section-title">Top Rated Books</h2>

            {isLoading && (
              <div className="loader-container" data-testid="loader">
                <ThreeDots color="#ffffff" height={50} width={50} />
              </div>
            )}

            {hasError && (
              <SomethingWentWrongComponent onRetry={fetchTopRatedBooks} />
            )}

            {!isLoading && !hasError && books.length > 0 && (
              <Slider {...sliderSettings} className="top-rated-slider">
                {books.map((book) => (
                  <TopRatedBookItem
                    key={book.id}
                    book={book}
                    onBookClick={() => navigate(`/books/${book.id}`)}
                  />
                ))}
              </Slider>
            )}
          </div>
        </section>
      </main>
      <FooterComponent />
    </div>
  )
}

export default HomeRoute
