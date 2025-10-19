
# Listify - Modern Task Management App

**Listify** is a powerful and user-friendly task management application designed to help you organize, share, and manage your tasks efficiently. Built with modern web technologies and featuring P2P synchronization, AI-powered emoji suggestions, and a Progressive Web App experience.

---

## 💻 Tech Stack
- **React** - Frontend library
- **TypeScript** - Type safety and scalability
- **Vite** - Fast development build tool
- **Vitest** - Testing framework
- **Emotion** - CSS-in-JS styling
- **Material UI (MUI)** - Component library

---

## ⚡ Key Features

### 🔗 Share Tasks by Link or QR Code
Easily share your tasks with others using a link or a QR code.

### 🤖 AI Emoji Suggestions
Enhance your task descriptions with AI-powered emoji suggestions.  
- Uses Chrome’s experimental `window.LanguageModel` API powered by Gemini Nano.
- Requires Chrome Canary 128+ with the Gemini Nano model installed.  
**Code:** `src/components/EmojiPicker.tsx`

### 🔄 P2P Task Sync with WebRTC
Securely sync your tasks across multiple devices using peer-to-peer WebRTC connections.  
- Devices pair via QR code.
- Data is transferred directly between devices; minimal server involvement.
- Tasks and categories auto-merge based on edits or deletions.
- Sync settings allow choosing the source device for settings/data.

### 🎨 Color Themes & Dark Mode
Choose from multiple color themes and toggle between light and dark modes.

### 🗣️ Task Reading Aloud
Have your tasks read aloud using the native `SpeechSynthesis` API, with multiple voice options.

### 📥 Import/Export Tasks
Easily back up or transfer tasks with JSON import/export functionality.

### 📴 Progressive Web App (PWA)
- Installable on devices like a native app.
- Works offline.
- Supports app shortcuts and badges.

### 🔄 Update Prompt
Custom update prompt notifies users when a new version is available, allowing a quick refresh.

### 📱 Custom Splash Screens
Automatically generates custom splash screens for iOS/iPadOS devices in light and dark modes.  
```bash
npm run generate-splash
Code: scripts/splash-screens

👨‍💻 Local Installation & Running
Navigate to the project directory

cd listify
Install dependencies

npm install
Start the development server

npm run dev
The app will be available at http://localhost:5173/.

npm run dev:host

🚀 Performance
Optimized for speed, responsiveness, and offline usag