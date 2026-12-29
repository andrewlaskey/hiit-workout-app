<template>
  <div>
    <symbol-defs />
    <global-header />
    <slot />
    <global-footer />
    <sounds />
  </div>
</template>

<script>
import SymbolDefs from '~/components/SymbolDefs.vue'
import Sounds from '~/components/Sounds.vue'
import GlobalHeader from '~/components/GlobalHeader.vue'
import GlobalFooter from '~/components/GlobalFooter.vue'

export default {
  components: {
    GlobalFooter,
    GlobalHeader,
    SymbolDefs,
    Sounds
  }
}
</script>
