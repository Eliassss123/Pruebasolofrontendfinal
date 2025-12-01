# Pan Comido - React + TypeScript + Vite

Aplicación frontend para Pan Comido construida con React, TypeScript y Vite.

## Configuración de Variables de Entorno

Este proyecto utiliza variables de entorno para configurar las URLs de los servicios backend. 

### Desarrollo Local

1. Copia el archivo `.env.example` a `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

2. Las variables ya están configuradas con las URLs de desarrollo. Si necesitas cambiarlas, edita `.env.local`.

### Despliegue en Vercel

Para desplegar en Vercel, necesitas configurar las siguientes variables de entorno en el dashboard de Vercel:

1. Ve a tu proyecto en [Vercel Dashboard](https://vercel.com/dashboard)
2. Navega a **Settings** → **Environment Variables**
3. Agrega las siguientes variables:

   ```
   VITE_AUTH_SERVICE_URL=https://36txx18f-8081.brs.devtunnels.ms
   VITE_INVENTORY_SERVICE_URL=https://36txx18f-8082.brs.devtunnels.ms
   VITE_ORDER_SERVICE_URL=https://36txx18f-8084.brs.devtunnels.ms
   VITE_GATEWAY_SERVICE_URL=https://36txx18f-8085.brs.devtunnels.ms
   VITE_REPORT_SERVICE_URL=https://36txx18f-8086.brs.devtunnels.ms
   VITE_EUREKA_SERVICE_URL=https://36txx18f-8761.brs.devtunnels.ms
   VITE_CONFIG_SERVICE_URL=https://36txx18f-8888.brs.devtunnels.ms
   ```

4. Asegúrate de que estas variables estén configuradas para **Production**, **Preview** y **Development** según sea necesario.

5. Después de agregar las variables, Vercel reconstruirá automáticamente tu proyecto.

## Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Previsualiza la build de producción
- `npm test` - Ejecuta los tests
- `npm run test:watch` - Ejecuta los tests en modo watch
- `npm run test:ui` - Ejecuta los tests con UI

## Estructura del Proyecto

- `src/config/api.ts` - Configuración centralizada de URLs de API
- `src/ComponentesCompartidos/` - Componentes reutilizables
- `src/personalHooks/` - Hooks personalizados
- `src/paginas/` - Páginas de la aplicación

## Servicios Backend

El proyecto se conecta a los siguientes servicios backend:

- **Auth Service** (8081): Autenticación de usuarios
- **Inventory Service** (8082): Gestión de inventario
- **Order Service** (8084): Gestión de pedidos y boletas
- **Gateway Service** (8085): Gateway principal para productos
- **Report Service** (8086): Generación de reportes
- **Eureka** (8761): Service discovery
- **Config Server** (8888): Configuración centralizada

---

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
