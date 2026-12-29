import { useStore } from 'vuex'

export default defineNuxtRouteMiddleware(() => {
  useStore().commit('menu/closeMenu')
})
