# Green Botanica

Full-stack e-commerce website using React frontend + Core PHP/MySQL backend for XAMPP.

## Project Structure

- `frontend/` React app
- `backend/green_botanica/` PHP REST API + config + middleware
- `backend/green_botanica/green_botanica.sql` database schema and sample products

## Backend Setup (XAMPP)

1. Start Apache and MySQL from XAMPP control panel.
2. Copy `backend/green_botanica` to `C:\xampp\htdocs\green_botanica`.
3. Open phpMyAdmin and import `green_botanica.sql`.
4. Default DB credentials used by API:
   - host: `127.0.0.1`
   - port: `3306`
   - db: `green_botanica`
   - user: `root`
   - password: empty
5. API base test URL:
   - `http://localhost/green_botanica/api/get_products.php`

## Create Admin User

1. Register a user from frontend.
2. Run this SQL in phpMyAdmin:

```sql
UPDATE users SET role = 'admin' WHERE email = 'your-admin-email@example.com';
```

## Frontend Setup

1. Open terminal in `frontend/`.
2. Install packages:

```bash
npm install
```

3. Start app:

```bash
npm start
```

4. Optional API override:

Create `.env` inside `frontend/`:

```bash
REACT_APP_API_BASE=http://localhost/green_botanica/api
```

## Implemented Features

- User registration/login (hashed passwords)
- Token-based auth middleware and admin guard
- Product listing, search, category filtering, details
- Cart add/update/delete + protected routes
- Checkout and order placement
- Admin product add/update/delete
- JSON responses, prepared statements, input validation, CORS headers
- Responsive eco-theme UI
