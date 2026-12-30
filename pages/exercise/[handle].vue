<template>
  <div>
    <section class="section">
      <div class="container">
        <div class="columns">
          <div class="column is-half" v-if="exercise">
            <h1 class="title is-1">{{ exercise.name }}</h1>
            <div class="exercise">
              <div class="tags">
                <span
                  v-for="(tag, index) in exercise.tags"
                  :key="index"
                  class="tag is-info"
                >{{ tag }}</span>
              </div>
              <div class="content" v-html="mdDescription(exercise)" />
            </div>
            <nuxt-link to="/exercises">View All Exercises</nuxt-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { mapState } from 'vuex'

export default {
  computed: {
    ...mapState('workout', ['allExercises']),
    exercise() {
      const { handle } = this.$route.params

      return this.allExercises.find(exercise => handle === exercise.handle)
    }
  },
  methods: {
    mdDescription(exercise) {
      if (exercise && exercise.description) {
        return this.$md(exercise.description)
      }

      return ''
    }
  }
}
</script>

<style lang="scss" scoped>
@import '~/assets/styles/variables';

// .field.has-addons .button {

// }

.button.is-info.is-active {
  background: #92cde2;
}

.exercise {
  margin-bottom: 2rem;
  padding-bottom: 2rem;
  border-bottom: 2px solid $grey-darker;
}
</style>
