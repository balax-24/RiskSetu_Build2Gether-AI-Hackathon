# RiskSetu — AI-Assisted Rural Health Intelligence Platform

RiskSetu is a mobile-first, AI-assisted screening and health intelligence platform built for the MiniAI MedTech Hackathon. It empowers Community Health Workers (CHWs) to screen patients for Non-Communicable Diseases (NCDs) in rural areas and instantly synchronizes that data with live clinical and administrative dashboards.

🌐 **Live Prototype:** [https://risksetu.netlify.app](https://risksetu.netlify.app)

## 🚀 Key Features

- **AI-Ready Explainable Risk Engine:** A pure, deterministic algorithm based on WHO/ICMR clinical guidelines that calculates NCD risk (Green/Yellow/Red) and generates transparent, natural-language doctor summaries.
- **Real-Time Data Sync:** Powered by Firebase Firestore `onSnapshot` listeners. Screen a patient in the field, and watch the District and Doctor dashboards update instantly—no page refresh required.
- **Offline-First (PWA):** Fully functional without an internet connection. Data is cached locally and syncs automatically when the connection is restored, crucial for remote rural deployment.
- **Voice Dictation (Hands-Free):** Integrated Web Speech API allows ASHA workers to dictate form values hands-free.
- **Multilingual Support (i18n):** User interface localized into English, Tamil, and Hindi to ensure accessibility in the field.
- **Geospatial Hotspot Mapping:** Leaflet-based live scatter plots that identify high-risk village clusters to assist administrators in targeted resource allocation.
- **PDF Referral Slips:** Instant, client-side PDF generation for high-risk patient referrals.

## 💻 Tech Stack

- **Frontend:** React 18 + Vite (Mobile-First SPA)
- **Styling:** Tailwind CSS v4
- **Backend / Database:** Firebase (Firestore Realtime)
- **Mapping:** Leaflet + React Leaflet
- **Data Visualization:** Recharts
- **Icons:** Lucide React

## 🛠️ Setup & Running Locally

1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```

2. Ensure you have a `.env` file with your Firebase configuration (API keys, Project ID, etc.).

3. Start the development server:
   ```bash
   npm run dev
   ```

4. **Seed Demo Data:**
   Navigate to the hidden `/admin` route in your browser and click "Seed Data" to populate the map and analytics dashboards with demo patients.

## 📦 Deployment
The application is optimized for static hosting and can be built and deployed via Netlify, Vercel, or Firebase Hosting.

```bash
npm run build
```

---
*Built for the MiniAI MedTech Hackathon (Harvard / ETH Zurich / Sairam).*
