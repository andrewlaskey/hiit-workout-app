import createStore from '~/store'

export default defineNuxtPlugin({
  name: 'store',
  async setup(nuxtApp) {
    const store = createStore()
    const content = useState('content', () => null)

    // Generated pages already include the content. The 404 page doesn't, so the
    // browser fetches it there.
    if (!content.value) {
      content.value = await $fetch('/content.json')
    }

    if (import.meta.prerender) {
      // Nothing links to the exercise pages, so list them for the generator
      prerenderRoutes(
        content.value.exercises.map(({ handle }) => `/exercise/${handle}`)
      )
    }

    store.commit('workout/setAllExercises', content.value.exercises)
    store.commit('workouts/setWorkouts', content.value.workouts)

    // Workout actions play sounds through the store
    store.$sounds = nuxtApp.$sounds

    nuxtApp.vueApp.use(store)
  },
  dependsOn: ['sounds'],
})
