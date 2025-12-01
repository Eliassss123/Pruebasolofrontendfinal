# Guía de Configuración para Vercel

Esta guía te ayudará a configurar el proyecto Pan Comido en Vercel con las variables de entorno necesarias.

## Pasos para Desplegar en Vercel

### 1. Preparar el Repositorio

Asegúrate de que tu código esté en un repositorio Git (GitHub, GitLab, o Bitbucket).

### 2. Conectar con Vercel

1. Ve a [vercel.com](https://vercel.com) e inicia sesión
2. Haz clic en **"Add New Project"**
3. Importa tu repositorio desde GitHub/GitLab/Bitbucket
4. Vercel detectará automáticamente que es un proyecto Vite

### 3. Configurar Variables de Entorno

**IMPORTANTE**: Antes de hacer el deploy, configura las variables de entorno:

1. En la página de configuración del proyecto, ve a **Settings** → **Environment Variables**
2. Agrega cada una de las siguientes variables:

   | Variable | Valor |
   |----------|-------|
   | `VITE_AUTH_SERVICE_URL` | `https://36txx18f-8081.brs.devtunnels.ms` |
   | `VITE_INVENTORY_SERVICE_URL` | `https://36txx18f-8082.brs.devtunnels.ms` |
   | `VITE_ORDER_SERVICE_URL` | `https://36txx18f-8084.brs.devtunnels.ms` |
   | `VITE_GATEWAY_SERVICE_URL` | `https://36txx18f-8085.brs.devtunnels.ms` |
   | `VITE_REPORT_SERVICE_URL` | `https://36txx18f-8086.brs.devtunnels.ms` |
   | `VITE_EUREKA_SERVICE_URL` | `https://36txx18f-8761.brs.devtunnels.ms` |
   | `VITE_CONFIG_SERVICE_URL` | `https://36txx18f-8888.brs.devtunnels.ms` |

3. Para cada variable, selecciona los entornos donde se aplicará:
   - ✅ **Production** (producción)
   - ✅ **Preview** (preview de PRs)
   - ✅ **Development** (desarrollo)

### 4. Configuración del Build

El archivo `vercel.json` ya está configurado con:
- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Rewrites para SPA (Single Page Application)

### 5. Realizar el Deploy

1. Haz clic en **"Deploy"**
2. Vercel construirá y desplegará tu aplicación
3. Una vez completado, recibirás una URL de producción

### 6. Verificar el Deploy

Después del deploy:
1. Visita la URL proporcionada por Vercel
2. Verifica que la aplicación carga correctamente
3. Prueba las funcionalidades que requieren conexión a los servicios backend

## Actualizar Variables de Entorno

Si necesitas actualizar las URLs de los servicios:

1. Ve a **Settings** → **Environment Variables** en Vercel
2. Edita la variable correspondiente
3. Vercel reconstruirá automáticamente el proyecto

## Troubleshooting

### Error: Variables de entorno no encontradas

- Verifica que todas las variables estén configuradas en Vercel
- Asegúrate de que las variables comiencen con `VITE_` (requerido por Vite)
- Revisa que estén habilitadas para el entorno correcto (Production/Preview/Development)

### Error: CORS en producción

- Verifica que los servicios backend permitan requests desde el dominio de Vercel
- Los servicios backend deben tener configurado CORS para aceptar requests del dominio de Vercel

### Error: Build falla

- Revisa los logs de build en Vercel
- Verifica que `package.json` tenga todos los scripts necesarios
- Asegúrate de que todas las dependencias estén en `package.json`

## Notas Importantes

- Las variables de entorno con prefijo `VITE_` son expuestas al cliente en el build
- No incluyas información sensible en estas variables (como tokens secretos)
- El archivo `.env.local` no debe ser commiteado (ya está en `.gitignore`)

