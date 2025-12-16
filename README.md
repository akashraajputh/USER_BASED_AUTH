# New_project — FullStack

This repository contains a full-stack application for a stores rating system, built as part of a FullStack intern coding challenge.

## System Architecture

The application follows a client-server architecture with the following components:

### Backend (NestJS)
- **Framework:** NestJS (Node.js)
- **ORM:** Prisma
- **Database:** MySQL (via Docker)
- **Authentication:** JWT with role-based access control
- **Modules:**
  - Auth: Handles user authentication and authorization
  - Users: User management and CRUD operations
  - Stores: Store information and management
  - Ratings: Rating submission and retrieval
  - Admin: Administrative functions and statistics
  - Owner: Store owner-specific functionalities

### Frontend (React)
- **Framework:** React 18
- **Build Tool:** Vite
- **Routing:** React Router DOM
- **HTTP Client:** Axios
- **Pages:**
  - Signup/Login: User authentication
  - Stores: Browse stores with ratings
  - Store Detail: Individual store view with ratings
  - Admin Dashboard: Administrative statistics
  - Owner Dashboard: Store owner management

### Database (MySQL)
- **Containerized:** Runs in Docker
- **Models:** User, Store, Rating
- **Relationships:** Users own stores, users submit ratings for stores

### Infrastructure
- **Docker Compose:** Manages MySQL database container
- **Environment:** Development setup with hot-reload

## How It Works

### User Flow
1. **Registration/Login:** Users can sign up with name, email, password, and optional address. Roles are assigned (default: USER, can be ADMIN or OWNER).
2. **Authentication:** JWT tokens are issued upon login and stored in localStorage. Axios headers are automatically set for authenticated requests.
3. **Role-Based Access:** Different functionalities are available based on user roles:
   - **USER:** Browse stores, view ratings, submit ratings
   - **OWNER:** Manage owned stores, view ratings for their stores
   - **ADMIN:** View system statistics, manage users and stores

### Key Features
- **Store Browsing:** Public access to view all stores with average ratings
- **Rating System:** Authenticated users can rate stores (1-5 stars)
- **Owner Dashboard:** Store owners can view detailed ratings for their stores
- **Admin Dashboard:** Administrators can see system-wide statistics
- **Password Management:** Users can update their passwords

### API Interaction
- Frontend communicates with backend via RESTful APIs
- Authentication guards protect sensitive endpoints
- Role-based guards restrict access to authorized users only

## Database Schema

### User Model
- id: Int (Primary Key, Auto-increment)
- name: String
- email: String (Unique)
- address: String (Optional)
- password: String (Hashed)
- role: Role (Enum: ADMIN, USER, OWNER; Default: USER)

### Store Model
- id: Int (Primary Key, Auto-increment)
- name: String
- email: String
- address: String (Optional)
- owner: User (Foreign Key, Optional)
- ownerId: Int (Optional)

### Rating Model
- id: Int (Primary Key, Auto-increment)
- value: Int (1-5)
- user: User (Foreign Key)
- userId: Int
- store: Store (Foreign Key)
- storeId: Int
- createdAt: DateTime (Default: now())

## API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login

### Users (Protected)
- `GET /api/users` - List all users (ADMIN only)
- `GET /api/users/:id` - Get user by ID (ADMIN only)
- `PATCH /api/users/password` - Update user password

### Stores
- `GET /api/stores` - List all stores with average ratings
- `GET /api/stores/:id` - Get store details with ratings
- `POST /api/stores` - Create new store (ADMIN only)

### Ratings (Protected)
- `POST /api/ratings/submit` - Submit a rating for a store
- `GET /api/ratings/store/:id` - Get ratings for a store (OWNER only, for owned stores)

### Admin (Protected, ADMIN only)
- `GET /api/admin/stats` - Get system statistics (total users, stores, ratings)

### Owner (Protected, OWNER only)
- `GET /api/owner/dashboard` - Get dashboard data for owned stores

## Quick Start

### Prerequisites
- Node.js (v16 or higher)
- Docker and Docker Compose
- npm or yarn

### Setup Instructions (Windows / PowerShell)

1. **Clone the repository:**
   ```powershell
   git clone <repository-url>
   cd New_project
   ```

2. **Start MySQL database with Docker Compose:**
   ```powershell
   docker-compose up -d
   ```

3. **Install backend dependencies:**
   ```powershell
   npm install
   ```

4. **Set up database:**
   ```powershell
   npm run prisma:generate
   npm run prisma:migrate
   npm run seed  # Optional: seed initial data
   ```

5. **Start the backend in development mode:**
   ```powershell
   npm run dev
   ```
   Backend will be available at `http://localhost:3000`

6. **Set up and start the frontend (in a new terminal):**
   ```powershell
   cd frontend
   npm install
   npm run dev
   ```
   Frontend will be available at `http://localhost:5173`

### Environment Variables
- `DATABASE_URL`: MySQL connection string (default: configured for Docker)
- `JWT_SECRET`: Secret key for JWT signing (default: 'change_this_secret')

## Development Notes

- Backend runs on port 3000 with `/api` prefix
- Frontend runs on port 5173 (Vite default)
- MySQL runs on port 3307 (mapped from container port 3306)
- Hot-reload enabled for both backend and frontend during development
- Authentication tokens are stored in localStorage
- Role information is decoded from JWT and cached in localStorage

## Technologies Used

### Backend
- NestJS
- Prisma ORM
- MySQL
- JWT (jsonwebtoken)
- bcrypt (password hashing)
- class-validator/class-transformer

### Frontend
- React 18
- Vite
- React Router DOM
- Axios
- CSS (custom styles)

### Infrastructure
- Docker & Docker Compose
- TypeScript (backend)
- JavaScript (frontend)
