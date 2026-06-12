import './NoBooksComponent.css'

const NoBooksComponent = () => {
  return (
    <div className="no-books-container">
      <img
        src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect fill='%239ca3af' width='200' height='200' rx='10'/%3E%3Ctext x='100' y='80' font-size='40' font-weight='bold' fill='white' text-anchor='middle'%3ENo%3C/text%3E%3Ctext x='100' y='130' font-size='40' font-weight='bold' fill='white' text-anchor='middle'%3EBooks%3C/text%3E%3C/svg%3E"
        alt="no books"
        className="no-books-image"
      />
      <h2 className="no-books-title">No Books Available</h2>
      <p className="no-books-text">
        Sorry, there are no books matching your search criteria.
      </p>
    </div>
  )
}

export default NoBooksComponent
