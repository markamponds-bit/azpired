/// <reference types="astro/client" />

interface ImportMetaEnv {
    readonly PUBLIC_LIVEKIT_URL: string;
    readonly LIVEKIT_API_KEY: string;
    readonly LIVEKIT_API_SECRET: string;
    readonly DEEPGRAM_API_KEY: string;
    readonly GOOGLE_API_KEY: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}