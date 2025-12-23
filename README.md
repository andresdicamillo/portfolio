# Portfolio – Andrés Di Camillo

Personal portfolio built with Next.js, React, TypeScript, Material UI, and next-intl for multi-language support (English/Spanish).

## 🚀 Features

- ⚡ **Next.js 16 with App Router**
- 🎨 **Material UI** with a custom dark theme
- 🌍 **Internationalization (i18n)** with English and Spanish
- ✨ **Framer Motion** animations
- 📱 **Responsive design** for mobile, tablet, and desktop
- 🎯 **TypeScript** for type safety
- 🧹 **Prettier and ESLint** preconfigured

## 📦 Installation

```bash
npm install
```

## 🛠️ Available Scripts

```bash
# Development
npm run dev          # Start the development server

# Build
npm run build        # Build the app for production
npm run start        # Start the production server

# Code Quality
npm run lint         # Run ESLint
npm run lint:fix     # Automatically fix ESLint issues
npm run format       # Format code with Prettier
npm run format:check # Check formatting without writing files
npm run type-check   # Run TypeScript type checking
```

## 🎨 Automatic Formatting

This project is configured for automatic code formatting:

### VS Code

- **Format on save**: Enabled by default
- **ESLint fix on save**: Runs automatically
- **Recommended extensions**: Suggested when opening the project

### Pre-commit Hooks

- **Husky + lint-staged**: Run Prettier and ESLint before each commit
- Only format and lint staged files

## 🌐 Languages

- English (default): `/en`
- Spanish: `/es`

## 📁 Project Structure

```
src/
├── app/
│   ├── [locale]/          # Rutas internacionalizadas
│   │   ├── about/
│   │   ├── contact/
│   │   ├── experience/
│   │   ├── projects/
│   │   └── page.tsx
│   └── layout.tsx
├── components/            # Reusable components
├── i18n/                  # Internationalization setup
└── middleware.ts          # i18n middleware

messages/
├── en.json               # English translations
└── es.json               # Spanish translations
```

## 🛠️ Tech Stack

- **Next.js 16** – React framework
- **React 19** – UI library
- **TypeScript** – Static typing
- **Material UI** – UI components
- **Framer Motion** – Animations
- **next-intl** – Internationalization
- **ESLint** – Linting
- **Prettier** – Code formatting
- **Husky** – Git hooks
- **lint-staged** – Linting staged files

## 📝 License

This project is private.
