/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SHOPIFY_WEBHOOK_URL: string;
  readonly VITE_GOOGLE_SHEETS_URL: string;
  readonly VITE_DEFAULT_LANGUAGE: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}