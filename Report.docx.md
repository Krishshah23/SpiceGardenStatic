# Spice Garden Indian Restaurant - Assignment 3 Report

## 1. Responsive Design Approach (CSS Media Queries Only)
For this assignment, I preserved the existing premium Assignment 2 interface and upgraded responsiveness without using jQuery Mobile. The project keeps the original dark header, gold branding accents, cream background, hero layout, Google Fonts, and Font Awesome icons. Instead of framework-based layout overrides, responsiveness is controlled entirely with CSS media queries so the custom theme remains visually consistent.

Two key breakpoints were used: `@media (max-width: 768px)` and `@media (max-width: 480px)`. At tablet/mobile widths, navigation switches to a hamburger interaction using the existing menu structure and a simple JavaScript toggle (`toggleNav()`). Sections that are side-by-side on desktop (such as reservation info/form, contact columns, and grid cards) stack cleanly on mobile. Font sizes, paddings, and grid columns are reduced progressively to keep readability and spacing polished on smaller screens. This method gives a professional responsive result while fully preserving the original custom design language.

## 2. Database Implementation (SQL Server LocalDB)
I implemented a LocalDB-backed database named **SpiceGardenDB** with a complete setup script in `CreateDatabase.sql`. The schema includes:

- `MenuItems (Id, Name, Description, Price, Category, ImageUrl)`
- `Users (Id, Username, PasswordHash, Email, Role)`
- `Reservations (Id, Name, Email, Phone, Date, Time, Guests, SpecialRequests, Status, UserId)`

The reservations table includes a `UserId` foreign key to link bookings to registered users. Seed data includes twenty menu items (five per category), one admin user (`admin / Admin@123`), two sample customers, and example reservations.  

Dynamic data behavior:
- `Menu.aspx` loads menu items from `MenuItems` by category
- `Reservation.aspx` inserts booking records into `Reservations`
- `AdminDashboard.aspx` reads all reservations
- `CustomerProfile.aspx` shows only records linked to the logged-in user

All SQL operations are centralized in `DatabaseHelper.cs` using parameterized queries.

## 3. Access Control and Authentication
Forms Authentication is configured in `Web.config` using `<authentication mode="Forms">`. Registration stores hashed passwords (SHA-256) in the `Users` table, and login validates credentials before issuing an authentication ticket. Role information is stored in the forms auth ticket and mapped to the current principal in `Global.asax`, allowing role checks in both page logic and authorization settings.

Role-based restrictions are implemented with `<location>` blocks and code-behind checks:
- Admin-only: `AdminDashboard.aspx` (and `/Admin` location rule)
- Customer-only: `CustomerProfile.aspx`
- Public: `Home`, `Menu`, `Contact`, `Login`, `Register`

Unauthorized attempts are redirected to `Unauthorised.aspx`, which is styled to match the same site theme.

## 4. Error Handling and Security Strategy
Every database-related code-behind method is wrapped in `try-catch` blocks. Instead of exposing raw exceptions, pages display friendly inline status messages styled with the site theme. Security is improved through:

- Input sanitization before DB writes
- Parameterized SQL (no string concatenation)
- Role-based authorization
- Password hashing for user credentials

Custom `404.aspx` and `500.aspx` pages are fully themed and linked back to Home. `Web.config` uses `<customErrors mode="On">` and `<httpErrors>` redirects so runtime failures do not show technical crash screens to users.

## 5. Deployment Steps (Visual Studio Publish to Local IIS)
1. Build the project in Release mode in Visual Studio.  
2. Ensure IIS and ASP.NET features are enabled on Windows.  
3. Create or choose a local IIS site/application path.  
4. Right-click project -> **Publish** -> create a Local IIS profile.  
5. Publish to the IIS target folder.  
6. Update deployed `Web.config` connection string to the production LocalDB MDF path if needed.  
7. Run `CreateDatabase.sql` against LocalDB.  
8. Browse the IIS URL and verify all flows.

## 6. Post-Deployment Verification Checklist
- Desktop and mobile layouts retain the same premium theme  
- Hamburger menu works on small screens  
- Login and registration work with hashed passwords  
- Admin can approve/cancel reservations  
- Customer sees only their own reservations  
- Menu items load from DB  
- Reservation inserts persist in DB  
- 404 and 500 pages render correctly

## 7. Screenshot Guidance
Capture screenshots of: desktop and mobile navigation, responsive Home layout, Login/Register pages, Admin dashboard actions, Customer profile reservation list, SQL table data, and custom 404/500 pages.
