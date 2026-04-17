# Task Manager Pro

A modern, responsive Task Management application built with React, Redux Toolkit, and Firebase.

## Features

- **Authentication**: Secure email/password login and signup using Firebase Auth.
- **Task Management**: Create, read, update, and delete tasks.
- **Real-time Status**: Toggle between Todo, In Progress, and Done.
- **Protected Routes**: Dashboard is only accessible to authenticated users.
- **Security**: Firestore rules ensure users can only access their own tasks.
- **Premium UI**: Built with vanilla CSS variables, flexbox/grid layouts, and smooth animations.

## Tech Stack

- **Frontend**: React (Vite)
- **State Management**: Redux Toolkit & React-Redux
- **Routing**: React Router DOM v6
- **Backend as a Service**: Firebase (Auth & Firestore)
- **Styling**: Vanilla CSS
- **Icons & Notifications**: React Icons, React Toastify

## Setup Instructions

1. **Clone the repository** (if pushed to GitHub) or navigate to the project directory.

2. **Install Node.js** (Required)
   If you don't have Node.js installed, download it from [nodejs.org](https://nodejs.org/).

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Firebase Setup**
   - Create a project on [Firebase Console](https://console.firebase.google.com/).
   - Enable **Authentication** (Email/Password).
   - Create a **Firestore Database** and set the following security rules:
     ```javascript
     rules_version = '2';
     service cloud.firestore {
       match /databases/{database}/documents {
         match /tasks/{taskId} {
           allow create: if request.auth != null && request.resource.data.userId == request.auth.uid;
           allow read, update, delete: if request.auth != null && resource.data.userId == request.auth.uid;
         }
       }
     }
     ```
   - Get your Firebase Config and paste it into `src/services/firebase.js`.

5. **Run the application locally**
   ```bash
   npm run dev
   ```

## Folder Structure (Atomic Design)

```
src/
 ├── components/
 │    ├── atoms/       # Base UI elements (Buttons, Inputs)
 │    ├── molecules/   # Compound UI elements (TaskCard)
 │    ├── organisms/   # Complex sections (Navbar, TaskForm, TaskList)
 │    └── templates/   # Page layouts (AuthLayout, DashboardLayout)
 ├── pages/            # Page components (Login, Signup, Dashboard)
 ├── redux/            # Store and slices
 ├── routes/           # App routing logic
 ├── services/         # Firebase initialization
 └── utils/
```

## Deployment

To deploy to Firebase Hosting:
1. `npm install -g firebase-tools`
2. `firebase login`
3. `firebase init` (Select Hosting, choose the `dist` folder as public directory).
4. `npm run build`
5. `firebase deploy`
