# WorkSearch

WorkSearch is a user-friendly Indian service marketplace web application similar to food-ordering platforms but designed to **hire local workers instantly**.

## Features

- **1-Click Work Booking**: Find and book a worker instantly.
- **Mobile-first UI**: Extremely simple, rural-friendly interface with large touch targets.
- **Real-time availability status**: Know who is ready to work now.
- **Geolocation-based search**: Find workers in your local area.
- **Comprehensive Dashboards**: Interfaces for Customers, Workers, and Admins.

## Technology Stack

- **Frontend**: Next.js (App Router), React, Tailwind CSS, Context API.
- **Backend**: Node.js, Express.js, JWT Authentication.
- **Database**: MongoDB & Mongoose (GeoJSON support for location queries).

## Folder Structure

```
WorkSearch/
├── client/          (Next.js Frontend)
│   ├── src/app/     (Pages: /, /workers, /dashboard, /profile, /admin)
│   ├── src/components/ (UI components)
│   └── src/context/ (React context, Auth)
└── server/          (Node.js Backend)
    ├── controllers/ (Logic)
    ├── models/      (Mongoose schemas)
    └── routes/      (API endpoints)
```

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB (Local or Atlas URI)

### Backend Setup
1. Open a terminal and navigate to the `server` folder:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file (if not exist) in the `server` directory with:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/worksearch
   JWT_SECRET=supersecretkeyformarketplace
   ```
4. Start the server:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Open a new terminal and navigate to the `client` folder:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Next.js development server:
   ```bash
   npm run dev
   ```
4. Access the application at [http://localhost:3000](http://localhost:3000).

## Deployment

### Backend (Render / Heroku)
- Link the GitHub repository to a platform like Render.
- Add the `MONGODB_URI` and `JWT_SECRET` environment variables.
- Add `start` command: `node server.js`

### Frontend (Vercel)
- Link the `client` folder to Vercel.
- Configure `NEXT_PUBLIC_API_URL` to point to the deployed backend URL.
- Deploy.

## Notes & Design Choices
- **Authentication**: Simulated OTP logic is built into the frontend AuthContext for quick MVP demonstration. Real OTP requires Twilio, Firebase Auth, or Fast2SMS.
- **Styling**: `globals.css` overrides default Tailwind for a modern app-oriented scrollbar-less interface.
