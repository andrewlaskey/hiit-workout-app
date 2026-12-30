import { expect, test } from 'vitest'
import { createApp } from 'vue'
import Logo from '~/components/Logo.vue'

test('Logo renders', () => {
  const root = document.createElement('div')
  createApp(Logo).mount(root)

  expect(root.querySelector('svg.NuxtLogo')).not.toBeNull()
})
