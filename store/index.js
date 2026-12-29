import { createStore } from 'vuex'
import * as menu from './menu'
import * as workout from './workout'
import * as workouts from './workouts'

export default () => createStore({ modules: { menu, workout, workouts } })
