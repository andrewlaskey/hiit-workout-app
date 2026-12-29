const request = async (query) => {
  const { datocmsGraphql, datocmsToken } = useRuntimeConfig()

  if (!datocmsGraphql || !datocmsToken) {
    throw new Error('Set DATOCMS_GRAPHQL and DATOCMS_TOKEN to load content')
  }

  const { data, errors } = await $fetch(datocmsGraphql, {
    method: 'POST',
    body: { query },
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${datocmsToken}`,
    },
  })

  if (!data) {
    throw new Error(`DatoCMS request failed: ${JSON.stringify(errors)}`)
  }

  return data
}

export const getExercises = () => {
  return request(`
    query getAllExercises {
      allExercises(first: 99) {
        handle
        id
        name
        tags
        description
      }
    }
  `).then((data) => {
    return data.allExercises.map((exercise) => {
      if (exercise.tags) {
        exercise.tags = exercise.tags.split(',').map((tag) => {
          return tag.trim()
        })
      }

      return exercise
    })
  })
}

export const getWorkouts = () => {
  return request(`
  query getAllWorkouts {
    allWorkouts(first: 99) {
      id
      title
      handle
      description
      numberOfExercises
      rounds
      workTime
      restTime
      selectedTags
      excludeTags
    }
  }
  `).then((data) => {
    return data.allWorkouts.map((workout) => {
      const { id, handle, title, description } = workout
      const tags = workout.selectedTags
        .split(',')
        .map((tag) => {
          return tag.trim()
        })
        .filter((tag) => tag.length > 0)
      const excludeTags = workout.excludeTags
        .split(', ')
        .map((tag) => {
          return tag.trim()
        })
        .filter((tag) => tag.length > 0)
      const options = {
        numExercises: workout.numberOfExercises,
        repeatNum: workout.rounds,
        workTimeSeconds: workout.workTime,
        restTimeSeconds: workout.restTime,
        selectedTags: tags,
        excludeTags,
      }

      return {
        id,
        handle,
        title,
        description,
        options,
      }
    })
  })
}
