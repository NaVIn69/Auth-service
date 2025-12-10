// @ts-check

import eslint from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig(
    eslint.configs.recommended,
    tseslint.configs.recommendedTypeChecked,
    tseslint.configs.stylisticTypeChecked,
    {
        ignores: ['dist', 'node_modules','eslint.config.js']
        // by doing this it will not parse that folder , and i will not give me error from that folder
    },
    {
        
        languageOptions: {
            parserOptions: {
                projectService: true,
            },
        },
        rules: {
            // 'no-console': 'warn',
            'dot-notation':'error'
        },
    },
    // {
    //     files: ['**/*.js'],
    //     extends: [tseslint.configs.disableTypeChecked],
    // },
);
