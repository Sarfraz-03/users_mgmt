# Node.js + MySQL User Management App

A simple web application for managing users with Node.js, Express, and MySQL. Features include user creation, listing, and deletion, with password hashing and input validation.

## Features
- Add users with name, email, and password
- Passwords are securely hashed before storing
- View all users in a responsive, styled table
- Delete users
- Frontend and backend validation for user input
- Environment variables for database credentials

## Technologies Used
- Node.js
- Express.js
- MySQL
- bcryptjs (for password hashing)
- dotenv (for environment variables)
- HTML, CSS, JavaScript (frontend)

## Setup Instructions
1. **Clone the repository**
2. **Install dependencies**
   ```bash
   npm install
   ```
3. **Configure environment variables**
   - Create a `.env` file in the project root:
     ```env
     DB_HOST=localhost
     DB_USER=root
     DB_PASSWORD=your_mysql_password
     DB_NAME=testdb
     ```
4. **Set up the MySQL database**
    - Run the SQL script provided in `schema.sql`:
       ```bash
       mysql -u <your_mysql_user> -p < schema.sql
       ```
5. **Run the server**
   ```bash
   node app.js
   ```
6. **Open the app**
   - Visit [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure
```
app.js           # Main server file
public/
  index.html     # Add user page
  users.html     # Users list page
  style.css      # Styles
.env             # Environment variables
package.json     # Node.js dependencies
```

## API Endpoints
- `POST /api/users` — Add a new user
- `GET /api/users` — Get all users
- `DELETE /api/users/:id` — Delete a user


