/**
 * Configuración de URLs de API
 * Las URLs se obtienen de variables de entorno para facilitar el despliegue en diferentes entornos
 * Siempre usa URLs absolutas para evitar problemas de CORS
 */

// URLs base de los servicios backend por defecto
const DEFAULT_URLS = {
  AUTH_SERVICE: 'https://36txx18f-8081.brs.devtunnels.ms',
  INVENTORY_SERVICE: 'https://36txx18f-8082.brs.devtunnels.ms',
  ORDER_SERVICE: 'https://36txx18f-8084.brs.devtunnels.ms',
  GATEWAY_SERVICE: 'https://36txx18f-8085.brs.devtunnels.ms',
  REPORT_SERVICE: 'https://36txx18f-8086.brs.devtunnels.ms',
  EUREKA_SERVICE: 'https://36txx18f-8761.brs.devtunnels.ms',
  CONFIG_SERVICE: 'https://36txx18f-8888.brs.devtunnels.ms',
} as const;

// URLs base de los servicios backend
export const API_CONFIG = {
  // Servicio de autenticación (puerto 8081)
  AUTH_SERVICE: import.meta.env.VITE_AUTH_SERVICE_URL || DEFAULT_URLS.AUTH_SERVICE,
  
  // Servicio de inventario (puerto 8082)
  INVENTORY_SERVICE: import.meta.env.VITE_INVENTORY_SERVICE_URL || DEFAULT_URLS.INVENTORY_SERVICE,
  
  // Servicio de pedidos/órdenes (puerto 8084)
  ORDER_SERVICE: import.meta.env.VITE_ORDER_SERVICE_URL || DEFAULT_URLS.ORDER_SERVICE,
  
  // Gateway service (puerto 8085)
  GATEWAY_SERVICE: import.meta.env.VITE_GATEWAY_SERVICE_URL || DEFAULT_URLS.GATEWAY_SERVICE,
  
  // Servicio de reportes (puerto 8086)
  REPORT_SERVICE: import.meta.env.VITE_REPORT_SERVICE_URL || DEFAULT_URLS.REPORT_SERVICE,
  
  // Eureka (puerto 8761) - para referencia, no usado directamente en frontend
  EUREKA_SERVICE: import.meta.env.VITE_EUREKA_SERVICE_URL || DEFAULT_URLS.EUREKA_SERVICE,
  
  // Config Server (puerto 8888) - para referencia, no usado directamente en frontend
  CONFIG_SERVICE: import.meta.env.VITE_CONFIG_SERVICE_URL || DEFAULT_URLS.CONFIG_SERVICE,
} as const;

/**
 * Helper para construir URLs completas de API
 * Siempre usa URLs absolutas para evitar problemas de CORS
 */
export const buildApiUrl = (service: keyof typeof API_CONFIG, endpoint: string): string => {
  // Asegurar que el endpoint comience con /
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  
  // Siempre usar URLs absolutas
  const baseUrl = API_CONFIG[service];
  return `${baseUrl}${cleanEndpoint}`;
};

