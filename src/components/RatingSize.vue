<template>
  <div class="rating-wrapper">
    <Rating
      v-model="internalValue"
      :class="sizeClass"
      :stars="stars"
      :readonly="readonly"
      :disabled="disabled"
      @change="onChange"
    />
  </div>
</template>

<script>
import Rating from 'primevue/rating'

export default {
  name: 'RatingSize',
  components: { Rating },
  props: {
    modelValue: { type: Number, default: 0 },
    /** Tamaños disponibles; enfoque minimal para “solo agrandar íconos” */
    size: {
      type: String,
      default: 'md',
      validator: v => ['xs','sm','md','lg','xl','jumbo','mega'].includes(v)
    },
    /** Cantidad de estrellas (opcional) */
    stars: { type: Number, default: 5 },
    readonly: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
  },
  emits: ['update:modelValue','change'],
  computed: {
    internalValue: {
      get() { return this.modelValue },
      set(v) { this.$emit('update:modelValue', v) }
    },
    sizeClass() {
      return `rating-${this.size}`
    }
  },
  methods: {
    onChange(v) { this.$emit('change', v) }
  }
}
</script>

<style scoped>
/* Base mínima: solo escalado de iconos y mejor área clickeable */
.rating-wrapper :deep(.p-rating) {
  display: inline-flex;
  align-items: center;
  gap: var(--rating-gap, 0.375rem);
}

.rating-wrapper :deep(.p-rating-icon) {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: var(--rating-icon-size, 1.5rem); 
  min-width: var(--rating-click-area, 36px);
  min-height: var(--rating-click-area, 36px);
  transition: transform .15s ease;
  border-radius: 4px;
}

/* Desactivar hover en readonly/disabled */
.rating-wrapper :deep(.p-rating.p-readonly .p-rating-icon),
.rating-wrapper :deep(.p-rating.p-disabled .p-rating-icon) {
  cursor: default;
}

/*
  Tamaños predefinidos
 */

/* XS ~16px */
.rating-wrapper :deep(.rating-xs) {
  --rating-icon-size: 1rem;      /* 16px  */
  --rating-click-area: 20px;
  --rating-gap: 0.25rem;         /* 4px   */
}

/* SM ~20px */
.rating-wrapper :deep(.rating-sm) {
  --rating-icon-size: 1.25rem;   /* 20px  */
  --rating-click-area: 28px;
  --rating-gap: 0.25rem;
}

/* MD ~24px (default visual) */
.rating-wrapper :deep(.rating-md) {
  --rating-icon-size: 1.5rem;    /* 24px  */
  --rating-click-area: 36px;
  --rating-gap: 0.375rem;
}

/* LG ~32px */
.rating-wrapper :deep(.rating-lg) {
  --rating-icon-size: 2rem;      /* 32px  */
  --rating-click-area: 44px;
  --rating-gap: 0.5rem;
}

/* XL ~40px */
.rating-wrapper :deep(.rating-xl) {
  --rating-icon-size: 2.5rem;    /* 40px  */
  --rating-click-area: 52px;
  --rating-gap: 0.625rem;
}

/* JUMBO ~48px */
.rating-wrapper :deep(.rating-jumbo) {
  --rating-icon-size: 3rem;      /* 48px  */
  --rating-click-area: 60px;
  --rating-gap: 0.75rem;
}

/* MEGA ~60px */
.rating-wrapper :deep(.rating-mega) {
  --rating-icon-size: 3.75rem;   /* 60px  */
  --rating-click-area: 72px;
  --rating-gap: 1rem;
}
</style>
