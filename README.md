# Portfolio - Andrés Di Camillo

Portfolio personal desarrollado con Next.js, React, TypeScript, Material UI y next-intl para soporte multiidioma (inglés/español).

## 🚀 Características

- ⚡ Next.js 16 con App Router
- 🎨 Material UI con tema oscuro personalizado
- 🌍 Internacionalización (i18n) con inglés y español
- ✨ Animaciones con Framer Motion
- 📱 Diseño responsive
- 🎯 TypeScript para type safety
- 🧹 Prettier y ESLint configurados

## 📦 Instalación

```bash
npm install
```

## 🛠️ Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Inicia el servidor de desarrollo

# Build
npm run build        # Construye la aplicación para producción
npm run start        # Inicia el servidor de producción

# Code Quality
npm run lint         # Verifica errores de ESLint
npm run lint:fix     # Corrige automáticamente errores de ESLint
npm run format       # Formatea el código con Prettier
npm run format:check # Verifica el formato sin modificar archivos
npm run type-check   # Verifica tipos de TypeScript
```

## 🎨 Formateo Automático

El proyecto está configurado para formatear automáticamente el código:

### VS Code

- **Formateo al guardar**: Activado automáticamente
- **ESLint fix al guardar**: Se ejecuta automáticamente
- **Extensiones recomendadas**: Se sugieren al abrir el proyecto

### Pre-commit Hooks

- **Husky + lint-staged**: Ejecuta Prettier y ESLint antes de cada commit
- Solo formatea los archivos que se van a commitear

## 🌐 Idiomas

- Inglés (predeterminado): `/en`
- Español: `/es`

## 📁 Estructura del Proyecto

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
├── components/            # Componentes reutilizables
├── i18n/                  # Configuración de internacionalización
└── middleware.ts          # Middleware para i18n

messages/
├── en.json               # Traducciones en inglés
└── es.json               # Traducciones en español
```

## 🛠️ Tecnologías

- **Next.js 16** - Framework React
- **React 19** - Biblioteca UI
- **TypeScript** - Tipado estático
- **Material UI** - Componentes UI
- **Framer Motion** - Animaciones
- **next-intl** - Internacionalización
- **ESLint** - Linter
- **Prettier** - Formateador de código
- **Husky** - Git hooks
- **lint-staged** - Lint en archivos staged

## 📝 Licencia

Este proyecto es privado.
