# vuetify-project

Scaffolded with Vuetify CLI.

## ❗️ Documentation

- Primary docs: https://0.vuetifyjs.com/
- Getting started guide: https://0.vuetifyjs.com/guide
- Community support: https://community.vuetifyjs.com/
- Issue tracker: https://issues.vuetifyjs.com/

## 🧱 Stack

- Framework: Vue 3 + Vite
- UI Library: Vuetify0
- Language: TypeScript
- Package manager: npm

## 🧭 Start Here

- Main entry: `src/main.ts`
- Main app component: `src/App.vue`
- Main styles: `src/styles/`
- Plugin setup: `src/plugins/`

## 📁 Project Structure

- `src/main.ts` — application entry point
- `src/App.vue` — root component
- `src/components/` — reusable Vue components
- `src/plugins/` — plugin registration and setup
- `src/styles/` — global styles and theme settings
- `public/` — static public files

## ✨ Enabled Features

- ESLint
- Vue Router
- Default Vuetify Styles

## 💿 Install

Use your selected package manager (npm) to install dependencies:

```bash
npm install
```

## 🚀 Quick Start

```bash
npm install
npm run dev
```

## 🏗️ Build

```bash
npm run build
```

<!-- DEPLOY: se agregó esta sección para dejar claro cómo publicar el proyecto -->
## 🚀 Despliegue

El build genera la carpeta `dist/`, que es lo único que se publica.

- Dominio raíz (Vercel, Netlify, servidor propio): `npm run build`.
- Subdirectorio (por ejemplo GitHub Pages `https://usuario.github.io/portafolio-progWeb/`):
  `VITE_BASE=/portafolio-progWeb/ npm run build`
  (en PowerShell: `$env:VITE_BASE='/portafolio-progWeb/'; npm run build`).
- En Vercel/Netlify, si se conecta el repo completo, configurar:
  - Root directory: `Pj26_11/26_11/vuetify-project`
  - Build command: `npm run build`
  - Output directory: `dist`

## 🧪 Available Scripts

- `npm run dev`
- `npm run build`
- `npm run preview`
- `npm run build-only`
- `npm run type-check`
- `npm run lint`
- `npm run lint:fix`

## 💪 Support Vuetify Development

This project uses Vuetify0 - an MIT licensed Open Source project. We are glad to welcome contributors and any support for ongoing development:

- Contribute to Vuetify and ecosystem projects: https://github.com/vuetifyjs
- Request enterprise support: https://support.vuetifyjs.com/
- Sponsor on GitHub: https://github.com/sponsors/vuetifyjs
- Support on Open Collective: https://opencollective.com/vuetify
