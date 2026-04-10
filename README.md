# Oranim Pharmacy Website

A full-stack web application for Oranim Pharmacy (בית מרקחת אורנים) in Kiryat Tivon, featuring a modern, RTL-enabled interface in Hebrew.

## Project Structure

```
oranim-pharmacy/
├── backend/          # NestJS backend API
└── frontend/         # React + TypeScript frontend
```

## Features

- **Multilingual Support**: Hebrew (RTL) with English fallbacks
- **Services Display**: Pharmaceutical consultation, natural products, home delivery, health services
- **Product Catalog**: Categorized products with filtering capabilities
- **Contact Information**: Phone, address, hours, email
- **Modern UI**: Built with React, TypeScript, and Tailwind CSS
- **RESTful API**: NestJS backend with PostgreSQL database

## Tech Stack

### Backend
- **Framework**: NestJS 11
- **Database**: PostgreSQL 15
- **ORM**: Prisma 7
- **Language**: TypeScript
- **Validation**: class-validator, class-transformer

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **HTTP Client**: Axios

## Prerequisites

- Node.js 18+ and npm
- PostgreSQL 15
- Homebrew (for macOS)

## Setup Instructions

### 1. Clone and Install

```bash
cd oranim-pharmacy
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Configure environment variables
# Edit .env file with your database credentials
# DATABASE_URL="postgresql://jobready:jobready_dev_password@localhost:5432/jobready_db?schema=public"

# Run database migrations
npx prisma migrate dev

# Seed the database with sample data
npm run prisma:seed

# Start the backend server
npm run start:dev
```

The backend will run on http://localhost:3001

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will run on http://localhost:5173

## Available Scripts

### Backend (backend/)

- `npm run start` - Start production server
- `npm run start:dev` - Start development server with watch mode
- `npm run build` - Build for production
- `npm run prisma:generate` - Generate Prisma Client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:seed` - Seed database with sample data

### Frontend (frontend/)

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## API Endpoints

Base URL: http://localhost:3001

- `GET /services` - Get all pharmacy services
- `GET /products` - Get all products
  - Query params: `?category=<category>&featured=true`
- `GET /contact` - Get contact information

## Database Schema

### Models

- **Service**: Pharmacy services (consultation, delivery, etc.)
- **Product**: Products catalog (supplements, cosmetics, etc.)
- **ContactInfo**: Contact details (phone, address, hours, email)
- **Testimonial**: Customer testimonials
- **Team**: Pharmacy staff information

## Development

The application is configured with:

- Hot Module Replacement (HMR) for fast development
- CORS enabled for local development
- TypeScript for type safety
- ESLint and Prettier for code quality
- Automatic code formatting

## RTL (Right-to-Left) Support

The application is fully configured for Hebrew (RTL) with:

- `dir="rtl"` on HTML and main app container
- Heebo font family optimized for Hebrew
- RTL-aware Tailwind CSS classes
- Proper text alignment and layout direction

## Environment Variables

### Backend (.env)
```
DATABASE_URL="postgresql://jobready:jobready_dev_password@localhost:5432/jobready_db?schema=public"
PORT=3001
NODE_ENV=development
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:3001
```

## Sample Data

The database is seeded with:

- 4 pharmacy services
- 6 products across 3 categories (supplements, cosmetics, homeopathy)
- 4 contact information entries
- 2 team members
- 3 customer testimonials

## Production Deployment

### Backend

1. Build: `npm run build`
2. Set production environment variables
3. Run migrations: `npx prisma migrate deploy`
4. Start: `npm run start:prod`

### Frontend

1. Build: `npm run build`
2. Deploy `dist/` folder to your hosting service

## License

Private - All rights reserved

## Contact

For questions or support regarding this application, please contact the development team.
