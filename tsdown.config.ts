import { defineConfig } from 'tsdown'
import {transformPlugin} from "./plugin";

export default defineConfig([
    {
        external: [
            'react',
            'react/jsx-runtime',
        ],
        entry: ['./App.tsx'],
        format: 'esm',
        dts: false,
        plugins: [
            transformPlugin()
        ]
    },
])
