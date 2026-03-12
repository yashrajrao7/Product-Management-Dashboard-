# Product Management Dashboard

A modern, responsive React application for managing products. This dashboard allows users to view, search, filter, paginate, add, edit, and delete products using data from the [Fake Store API](https://fakestoreapi.com/).

## Project Overview

The Product Management Dashboard was built to demonstrate a solid understanding of React architecture, state management, API integration, and modern UI design. It features a clean, responsive layout built with pure CSS, supporting skeleton loading states, debounced search, category filtering, and optimistic UI updates for a seamless user experience.

## Features Implemented

- **Product Listing:** View a responsive grid of product cards with details (image, title, price, category, rating, and stock status).
- **Search & Filter:** 
  - Debounced search by product name.
  - Category filtering using dynamic categories fetched from the API.
- **Pagination:** Navigate through large lists of products efficiently.
- **CRUD Operations (Optimistic UI):**
  - **Add Product:** A modal form with controlled inputs and validation.
  - **Edit Product:** Prefilled form to update existing product details.
  - **Delete Product:** Remove products directly from the UI.
  - *Note: Since the Fake Store API does not persist new/updated data to their backend, changes are handled optimistically in the local application state.*
- **UI/UX Enhancements:**
  - Skeleton loading states during initial data fetch.
  - Global error handling for API failures.
  - Responsive design that adapts from mobile to desktop screens.

## Technology Stack

- **React 19** with Functional Components and Hooks (`useState`, `useEffect`, `useCallback`, `useMemo`).
- **Vite** for fast, modern frontend tooling.
- **CSS** for clean styling without external UI frameworks.
- **Axios** for API requests and response handling.
- **React Icons** for scalable vector icons.


## Setup Instructions

1. **Clone the repository:**
   ```bash
   # Clone through git
   git clone <repository-url>
   cd product-dashboard
   ```

2. **Install dependencies:**
   Make sure you have Node.js installed, then run:
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser to view the application.

4. **Build for production:**
   ```bash
   npm run build
   ```

## Folder Structure

```
src/
├── components/      # Reusable UI components (ProductCard, SearchBar, Filter, Pagination, ProductForm)
├── hooks/           # Custom React hooks (useProducts for central state logic)
├── pages/           # Page-level components (Dashboard)
├── services/        # API configuration and calls (api.js)
├── index.css        # Global CSS styles
├── App.jsx          # Root application component
└── main.jsx         # React application entry point
```
