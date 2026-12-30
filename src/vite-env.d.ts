/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GAME_NAME?: string
  readonly VITE_GAME_DESCRIPTION?: string
  readonly VITE_LOCALE_STRING?: string
  readonly VITE_GOOGLE_MEASUREMENT_ID?: string
  readonly VITE_PLAUSIBLE_DOMAIN?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
