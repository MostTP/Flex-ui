# KSU Marketplace Frontend

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Add your API URL:
```
VITE_API_URL=http://localhost:5000/api
VITE_WHATSAPP_NUMBER=234XXXXXXXXXX
```

4. Start development server:
```bash
npm run dev
```

5. Build for production:
```bash
npm run build
```

## Features

- Browse listings with filters and search
- View detailed listing pages with seller info
- Create listings with image upload
- User profiles with trust scores
- Responsive design for mobile and desktop
- WhatsApp integration for communication

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- React Query
- Zustand (state management)
- Lucide React (icons)