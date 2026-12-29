// Lets the app work offline. This replaces the Workbox worker that earlier
// versions of the site registered at the same URL.
const CACHE = 'hiit-v2'

self.addEventListener('install', () => self.skipWaiting())

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  )
})

const fetchAndCache = async (request) => {
  const response = await fetch(request)

  // Audio is requested in ranges (206), which can't be cached
  if (response.status === 200) {
    const cache = await caches.open(CACHE)
    await cache.put(request, response.clone())
  }

  return response
}

const cacheFirst = async (request) =>
  (await caches.match(request)) || fetchAndCache(request)

const networkFirst = async (request) => {
  try {
    return await fetchAndCache(request)
  } catch (error) {
    const cached = await caches.match(request, { ignoreVary: true })

    if (cached) return cached
    throw error
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)

  if (request.method !== 'GET' || url.origin !== self.location.origin) return

  // Build files have a hash in their name, so a cached copy is never stale
  const isHashed =
    url.pathname.startsWith('/_nuxt/') && !url.pathname.includes('/builds/')

  event.respondWith(isHashed ? cacheFirst(request) : networkFirst(request))
})
