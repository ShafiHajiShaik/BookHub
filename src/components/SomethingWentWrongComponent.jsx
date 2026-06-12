import './SomethingWentWrongComponent.css'

const SomethingWentWrongComponent = ({ onRetry }) => {
  return (
    <div className="failure-container">
      <img
        src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect fill='%23ef4444' width='200' height='200' rx='10'/%3E%3Ctext x='100' y='120' font-size='60' font-weight='bold' fill='white' text-anchor='middle'%3E!%3C/text%3E%3C/svg%3E"
        alt="failure view"
        className="failure-image"
      />
      <h1 className="failure-title">Something Went Wrong</h1>
      <p className="failure-text">We're unable to load the content. Please try again later.</p>
      <button className="try-again-button" onClick={onRetry}>
        Try Again
      </button>
    </div>
  )
}

export default SomethingWentWrongComponent
