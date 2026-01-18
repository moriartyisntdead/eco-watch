<template>
  <div class="weather-icon-box">
    <img
      v-if="iconUrl"
      :src="iconUrl"
      :alt="description"
    >
    <span
      v-else
      class="fallback-emoji"
    >☁️</span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  iconCode?: string
  description?: string
}>();

const iconUrl = computed(() => {
  if (!props.iconCode) {
    return null;
  }

  const code = props.iconCode.replace('n', 'd');

  const map: Record<string, string> = {
    '01d': 'clear-day',
    '02d': 'partly-cloudy-day',
    '03d': 'cloudy',
    '04d': 'overcast',
    '09d': 'rain',
    '10d': 'partly-cloudy-day-rain',
    '11d': 'thunderstorms',
    '13d': 'snow',
    '50d': 'mist',
  };

  const fileName = map[code] || 'not-available';

  return `https://raw.githubusercontent.com/basmilius/weather-icons/master/production/fill/all/${fileName}.svg`;
});
</script>

<style scoped>
.weather-icon-box {
  width: 100px;
  height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: -10px;
}

.weather-icon-box img {
  width: 100%;
  height: 100%;
  filter: drop-shadow(0 8px 15px rgb(0 0 0 / 10%));
}

.fallback-emoji {
  font-size: 2.5rem;
}
</style>
