import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import createStore from '~/store'

let store

beforeEach(() => {
  vi.useFakeTimers()
  store = createStore()
  store.$sounds = { playRoundStart: vi.fn(), playComplete: vi.fn() }
  store.commit('workout/setAllExercises', [
    { name: 'Burpees', tags: ['arms', 'legs'] },
    { name: 'Plank', tags: ['core'] },
    { name: 'Wall Sit', tags: ['legs'] },
  ])
})

afterEach(() => vi.useRealTimers())

test('filters exercises by included and excluded tags', () => {
  store.commit('workout/addSelectedTag', 'legs')
  store.commit('workout/addExcludeTag', 'arms')
  store.dispatch('workout/selectExercises')

  expect(store.state.workout.exercises.map(({ name }) => name)).toEqual([
    'Wall Sit',
  ])
  expect(store.state.workout.numExercises).toBe(1)
})

test('runs a timed workout from countdown to complete', () => {
  store.dispatch('workout/presetWorkout', {
    numExercises: 2,
    repeatNum: 2,
    workTimeSeconds: 5,
    restTimeSeconds: 3,
  })
  store.dispatch('workout/startWorkout')
  expect(store.state.workout.state).toBe('countdown')

  vi.advanceTimersByTime(11 * 1000)
  expect(store.state.workout.state).toBe('work')
  expect(store.state.workout.timer).toBe(5)

  vi.advanceTimersByTime(6 * 1000)
  expect(store.state.workout.state).toBe('rest')

  vi.advanceTimersByTime(60 * 1000)
  expect(store.state.workout.state).toBe('complete')
  expect(store.$sounds.playRoundStart).toHaveBeenCalledTimes(7)
  expect(store.$sounds.playComplete).toHaveBeenCalledTimes(1)
})
