<template>
  <div class="p-6">
    <RatingSize v-model="score1" size="sm" />
    <RatingSize v-model="score2" size="lg" :stars="10" class="ml-4" />
    <RatingSize v-model="score3" size="mega" class="ml-4" />
  </div>
</template>

<script>
import RatingSize from '../src/components/RatingSize.vue'

export default {
  components: { RatingSize },
  data() {
    return { score1: 3, score2: 7, score3: 4 }
  }
}
</script>
