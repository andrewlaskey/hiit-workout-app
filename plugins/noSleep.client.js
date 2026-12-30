import NoSleep from 'nosleep.js'

export default defineNuxtPlugin(() => ({
  provide: { noSleep: new NoSleep() },
}))
