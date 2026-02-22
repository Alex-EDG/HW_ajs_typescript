import js from '@eslint/js';
import ts from 'typescript-eslint';
import globals from 'globals';
import { defineConfig } from 'eslint/config';

export default defineConfig([
  {
    files: ['**/*.{js,ts,mjs,cjs}'],
    ignores: ['node_modules/**', 'dist/**', 'build/**', 'coverage/', 'doc/**'],
    plugins: { js, ts },
    extends: ['js/recommended', 'ts/recommended'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.es2023,
        ...globals.jest
      }
    },
    rules: {
      // Строгость
      strict: ['error', 'global'], // Требует "use strict"
      'no-unused-vars': 'warn', // Запрещает неиспользуемые переменные
      'no-console': 'warn', // Предупреждение на console.log
      eqeqeq: 'error', // Требует === вместо ==
      curly: 'error', // Требует фигурные скобки для блоков
      'no-var': 'error', // Запрещает var
      'prefer-const': 'error', // Требует const для неизменяемых переменных

      // Форматирование
      quotes: ['error', 'single', { avoidEscape: true }], // Одинарные кавычки
      semi: ['error', 'always'], // Требует точку с запятой
      indent: ['error', 2], // Отступы в 2 пробела
      'linebreak-style': ['error', 'unix'], // Unix-стиль переносов (\n)
      'eol-last': ['error', 'always'], // Перенос строки в конце файла
      'no-trailing-spaces': 'error', // Запрещает пробелы в конце строк
      'comma-dangle': ['error', 'never'], // Без висячих запятых
      'object-curly-spacing': ['error', 'always'], // Пробелы внутри { key: value }
      'array-bracket-spacing': ['error', 'never'], // Без пробелов в [1, 2]
      'space-before-function-paren': ['error', 'never'], // Без пробела перед ()
      'no-multiple-empty-lines': ['error', { max: 1, maxEOF: 1 }], // Не более 1 пустой строки
      'max-len': ['error', { code: 120 }], // Максимальная длина строки 120 символов

      // Помогает находить неиспользуемые переменные
      '@typescript-eslint/no-unused-vars': [
        'warn',
        // Игнорирует параметры, начинающиеся с "_"
        {
          'destructuredArrayIgnorePattern': '^_',
          'argsIgnorePattern': '^_'
        }
      ],

      // Требует использование import type для импортов типов
      '@typescript-eslint/consistent-type-imports': 'warn',
      // Требует использование import вместо require
      '@typescript-eslint/no-require-imports': 1
    }
  }
]);
