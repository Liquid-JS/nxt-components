// @ts-check
import { config } from 'typescript-eslint'
import rootConfig from '../../eslint.config.js'

export default config(
    ...rootConfig.filter(v => !('ignores' in v)),
    {
        ignores: [
            '!**/*',
            'dist',
            'node_modules',
            'tmp'
        ]
    },
    {
        files: [
            '**/*.ts'
        ],
        rules: {}
    },
    {
        files: [
            '**/*.spec.ts'
        ],
        rules: {
            // node:test's describe() and it() return promises the runner waits for
            '@typescript-eslint/no-floating-promises': ['error', {
                allowForKnownSafeCalls: [{ from: 'package', name: ['describe', 'it'], package: 'node:test' }]
            }]
        }
    },
    {
        files: [
            '**/*.html'
        ],
        rules: {}
    }
)
