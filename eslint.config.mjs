import stylistic from '@stylistic/eslint-plugin';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig(
    globalIgnores(['dist', 'coverage', 'src/generated']),
    {
        files: ['**/*.ts'],
        extends: [tseslint.configs.recommendedTypeChecked],
        plugins: {
            '@stylistic': stylistic
        },
        languageOptions: {
            parserOptions: {
                projectService: true,
                tsconfigRootDir: import.meta.dirname
            }
        },
        rules: {
            '@stylistic/eol-last': 'error',
            '@stylistic/max-len': ['error', { code: 180 }],
            '@stylistic/member-delimiter-style': ['error', {
                multiline: { delimiter: 'semi', requireLast: true },
                singleline: { delimiter: 'semi', requireLast: false }
            }],
            '@stylistic/new-parens': 'error',
            '@stylistic/no-multiple-empty-lines': 'error',
            '@stylistic/no-trailing-spaces': 'error',
            '@stylistic/quotes': ['error', 'single'],
            '@stylistic/semi': ['error', 'always'],
            '@stylistic/spaced-comment': ['error', 'always', { markers: ['/'] }],
            '@typescript-eslint/consistent-type-assertions': 'error',
            '@typescript-eslint/dot-notation': 'error',
            '@typescript-eslint/explicit-member-accessibility': ['error', { accessibility: 'explicit' }],
            '@typescript-eslint/member-ordering': 'error',
            '@typescript-eslint/naming-convention': ['error', {
                selector: 'variable',
                format: ['camelCase', 'UPPER_CASE'],
                leadingUnderscore: 'forbid',
                trailingUnderscore: 'forbid'
            }],
            '@typescript-eslint/no-dynamic-delete': 'error',
            '@typescript-eslint/no-empty-function': 'error',
            '@typescript-eslint/no-namespace': 'off',
            '@typescript-eslint/no-non-null-assertion': 'error',
            '@typescript-eslint/no-shadow': ['error', { hoist: 'all' }],
            '@typescript-eslint/only-throw-error': 'error',
            '@typescript-eslint/prefer-for-of': 'error',
            '@typescript-eslint/prefer-function-type': 'error',
            '@typescript-eslint/prefer-readonly': 'error',
            '@typescript-eslint/promise-function-async': 'error',
            '@typescript-eslint/unified-signatures': 'error',
            'arrow-body-style': 'error',
            'curly': ['error', 'multi-line'],
            'eqeqeq': ['error', 'always'],
            'guard-for-in': 'error',
            'max-classes-per-file': ['error', 1],
            'no-bitwise': 'error',
            'no-caller': 'error',
            'no-console': 'error',
            'no-eval': 'error',
            'no-invalid-this': 'error',
            'no-new-wrappers': 'error',
            'no-param-reassign': 'error',
            'no-sequences': 'error',
            'no-undef-init': 'error',
            'no-underscore-dangle': 'error',
            'object-shorthand': 'error',
            'prefer-template': 'error',
            'radix': 'error'
        }
    },
    {
        files: ['src/**/*.ts'],
        rules: {
            'no-restricted-exports': ['error', { restrictDefaultExports: { direct: true, named: true, defaultFrom: true, namedFrom: true, namespaceFrom: true } }]
        }
    }
);
