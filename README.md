# Artai - AI-Powered Creative Writing Platform

## Overview
Artai is a creative writing platform that combines AI technology with multimedia elements to help users create engaging stories and articles.

## Features
- AI-assisted story writing
- Multimedia integration (images, audio, animations)
- Performance tracking and analysis
- Article management system
- Real-time preview

## Tech Stack
- Frontend: React + TypeScript + Vite
- Backend: Node.js + Express
- Database: MongoDB
- UI: TailwindCSS + Framer Motion
- AI: HuggingFace API
- Media Storage: Cloudinary

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB
- Cloudinary account
- HuggingFace API key

### Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd artai
```

2. Install dependencies
```bash
# Install frontend dependencies
cd project
npm install

# Install backend dependencies
cd ../backend
npm install
```

3. Environment Setup
```bash
# In the backend directory
cp .env.example .env
```
Update the `.env` file with your credentials:
- MongoDB URI
- HuggingFace API key
- Cloudinary credentials

### Running the Application

1. Start the backend server
```bash
cd backend
npm run dev
```

2. Start the frontend development server
```bash
cd project
npm run dev
```

## Project Structure
- `/project` - Frontend React application
- `/backend` - Node.js backend server
  - `/models` - MongoDB schemas
  - `/routes` - API routes
  - `/controllers` - Business logic
  - `/middleware` - Custom middleware

## Contributing
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License
This project is licensed under the MIT License - see the LICENSE file for details.
