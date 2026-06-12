# Book Hub

A React-based application for discovering and managing books. This project demonstrates modern React practices including hooks, routing, authentication, and API integration.

## Features

- **Authentication**: Login with username and password
- **Protected Routes**: Secure pages that require authentication
- **Home Page**: Display top-rated books in a carousel
- **Bookshelves**: Filter books by different shelves (All, Read, Currently Reading, Want to Read)
- **Search**: Search for books across different shelves
- **Book Details**: View detailed information about a book
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop

## Project Structure

```
src/
├── components/
│   ├── LoginPage.jsx
│   ├── HomeRoute.jsx
│   ├── BookShelvesRoute.jsx
│   ├── BookItemDetails.jsx
│   ├── PageNotFoundComponent.jsx
│   ├── HeaderComponent.jsx
│   ├── FooterComponent.jsx
│   ├── ProtectedRoute.jsx
│   ├── TopRatedBookItem.jsx
│   ├── SearchResultsComponent.jsx
│   ├── NoBooksComponent.jsx
│   ├── SomethingWentWrongComponent.jsx
│   └── [CSS files for each component]
├── App.jsx
├── main.jsx
└── index.css
```

## Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

## Usage

### Login Credentials

Use any of these credentials to login:

- username: `rahul`, password: `rahul@2021`
- username: `aakash`, password: `sky@007`
- username: `agastya`, password: `myth#789`
- username: `advika`, password: `world@5`
- username: `binita`, password: `modest*6`
- username: `chetan`, password: `vigor$life`
- username: `deepak`, password: `lightstar@1`
- username: `harshad`, password: `joy@85`
- username: `kapil`, password: `moon$008`
- username: `shravya`, password: `musical#stone`
- username: `saira`, password: `princess@9`

### Workflow

1. **Login**: Enter credentials to authenticate
2. **Home**: View top-rated books and navigate to other sections
3. **Bookshelves**: Filter books by shelf type and search for specific books
4. **Book Details**: Click on any book to view detailed information
5. **Logout**: Click the logout button in the header to return to login

## Technologies Used

- **React** 18.2.0 - UI library
- **React Router** 6.14.2 - Client-side routing
- **React Slick** 0.29.0 - Carousel component
- **React Icons** 4.10.1 - Icon library
- **React Loader Spinner** 5.4.0 - Loading indicators
- **Axios** 1.5.0 - HTTP client
- **js-cookie** 3.0.5 - Cookie management
- **Vite** 4.4.9 - Build tool

## API Endpoints

- **Login**: `POST https://apis.ccbp.in/login`
- **Top Rated Books**: `GET https://apis.ccbp.in/book-hub/top-rated-books`
- **Books**: `GET https://apis.ccbp.in/book-hub/books?shelf={shelf}&search={searchText}`
- **Book Details**: `GET https://apis.ccbp.in/book-hub/books/{bookId}`

## Key Features Implementation

### Authentication
- JWT token-based authentication
- Cookies for persistent storage
- Protected routes for authenticated users

### State Management
- React Hooks (useState, useEffect, useParams, useNavigate, useLocation)
- Custom API calls with error handling

### Responsive Design
- CSS media queries for mobile, tablet, and desktop views
- Flexible grid layouts
- Adaptive navigation

### Components
- Reusable components for consistency
- Proper prop passing and callback handling
- Error boundaries and loading states

## Styling

The project uses plain CSS with media queries for responsiveness:

```css
/* Mobile view */
@media (max-width: 480px) { ... }

/* Tablet view */
@media (max-width: 768px) { ... }

/* Desktop view */
@media (max-width: 1024px) { ... }
```

## Testing

Run the test cases to verify functionality:

```bash
npm test
```

## Build & Deploy

To build the production-ready application:

```bash
npm run build
```

The build output will be in the `dist` directory.

## Notes

- JWT tokens are stored in cookies with the key `jwt_token`
- The application automatically redirects unauthenticated users to the login page
- All API calls include the JWT token in the Authorization header
- The app handles errors gracefully with failure views
- Images are hosted on Cloudinary for optimal performance

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is for educational purposes as part of the React Course.
