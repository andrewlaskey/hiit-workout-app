const play = (id) => {
  if (import.meta.client) {
    document.getElementById(id)?.play()
  }
}

export default defineNuxtPlugin({
  name: 'sounds',
  setup: () => ({
    provide: {
      sounds: {
        playRoundStart: () => play('round-start'),
        playComplete: () => play('complete'),
      },
    },
  }),
})
