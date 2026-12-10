# Language Exchange — Online Tutor Booking Platform

**Language Exchange** is an interactive online tutor booking platform designed to connect learners with native-speaking tutors across 9+ global languages in a friendly, supportive atmosphere.

## Live URL
- **Client Live Site**: [https://language-exchange-ten.vercel.app](https://language-exchange-ten.vercel.app)
- **Client GitHub Repository**: [https://github.com/sajidsam/LanguageExchange](https://github.com/sajidsam/LanguageExchange)

## Project Purpose
To make language learning accessible worldwide by simplifying how students discover vetted tutors, filter by language, book 1-on-1 sessions securely, and leave reviews — while giving tutors an intuitive dashboard to publish and manage their tutorials.

## Key Features
- **9+ Language Categories**: Browse tutors across English, Spanish, French, German, Italian, Chinese, Arabic, Japanese, and Portuguese directly from the Home page.
- **Live Language Search & Sorting**: Search tutors by language name in real time and sort by latest, most reviewed, or price (low-to-high / high-to-low).
- **Firebase Authentication + JWT Security**: Email/Password registration & login plus Google Sign-In, paired with backend-issued JWT tokens stored on the client and verified on all private routes.
- **Book Tutors & Increment Reviews**: Book 1-on-1 sessions from private tutor detail pages and submit reviews from **My Booked Tutors** (incrementing tutor review counts in MongoDB via `$inc`).
- **Tutor Tutorial Management**: Add new tutorials, view your listings in a table, update tutorial details via modal (keeping name, email, and review read-only), or delete tutorials with confirmation.
- **Dark / Light Theme Toggle**: Persistent theme switcher in the Navbar.
- **Responsive & Animated UI**: Mobile, tablet, and desktop responsive layout with Framer Motion animations and loading spinners.

## NPM Packages Used
- `react`, `react-dom`, `react-router`, `react-router-dom`
- `tailwindcss`, `@tailwindcss/vite`
- `firebase`
- `axios`
- `framer-motion`
- `lucide-react`, `react-icons`
- `react-hot-toast`, `sweetalert2`
- `zustand`

## Environment Variables
Create a `.env` file in the client root using `.env.example`:
```env
VITE_API_URL=http://localhost:5000
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

## Run Locally
```bash
npm install
npm run dev
```
