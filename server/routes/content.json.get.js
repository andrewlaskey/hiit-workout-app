let cached

const loadContent = async () => {
  const [exercises, workouts] = await Promise.all([
    getExercises(),
    getWorkouts()
  ])

  return { exercises, workouts }
}

// Every page needs this, so only ask DatoCMS once per generate
export default defineEventHandler(() =>
  import.meta.prerender ? (cached ||= loadContent()) : loadContent()
)
