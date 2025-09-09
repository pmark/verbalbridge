# Verbal Bridge: Your AI Communication Companion

Verbal Bridge is a web application designed to help partners improve their communication through the power of AI. It provides tools to foster empathy, understanding, and constructive dialogue, leveraging Google's Gemini models through the Genkit framework.

The application is built with a modern tech stack, including Next.js, Firebase for authentication and data, and ShadCN for UI components, providing a robust and scalable foundation.

## Core Features

Verbal Bridge offers a suite of tools designed to tackle common communication challenges:

*   **Message Suggester**: Crafts thoughtful conversation starters based on Nonviolent Communication (NVC) principles. It considers both your and your partner's communication styles and potential sensitivities, which can be customized in user profiles.
*   **NVC Translator & Scorer**: Takes your intended message, translates it into more constructive, NVC-aligned language, and provides a score (0-100) on how well the original message aligns with NVC principles, along with an explanation.
*   **Emotional Perspective Analyzer (Premium)**: Analyzes a description of a past conversation and provides insights into the emotional perspectives, feelings, and potential motivations of each partner involved.
*   **Incident Journal (Premium)**: A private journal to log communication incidents, track patterns, and reflect on outcomes and learnings. This helps users identify recurring issues and track their progress over time.

## Monetization & User Accounts

The application includes a complete user authentication system and a premium subscription model.

*   **Authentication**: Users can sign up and log in using their email and password or with their Google account, powered by Firebase Authentication.
*   **Premium Tier**:
    *   Free users have access to the basic tools like the Message Suggester and NVC Translator.
    *   Premium users unlock advanced features, including the Emotional Analyzer and the Incident Journal.
    *   The application architecture includes feature gating, where premium features are visually locked and inaccessible to non-premium users, guiding them to an upgrade page.
    *   The user's premium status is managed in their Firestore user profile.

## Technical Implementation Details

Verbal Bridge is built with a modern, robust tech stack:

*   **Framework**: [Next.js](https://nextjs.org/) with the App Router.
*   **Language**: [TypeScript](https://www.typescriptlang.org/).
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/) with [ShadCN UI](https://ui.shadcn.com/) for a comprehensive component library. Theming for light/dark mode is handled via CSS variables and `next-themes`.
*   **Generative AI**:
    *   [Genkit](https://firebase.google.com/docs/genkit), an open-source framework for building AI-powered applications.
    *   Google's **Gemini** models provide the intelligence for all AI features.
    *   **Genkit Flows**: AI logic is encapsulated in server-side Genkit flows (`src/ai/flows/`). These flows define structured inputs and outputs using Zod schemas, ensuring reliable data exchange with the frontend.
*   **Backend & Database**:
    *   [Firebase Authentication](https://firebase.google.com/docs/auth) for user management.
    *   [Firestore](https://firebase.google.com/docs/firestore) for storing user data, such as profile information and premium status.
*   **State Management**:
    *   React Context (`useAuth`) manages global authentication state.
    *   The `use-local-storage` custom hook is used for persisting non-sensitive user data on the client side, such as communication profiles and incident journal entries, providing a fast user experience without needing constant database calls.

## Getting Started

To run this project locally, you will need to set up a Firebase project.

1.  **Clone the repository.**
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Set up Firebase:**
    *   Create a new project in the [Firebase Console](https://console.firebase.google.com/).
    *   Create a new Web App within your project.
    *   Enable **Authentication** and add the **Email/Password** and **Google** sign-in providers.
    *   Enable **Firestore**.
4.  **Configure Environment Variables:**
    *   Copy your Firebase web app configuration credentials from the Firebase console (Project Settings > General > Your apps).
    *   Create a `.env` file in the root of the project and populate it with your Firebase keys:
        ```
        NEXT_PUBLIC_FIREBASE_API_KEY=YOUR_API_KEY
        NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=YOUR_AUTH_DOMAIN
        NEXT_PUBLIC_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
        NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=YOUR_STORAGE_BUCKET
        NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=YOUR_MESSAGING_SENDER_ID
        NEXT_PUBLIC_FIREBASE_APP_ID=YOUR_APP_ID
        NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=YOUR_MEASUREMENT_ID
        ```
5.  **Run the development server:**
    ```bash
    npm run dev
    ```

Navigate to `http://localhost:9002` to see the application in action.
