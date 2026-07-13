# RiskSetu Prototype

RiskSetu is an AI-assisted rural NCD (Non-Communicable Diseases) screening and health intelligence platform built for the MiniAI MedTech Hackathon.

## Features

- **Dashboard**: Live updates of recent screenings and high-risk patients.
- **Screening Form**: Step-by-step form to collect patient vitals and lifestyle information.
- **Risk Assessment**: Pure functional risk engine calculating severity levels based on clinical guidelines.
- **Analytics & Hotspot Mapping**: Data visualized using charts and a Leaflet-powered map.
- **Admin Seeding**: Pre-populate database with demo data via `/admin` route.

## Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Backend / Database**: Firebase (Firestore)
- **Mapping**: Leaflet + React Leaflet
- **Charts**: Recharts
- **Icons**: Lucide React

## Setup & Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Seed demo data:
   Navigate to `/admin` in the browser and click "Seed Data".

## Deployment
The app can be built and deployed via Netlify using:
```bash
npm run build
```
