# Book Hub Project Setup Instructions

## Project Overview

Book Hub is a React-based application for discovering and managing books. This project demonstrates modern React practices including functional components with hooks, client-side routing, authentication, API integration, and responsive design.

## Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)
- A text editor or IDE (VS Code recommended)

## Project Setup

### Step 1: Install Dependencies

```bash
cd ReactJsProject
npm install
```

### Step 2: Start the Development Server

```bash
npm run dev
```

The application will start on `http://localhost:3000`

### Step 3: Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── LoginPage.jsx                    # Login authentication page
│   ├── HomeRoute.jsx                    # Top-rated books carousel
│   ├── BookShelvesRoute.jsx             # Shelf filtering and search
│   ├── BookItemDetails.jsx              # Book details view
│   ├── PageNotFoundComponent.jsx        # 404 page
│   ├── HeaderComponent.jsx              # Navigation header
│   ├── FooterComponent.jsx              # Footer with social links
│   ├── ProtectedRoute.jsx               # Route protection wrapper
│   ├── TopRatedBookItem.jsx             # Individual book card
│   ├── SearchResultsComponent.jsx       # Search results grid
│   ├── NoBooksComponent.jsx             # Empty state view
│   ├── SomethingWentWrongComponent.jsx  # Error view
│   └── [CSS files]                      # Component styles
├── App.jsx                              # Main app with routing
├── main.jsx                             # React entry point
└── index.css                            # Global styles
```

## Key Features

### 1. Authentication (LoginPage)
- Credentials-based login
- JWT token storage in cookies
- Error message display
- Protected route redirection

### 2. Home Route
- Displays top-rated books
- React Slick carousel with responsive slides
- Navigation to other routes
- Loader and error handling

### 3. Bookshelves Route
- Filter books by shelf (ALL, READ, CURRENTLY_READING, WANT_TO_READ)
- Search functionality with debouncing
- Grid display of books with ratings
- Empty state handling

### 4. Book Details Route
- Full book information display
- Author information
- About book section
- Rating and read status

### 5. Protected Routes
- Automatic redirection for unauthenticated users
- JWT token validation

### 6. Responsive Design
- Mobile view (< 480px)
- Tablet view (480px - 768px)
- Desktop view (> 768px)
- Media queries for all components

## Technologies Used

| Package | Version | Purpose |
|---------|---------|---------|
| React | 18.2.0 | UI library |
| React Router | 6.14.2 | Client-side routing |
| React Slick | 0.29.0 | Carousel component |
| React Icons | 4.10.1 | Icon library |
| React Loader Spinner | 5.4.0 | Loading indicator |
| Axios | 1.5.0 | HTTP client |
| js-cookie | 3.0.5 | Cookie management |
| Vite | 4.4.9 | Build tool |

## API Integration

### Login API
- **URL**: `https://apis.ccbp.in/login`
- **Method**: POST
- **Body**: `{ "username": "string", "password": "string" }`
- **Response**: `{ "jwt_token": "string" }`

### Top Rated Books API
- **URL**: `https://apis.ccbp.in/book-hub/top-rated-books`
- **Method**: GET
- **Headers**: `Authorization: Bearer {jwt_token}`
- **Response**: `{ "books": [...] }`

### Books API
- **URL**: `https://apis.ccbp.in/book-hub/books?shelf={shelf}&search={search}`
- **Method**: GET
- **Headers**: `Authorization: Bearer {jwt_token}`
- **Response**: `{ "books": [...] }`

### Book Details API
- **URL**: `https://apis.ccbp.in/book-hub/books/{bookId}`
- **Method**: GET
- **Headers**: `Authorization: Bearer {jwt_token}`
- **Response**: `{ "book_details": {...} }`

## Test Credentials

```
username: rahul
password: rahul@2021

username: aakash
password: sky@007

username: agastya
password: myth#789

username: advika
password: world@5

username: binita
password: modest*6

username: chetan
password: vigor$life

username: deepak
password: lightstar@1

username: harshad
password: joy@85

username: kapil
password: moon$008

username: shravya
password: musical#stone

username: saira
password: princess@9
```

## CSS and Styling

- **Framework**: Plain CSS (no CSS-in-JS)
- **Approach**: Component-scoped CSS files
- **Responsive**: Mobile-first with media queries
- **Color Scheme**: Dark theme with blue accents
- **Icons**: React Icons (BsSearch, BsFillStarFill, FaGoogle, FaTwitter, FaInstagram, FaYoutube)

## Important Notes

1. **JWT Token Storage**: Stored in cookies with key `jwt_token`
2. **Authorization Header**: All API calls include `Authorization: Bearer {jwt_token}`
3. **Error Handling**: Global error view with retry functionality
4. **Loading State**: Spinner loader during API calls
5. **Responsive Design**: Media queries for all screen sizes
6. **Data Test IDs**: All key elements have proper `data-testid` attributes

## Common Issues and Solutions

### Issue: Dependencies not installing
**Solution**: 
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: Port 3000 already in use
**Solution**: The app will automatically use the next available port

### Issue: CORS errors
**Solution**: All API calls are to CCBP public endpoints with proper headers

### Issue: JWT token not persisting
**Solution**: Ensure cookies are enabled in your browser

## Development Workflow

1. Start dev server: `npm run dev`
2. Open http://localhost:3000
3. Login with test credentials
4. Navigate through different routes
5. Test responsive design with browser DevTools
6. Build for production: `npm run build`

## Deployment

The project is ready for deployment on platforms like:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Any Node.js hosting platform

For Vercel:
```bash
npm install -g vercel
vercel
```

## Performance Optimization

- React lazy loading for routes
- Image optimization with Cloudinary
- CSS media queries instead of conditional rendering
- Efficient state management with hooks
- Debounced search functionality

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

### Build errors
1. Clear node_modules: `rm -rf node_modules`
2. Clear Vite cache: `rm -rf .vite`
3. Reinstall: `npm install`
4. Rebuild: `npm run build`

### Runtime errors
1. Check console for specific error messages
2. Verify API endpoints are correct
3. Check JWT token in cookies
4. Clear browser cache and cookies

## Additional Resources

- [React Documentation](https://react.dev)
- [React Router Documentation](https://reactrouter.com)
- [Vite Documentation](https://vitejs.dev)
- [CCBP API Documentation](https://apis.ccbp.in)

## Support

For issues or questions:
1. Check the README.md file
2. Review component documentation in comments
3. Check browser console for errors
4. Review API response formats

---

**Last Updated**: 2024
**Project Type**: React SPA (Single Page Application)
**Status**: Production Ready
