# Language Exchange (Online Tutor Booking Platform)

**Language Exchange** is an interactive online tutor booking platform that connects learners with native-speaking language tutors across 9+ global languages in a friendly atmosphere.

## Live URL
- Client Live Link: *(Add your deployed Netlify / Vercel / Firebase Hosting URL here)*
- Server Live Link: *(Add your deployed Vercel / Render server URL here)*

## Key Features
- **9+ Language Categories**: Browse tutors across English, Spanish, French, German, Italian, Chinese, Arabic, Japanese, and Portuguese.
- **Live Language Search & Sorting**: Search tutors by language name in real time and sort by price or review count.
- **Firebase Authentication + JWT Security**: Email/Password registration & login plus Google Sign-In, paired with backend-issued JWT tokens stored on the client and verified on private API routes.
- **Book Tutors & Leave Reviews**: Book 1-on-1 sessions from private tutor detail pages and increment tutor review counts from **My Booked Tutors**.
- **Tutor Tutorial Management**: Add new tutorials, view your tutorials in a structured table, update details via modal, or delete tutorials with confirmation.
- **Dark / Light Theme Toggle**: Persistent theme switcher in the Navbar.
- **Smooth Animations & Loading States**: Powered by Framer Motion and custom loading spinners.

## NPM Packages Used
- `react`, `react-dom`, `react-router-dom`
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
