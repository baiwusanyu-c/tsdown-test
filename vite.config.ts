import { defineConfig } from 'vite'
import {transformPlugin} from "./plugin.ts";

export default defineConfig({
    plugins: [
        transformPlugin()
    ],
    build: {
        rollupOptions: {
            external: [
                'react',
                'react/jsx-runtime',
            ],
        },
        lib: {
            entry: ['./App.tsx'],
            formats: ['es'],
        },
    },
})
