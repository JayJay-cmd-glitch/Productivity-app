# Productivity App

A shared workspace for the team's mobile, web, and desktop productivity applications.

## Repository structure

- `mobile/` — React Native application built with Expo and TypeScript.
- `web/` — web application workspace (framework to be selected by the team).
- `desktop/` — desktop application workspace (framework to be selected by the team).

Each application keeps its own dependencies and configuration. Install and run commands from inside the application folder you are working on.

## Mobile app

Requirements: Node.js 22.13 or newer and Expo Go compatible with SDK 58.

```bash
cd mobile
npm install
npx expo install --fix
npx expo start
```

Scan the QR code with Expo Go. The first mobile preview includes local demo sign-in, registration UI, a task dashboard, task management, and a saved light/dark theme preference.

Authentication provider buttons are interface placeholders until the team connects an authentication backend and OAuth credentials. Tasks are stored locally on the device in this phase.
