import js from '@eslint/js'
import vue from 'eslint-plugin-vue'
import globals from 'globals'

export default [
  { ignores: ['.nuxt/', '.output/', 'dist/', 'coverage/'] },
  js.configs.recommended,
  ...vue.configs['flat/essential'],
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.serviceworker,
        $fetch: 'readonly',
        defineEventHandler: 'readonly',
        defineNuxtConfig: 'readonly',
        defineNuxtPlugin: 'readonly',
        defineNuxtRouteMiddleware: 'readonly',
        definePageMeta: 'readonly',
        getExercises: 'readonly',
        getWorkouts: 'readonly',
        prerenderRoutes: 'readonly',
        useRuntimeConfig: 'readonly',
        useState: 'readonly'
      }
    },
    rules: { 'vue/multi-word-component-names': 'off' }
  }
]
