/// <reference types="astro/client" />

interface ImportMetaEnv {
    readonly PUBLIC_WIDGET_BASE_URL: string;
    readonly PUBLIC_WIDGET_CLIENT_ID: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}
