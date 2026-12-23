# PetroStation Frontend

## Overview

PetroStation is a web application that helps users explore petrol stations across Bahrain.

Users can browse petrol stations, view station details, check available fuel types and services, read reviews, and calculate fuel costs. Registered users can submit ratings and reviews, while administrators can manage petrol stations and their information.

## Live Application

* Frontend: [https://petrostation-frontend.netlify.app/]
* Backend API: [https://petrostation-backend.onrender.com]
* Backend Repository: [https://github.com/jefry03/PetroStation-backend]

## Screenshots

### Home Page

<img src="../public/css/images/homepage.png" className="service-icon"></img>

### Stations Page
  <img src="../public/css/images/allStation.png" className="service-icon"></img>

### Station Details Page
  <img src="../public/css/images/StationDetails.png" className="service-icon"></img>


### Login and Sign Up Pages

 <img src="./public/css/images/SignIn.png" className="service-icon"></img>
 
 <img src="./public/css/images/SignUp.png" className="service-icon"></img>

### Dashboard
 <img src="./public/css/images/admin-dashboard.png" className="service-icon"></img>
 <img src="./public/css/images/User-dashboard.png" className="service-icon"></img>

### Fuel Calculator
 <img src="./public/css/images/calc.png" className="service-icon"></img>
## Technologies Used

* React
* Vite
* React Router
* Axios
* JavaScript
* CSS

## Features

* User registration and login
* Authentication using JWT
* Protected routes
* Role-based access for Admin and User
* Browse all petrol stations
* Search petrol stations by name
* Filter stations by governorate
* Filter stations by available services
* View detailed station information
* View available fuel types
* View available services
* Station images
* User reviews and ratings
* Create, edit and delete reviews
* Display average station ratings
* Admin dashboard
* Admin station management
* Create and update petrol stations
* Fuel cost calculator
* Responsive user interface

## Project Structure

```text
src/
├── assets/
├── components/
├── context/
├── pages/
├── services/
├── App.jsx
└── main.jsx
```

## Folder Responsibilities

| Folder | Purpose |
| :--- | :--- |
| `assets` | Images and other static assets |
| `components` | Reusable UI components |
| `context` | Authentication context |
| `pages` | Application pages |
| `services` | API requests and backend communication |
| `App.jsx` | Application routes |
| `main.jsx` | React application entry point |

## Getting Started

### Prerequisites

Install the following before running the project:

* Node.js
* npm

The PetroStation backend API must be running before starting the frontend.

Backend Repository: [Backend GitHub Repository]

### Installation

1. Clone the repository

```bash
git clone FRONTEND_REPOSITORY_URL
cd PetroStation
```

2. Install dependencies

```bash
npm install
```

3. Create the environment file

Create a `.env` file in the root directory:

```env
VITE_BACK_END_SERVER_URL=http://localhost:3000
```

4. Start the development server

```bash
npm run dev
```

Go to:

```text
http://localhost:5173
```

## Application Routes

| Route | Page | Access |
| :--- | :--- | :--- |
| `/` | Home Page | Public |
| `/register` | Registration Page | Public |
| `/login` | Login Page | Public |
| `/stations` | All Stations | Public |
| `/stations/:stationId` | Station Details | Public |
| `/stations/new` | Create Station | Admin |
| `/stations/:stationId/update` | Update Station | Admin |
| `/fuel-calculator` | Fuel Calculator | Public |
| `/dashboard` | Dashboard | Admin |
| `/reviews/:ReviewId/edit` | Edit Review | Review Owner |
| `*` | Not Found Page | Public |

## User Stories

* As a user, I want to register and log in so that I can access my account.
* As a user, I want to browse petrol stations across Bahrain.
* As a user, I want to search and filter stations to find the station I need.
* As a user, I want to view station details, available services and fuel types.
* As a user, I want to submit reviews and ratings for petrol stations.
* As a user, I want to edit or delete my own reviews.
* As a user, I want to calculate the cost of fuel based on fuel type and quantity.
* As an admin, I want to create, update and delete petrol stations.
* As an admin, I want to manage station services and fuel types.

## Future Enhancements

* Vehicle-to-fuel recommendation system.
* Interactive map showing nearby petrol stations.
* More advanced station filtering.
* Improved user experience and responsive design.

## Team Members

jaafar ali ahmed ({jefry03}(https://github.com/jefry03))


## Credits

Developed as part of the General Assembly Bahrain Software Engineering Immersive program.
