<template>
  <div class="wrapper">
    <input
      v-model="city"
      type="text"
      placeholder="Введіть місто..."
      class="input"
    >
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';

const emit = defineEmits<{
  (e: 'select', city: string): void
}>();

const city = ref('');
let timeoutId: number | undefined;

watch(city, (value) => {
  if (timeoutId) {
    clearTimeout(timeoutId);
  }

  timeoutId = window.setTimeout(() => {
    if (value.trim().length >= 2) {
      emit('select', value.trim());
    }
  }, 600);
});
</script>

<style scoped>
.wrapper {
  max-width: 650px;
  width: 95%;
}

.input {
  width: 100%;
  padding: 12px 14px;
  font-size: 16px;
  border-radius: 12px;
  border: 1px solid #d0d7e2;
  outline: none;
  transition:
    border-color .2s,
    box-shadow .2s;
}

.input:focus {
  border-color: #5c9ded;
  box-shadow: 0 0 0 3px rgb(92 157 237 / 20%);
}
</style>
