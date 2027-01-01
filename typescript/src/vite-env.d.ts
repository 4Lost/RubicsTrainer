/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_RUST_API_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
