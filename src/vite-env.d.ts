/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_AUTH_SERVICE_URL?: string
  readonly VITE_INVENTORY_SERVICE_URL?: string
  readonly VITE_ORDER_SERVICE_URL?: string
  readonly VITE_GATEWAY_SERVICE_URL?: string
  readonly VITE_REPORT_SERVICE_URL?: string
  readonly VITE_EUREKA_SERVICE_URL?: string
  readonly VITE_CONFIG_SERVICE_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
