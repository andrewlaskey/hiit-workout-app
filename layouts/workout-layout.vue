<template>
  <div>
    <symbol-defs />
    <global-header />
    <slot />
    <sounds />
  </div>
</template>

<script>
import SymbolDefs from '~/components/SymbolDefs.vue'
import Sounds from '~/components/Sounds.vue'
import GlobalHeader from '~/components/GlobalHeader.vue'

export default {
  components: {
    GlobalHeader,
    SymbolDefs,
    Sounds
  }
}
</script>
