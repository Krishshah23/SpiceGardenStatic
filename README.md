# Spice Garden Website

Spice Garden is a restaurant website for an Indian dining experience. This repository contains the front-end version of the project with a polished restaurant theme, customer authentication demo, profile dashboard, admin dashboard, menu pages, reservation form, contact page, and custom error pages.

## Project Overview

- Restaurant-style landing page with navigation, hero section, and calls to action
- Menu gallery with food cards and pricing
- Reservation form for booking a table
- Contact page with location and message form
- Login and registration pages
- Customer profile dashboard
- Admin dashboard with sample reservation cards
- Custom `404` and `500` pages
- Shared stylesheet and browser-side auth script

## Tech Stack

- HTML5
- CSS3
- JavaScript
- Font Awesome for icons
- Google Fonts

## Main Files

- `index.html` - homepage
- `Menu.html` - menu listing
- `Reservation.html` - table reservation form
- `Contact.html` - contact page
- `Login.html` - sign in page
- `Register.html` - sign up page
- `CustomerProfile.html` - customer dashboard
- `AdminDashboard.html` - admin dashboard
- `About.html` - about page
- `Gallery.html` - gallery page
- `404.html` - custom not found page
- `500.html` - custom server error page
- `Site.css` - shared stylesheet
- `auth.js` - browser-side login/register/session logic
- `CreateDatabase.sql` - SQL Server seed and schema script
- `Web.config` - ASP.NET configuration for the original server-backed version

## Features

### Public Pages

- Responsive navigation bar
- Restaurant branding and theme
- Menu showcase
- Reservation and contact forms
- Responsive layout for desktop and mobile

### Authentication Demo

The current repository is a static version, so authentication is handled in the browser using `localStorage`:

- Users can register with a username, email, and password
- Login checks the stored users and creates a session
- Signed-in users are redirected to either the customer profile or admin dashboard
- The navbar swaps `Sign In` / `Sign Up` for account links and logout

### Customer Profile

- Displays the current user details
- Shows account summary cards
- Provides quick actions for a new reservation and logout
- Includes a reservation history section placeholder

### Admin Dashboard

- Displays sample reservation cards
- Shows summary counters for pending, approved, cancelled, and total reservations
- Includes action buttons for approve/decline

## Admin Credentials

The seeded admin account is:

- Username: `admin`
- Password: `Admin@123`

## Database

The SQL schema in `CreateDatabase.sql` creates:

- `MenuItems`
- `Users`
- `Reservations`

It also seeds:

- 20 menu items
- 1 admin account
- 2 sample customers
- sample reservations

## Screenshot Section

Add your project screenshots here in a folder such as:

- `screenshots/home.png`
- `screenshots/login.png`
- `screenshots/register.png`
- `screenshots/profile.png`
- `screenshots/admin-dashboard.png`
- `screenshots/reservation.png`
- `screenshots/error-pages.png`

Example markdown:

```md
![Home Page](screenshots/home.png)
![Login Page](screenshots/login.png)
![Customer Profile](screenshots/profile.png)
![Admin Dashboard](screenshots/admin-dashboard.png)
```

## How To Run

1. Open the folder in a browser or local web server.
2. Start from `index.html`.
3. Use `Login.html` and `Register.html` for the browser-side demo authentication.
4. Admin users can sign in with the seeded admin credentials above.

## Notes

- This repository currently uses a static `localStorage` auth flow for the HTML version.
- The SQL and `Web.config` files reflect the original ASP.NET backend design.
- If you later connect the backend, you can replace the browser-side session logic in `auth.js` with server authentication.

#Deployment 

Deployed on : spicegarden.kreesh.me
