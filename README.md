# learn-threejs 🖼
A blog where teachers can create and update documents about CGI using Three.js, and students can learn in a practical and organized way.

![The landing page: a 3D classroom lit by a draggable point light, with the light inspector on the left and the call to start the first lesson](docs/prints/landing.png)

## Interface

The interface follows the "eixos de luz" visual identity: the dark "viewport" theme by default, a light "papel" theme (the "Modo papel" switch in the sidebar), and the RGB axes as roles (x = practice, y = progress, z = focus). Read [`docs/DESIGN.md`](docs/DESIGN.md) before changing any screen.

## Quick Start 🖥

Clone the repository:

```bash
git clone https://github.com/jaopaulomilitao/learn-threejs.git
```

In the project folder, create a `.env.local` file with the Firebase web app config:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

Then install the dependencies with [pnpm](https://pnpm.io) and start the dev server:

```bash
pnpm install --frozen-lockfile
pnpm dev
```

The app runs at http://localhost:3000.

## Hope you like it! 😉
