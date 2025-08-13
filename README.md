# AI Mock Interviewer 🤖💼

An intelligent mock interview application built with React and powered by Google's Generative AI. Practice your interview skills with AI-generated questions and real-time feedback in a realistic interview environment.

## ✨ Features

- **AI-Powered Interviews**: Dynamic question generation using Google's Generative AI
- **Speech Recognition**: Real-time speech-to-text for natural conversation flow
- **Video Recording**: Built-in webcam integration for complete interview simulation
- **User Authentication**: Secure login system powered by Clerk
- **Dark/Light Theme**: Customizable UI themes with next-themes
- **Real-time Feedback**: Instant evaluation and suggestions for improvement
- **Firebase Integration**: Cloud storage and data management
- **Responsive Design**: Modern UI built with Tailwind CSS and Radix UI components

## 🚀 Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS, Radix UI, Lucide React
- **Authentication**: Clerk
- **AI Integration**: Google Generative AI
- **Database**: Firebase
- **Speech Recognition**: react-hook-speech-to-text
- **Video**: react-webcam
- **Form Management**: React Hook Form with Zod validation
- **Deployment**: Firebase Hosting

## 🛠️ Installation

### Prerequisites
- Node.js (v18 or higher)
- pnpm (recommended) or npm

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/tusharnavneet/MOCK_INTERVIEWER.git
   cd MOCK_INTERVIEWER
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Environment Variables**
   Create a `.env` file in the root directory:
   ```env
   VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
   VITE_GOOGLE_AI_API_KEY=your_google_ai_api_key
   VITE_FIREBASE_API_KEY=your_firebase_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
   VITE_FIREBASE_APP_ID=your_firebase_app_id
   ```

4. **Start the development server**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

   The application will be available at `http://localhost:5173`

## 🔧 Available Scripts

```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview

# Run ESLint
pnpm lint
```

## 📁 Project Structure

```
MOCK_INTERVIEWER/
├── src/                    # Source code
├── public/                 # Public assets
├── firebase.json          # Firebase configuration
├── .firebaserc           # Firebase project settings
├── components.json       # Shadcn/ui components config
├── tailwind.config.js    # Tailwind CSS configuration
├── vite.config.ts        # Vite configuration
└── package.json          # Dependencies and scripts
```

## 🎯 Key Features Breakdown

### AI Interview Generation
- Dynamic question generation based on job roles and skill levels
- Context-aware follow-up questions
- Industry-specific interview scenarios

### Speech & Video Integration
- Real-time speech-to-text conversion
- Webcam recording for interview practice
- Audio feedback analysis

### User Experience
- Clean, modern interface with dark/light mode toggle
- Responsive design for all devices
- Smooth animations with Tailwind CSS Animate

### Data Management
- Secure user authentication with Clerk
- Firebase integration for data persistence
- Interview history and progress tracking

## 🚀 Deployment

The project is configured for Firebase Hosting:

```bash
# Build the project
pnpm build

# Deploy to Firebase
firebase deploy
```

## 🔐 Environment Setup

### Required API Keys
1. **Clerk**: Sign up at [clerk.com](https://clerk.com) for authentication
2. **Google AI**: Get your API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
3. **Firebase**: Create a project at [Firebase Console](https://console.firebase.google.com)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 📞 Contact

Tushar Navneet - [@tusharnavneet](https://github.com/tusharnavneet)
