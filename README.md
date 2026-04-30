# Bhumika Store Frontend (React)

This is the frontend application for Bhumika Store, built using React. It provides an interface to manage products and customer orders, interacting with backend APIs.

---

## Tech Stack

* React (Functional Components + Hooks)
* React Router DOM
* CSS (Modular styling)
* React Icons

---

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

---

### 2. Start Development Server

```bash
npm start
```

Application runs on:
http://localhost:3000

---

## Project Structure

```
frontend/
 ├── src/
 │   ├── components/
 │   │   ├── Header.js
 │   │   ├── Footer.js
 │   │   ├── Loader.js
 │   │
 │   ├── pages/
 │   │   ├── Home.js
 │   │   ├── Orders.js
 │   │   ├── ProductDetails.js
 │   │   ├── CustomerOrder.js
 │   │   ├── AddProduct.js
 │   │
 │   ├── services/
 │   │   ├── api.js
 │   │   ├── productService.js
 │   │   ├── orderService.js
 │   │
 │   ├── styles/
 │   │   ├── Home.css
 │   │   ├── Orders.css
 │   │   ├── ProductDetails.css
 │   │   ├── CustomerOrder.css
 │   │   ├── AddProduct.css
 │   │   ├── Header.css
 │   │   ├── Footer.css
 │   │   ├── Loader.css
 │   │
 │   ├── App.js
 │   ├── index.js
 │   ├── App.css
 │   ├── index.css
 │
 ├── package.json
 ├── README.md
```

---

## Application Flow

1. Setup React project and folder structure
2. Configure routing using React Router
3. Design Home page with products and current orders
4. Create reusable components (Header, Footer, Loader)
5. Build product listing UI
6. Implement navigation between pages
7. Integrate backend APIs using service layer
8. Implement CRUD operations for products
9. Implement order creation functionality
10. Add loading states for API calls
11. Apply consistent styling across components

---

## Features

### Home Page

* Displays list of products
* Shows current orders
* Navigate to product details
* Delete product functionality

---

### Product Details Page

* View product information
* Edit product details
* Update product via API
* Navigate to order page

---

### Add Product Page

* Add new product with details
* Sends data to backend API

---

### Customer Order Page

* Place order for selected product
* Input validation for user details
* Dynamic total price calculation

---

### Orders Page

* View all customer orders
* Displays customer and product details
* Maps product IDs to product names

---

## API Integration

All API calls are handled through service files:

### api.js

* Base API configuration

### productService.js

* Fetch all products
* Fetch product by ID
* Update product
* Delete product

### orderService.js

* Fetch all orders
* Create new order

---

## Routing

* `/` → Home
* `/orders` → Orders Page
* `/product/:id` → Product Details
* `/customer-order` → Order Form
* `/add-product` → Add Product

---

## State Management

* Managed using React hooks (`useState`, `useEffect`)
* API data stored in component state
* Conditional rendering for UI updates

---

## Loading Handling

* Reusable Loader component implemented
* Loading state used during API calls
* Prevents empty or broken UI during data fetch

---

## Validation

* Name field is required
* Phone number must be 10 digits
* Quantity must be greater than zero

---

## Development Notes

* Modular and reusable components
* Separation of concerns using services
* Clean and maintainable folder structure
* Navigation handled using `useNavigate`

---

## Future Improvements

* Replace alerts with notification system
* Add search and filtering
* Improve responsiveness
* Add pagination
* Enhance UI/UX consistency

---

## Author

Bhumika Dube
