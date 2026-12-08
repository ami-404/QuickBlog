# QuickBlog

QuickBlog is a full-stack blog application built with React, Express, MongoDB, and Google Gemini. Readers can browse and search published posts, open article pages, and submit comments. Administrators can sign in to create and publish posts, review comments, and monitor dashboard metrics.

## Features

- Published-blog listing with category filters and title/category search
- Individual article pages with rich HTML content
- Reader comments with admin approval workflow
- JWT-protected administrator routes
- Blog creation with an upload thumbnail and Quill rich-text editor
- Gemini-powered blog content generation
- Image upload, optimization, and delivery through ImageKit
- Admin dashboard with blog, comment, and draft counts
- Publish/unpublish and delete controls

## Tech Stack

**Client**

- React 19 and React Router
- Vite 7
- Tailwind CSS 4
- Axios
- Quill and Marked
- Motion
- React Hot Toast

**Server**

- Node.js and Express 5
- MongoDB and Mongoose
- JSON Web Tokens
- Multer
- Google Gemini SDK
- ImageKit

## Project Structure

```text
QuickBlog/
├── client/                 # React/Vite frontend
│   ├── public/             # Static public assets
│   └── src/
│       ├── components/     # Shared and admin UI components
│       ├── context/        # Shared API and authentication state
│       ├── pages/          # Public and admin routes
│       ├── App.jsx         # Application route definitions
│       └── main.jsx        # React entry point
└── server/                 # Express/MongoDB API
    ├── configs/            # MongoDB, Gemini, and ImageKit setup
    ├── controllers/        # Admin and blog business logic
    ├── middleware/         # JWT auth and image uploads
    ├── models/             # Mongoose blog and comment schemas
    ├── routes/             # Public and protected API routes
    └── server.js           # API entry point
```

## API Overview

| Method | Endpoint | Description | Auth |
| --- | --- | --- | --- |
| `POST` | `/api/admin/login` | Authenticate an administrator | No |
| `GET` | `/api/admin/dashboard` | Read dashboard totals and recent posts | Yes |
| `GET` | `/api/admin/blogs` | List all blogs, including drafts | Yes |
| `POST` | `/api/admin/delete-comment` | Delete a comment | Yes |
| `POST` | `/api/admin/approve-comment` | Approve a comment | Yes |
| `GET` | `/api/blog/all` | List published blogs | No |
| `GET` | `/api/blog/:blogId` | Get one blog | No |
| `POST` | `/api/blog/add` | Create a blog with an image | Yes |
| `POST` | `/api/blog/delete` | Delete a blog and its comments | Yes |
| `POST` | `/api/blog/toggle-publish` | Publish or unpublish a blog | Yes |
| `POST` | `/api/blog/add-comment` | Submit a comment for review | No |
| `POST` | `/api/blog/comments` | List approved comments for a blog | No |
| `POST` | `/api/blog/generate` | Generate blog content with Gemini | Yes |

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm
- A MongoDB database
- ImageKit account credentials
- Google Gemini API key

### 1. Clone and install

```bash
git clone https://github.com/ami-404/QuickBlog.git
cd QuickBlog

cd client
npm install

cd ../server
npm install
```

### 2. Configure the server

Create `server/.env` with:

```dotenv
PORT=3000
JWT_SECRET=your-long-random-jwt-secret
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=use-a-strong-password
MONGODB_URI=your-mongodb-connection-string
IMAGEKIT_PUBLIC_KEY=your-imagekit-public-key
IMAGEKIT_PRIVATE_KEY=your-imagekit-private-key
IMAGEKIT_URL_ENDPOINT=your-imagekit-url-endpoint
GEMINI_API_KEY=your-gemini-api-key
```

Create `client/.env` with:

```dotenv
VITE_BASE_URL=http://localhost:3000
```

> Security: if the repository has been shared with real credentials, rotate the JWT secret, MongoDB credentials, ImageKit keys, Gemini API key, and administrator password before using this project.

### 3. Start the application

In one terminal, start the API:

```bash
cd server
npm run server
```

In another terminal, start the client:

```bash
cd client
npm run dev
```

Open the Vite URL printed in the terminal. The API is available at `http://localhost:3000` by default.

## Production Builds

Build the frontend:

```bash
cd client
npm run build
```

Start the API without the development watcher:

```bash
cd server
npm start
```

The repository includes Vercel configuration files for deploying the `client` and `server` directories separately.

## Deployment Notes

- Set every value from `server/.env` as an environment variable in the server deployment.
- Set `VITE_BASE_URL` to the deployed server origin before building the frontend.
- Configure the MongoDB network allowlist for the deployment host.
- Keep ImageKit and Gemini credentials on the server, not in frontend environment variables.
- The existing frontend rewrite configuration redirects all routes to `/`, supporting React Router routes on Vercel.

## Available Scripts

### Client

```bash
npm run dev      # Start Vite development server
npm run build    # Create production build
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

### Server

```bash
npm run server   # Start API with nodemon
npm start        # Start API with Node.js
```

## License

No license is currently specified in this repository.
