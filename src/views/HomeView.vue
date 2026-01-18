<template>
  <div class="container">
    <div class="controls-row">
      <CitySelector
        @select="onCitySelect"
        class="flex-grow"
      />

      <button
        @click="getLocation"
        class="geo-btn"
        :disabled="loading || isGeoLoading"
        title="Визначити за геолокацією"
      >
        <MapPin
          v-if="!isGeoLoading"
          class="icon-sm"
        />
        <span
          v-else
          class="mini-spinner"
        />
      </button>
    </div>

    <div
      v-if="loading"
      class="loading-state"
    >
      <div class="loader-info">
        <div class="spinner" />
        <p>EcoWatch аналізує метеодані та AI-прогнози...</p>
      </div>
      <div class="skeleton-card">
        <div class="skeleton-left">
          <div class="pulse circle" />
          <div class="pulse title" />
        </div>
        <div class="skeleton-right">
          <div
            class="pulse line"
            v-for="n in 3"
            :key="n"
          />
        </div>
      </div>
    </div>

    <div
      v-else-if="error"
      class="error-wrapper"
    >
      <div class="error-content">
        <span class="error-icon">⚠️</span>
        <h3>Помилка завантаження</h3>
        <p>{{ error }}</p>
        <button
          @click="error = null"
          class="retry-btn"
        >
          Спробувати знову
        </button>
      </div>
    </div>

    <WeatherCard
      v-else-if="weather"
      :selected-city="weather.name || selectedCity || ''"
      :weather="weather"
    />

    <div
      v-else
      class="empty-state"
    >
      <div class="empty-icon">
        🌍
      </div>
      <p>Оберіть місто або скористайтеся геолокацією для отримання екологічного звіту</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { useWeather } from '@/composables/useWeather';
import { MapPin } from 'lucide-vue-next';
import WeatherCard from '@/components/WeatherCard.vue';
import CitySelector from '@/components/CitySelector.vue';

const emit = defineEmits(['weather-updated']);
const { weather, loading, error, load } = useWeather();

const selectedCity = ref<string | null>(null);
const isGeoLoading = ref(false);

watch(weather, (newWeather) => {
  if (newWeather?.icon) {
    emit('weather-updated', newWeather.icon);
  }
});

function onCitySelect(city: string) {
  selectedCity.value = city;
  load(city);
}

function getLocation() {
  if (!navigator.geolocation) {
    error.value = 'Ваш браузер не підтримує геолокацію';

    return;
  }

  isGeoLoading.value = true;

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const coords = {
        lat: position.coords.latitude,
        lon: position.coords.longitude,
      };

      await load(coords);
      isGeoLoading.value = false;
    },
    (err) => {
      let msg = 'Доступ до геолокації відхилено';

      if (err.code === err.TIMEOUT) {
        msg = 'Час очікування геолокації вичерпано';
      }
      error.value = msg;
      isGeoLoading.value = false;
    },
    { enableHighAccuracy: true, timeout: 7000 }
  );
}
</script>

<style scoped>
.container {
  max-width: 900px;
  width: 100%;
  margin: 0 auto;
  padding: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.controls-row {
  display: flex;
  gap: 12px;
  width: 100%;
  max-width: 600px;
  margin: 0 auto 8px;
}

@media (min-width: 768px) {
  .controls-row {
    margin-top: 20px;
    margin-bottom: 52px;
  }
}

.flex-grow {
  flex: 1;
}

.geo-btn {
  background: white;
  border: 1px solid rgb(0 0 0 / 5%);
  border-radius: 12px;
  padding: 0 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all .2s cubic-bezier(.4, 0, .2, 1);
  box-shadow: 0 4px 12px rgb(0 0 0 / 3%);
}

.geo-btn:hover:not(:disabled) {
  background: #f8fafc;
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgb(99 102 241 / 10%);
}

.geo-btn:disabled {
  opacity: .6;
  cursor: not-allowed;
}

.icon-sm {
  width: 20px;
  height: 20px;
  color: #6366f1;
}

.loading-state {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
}

.skeleton-card {
  width: 100%;
  max-width: 850px;
  height: 280px;
  background: rgb(255 255 255 / 60%);
  border-radius: 24px;
  padding: 32px;
  display: flex;
  gap: 40px;
}

.skeleton-left {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: center;
}

.skeleton-right {
  flex: 1.2;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.pulse {
  background: linear-gradient(90deg, #f0f3f8 25%, #e2e8f0 50%, #f0f3f8 75%);
  background-size: 200% 100%;
  animation: pulse-bg 1.5s infinite;
  border-radius: 12px;
}

.circle {
  width: 100px;
  height: 100px;
  border-radius: 50%;
}

.title {
  width: 60%;
  height: 32px;
}

.line {
  width: 100%;
  height: 40px;
}

@keyframes pulse-bg {
  0% {
    background-position: 200% 0;
  }

  100% {
    background-position: -200% 0;
  }
}

.loader-info {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #64748b;
  font-size: .95rem;
}

.spinner {
  width: 24px;
  height: 24px;
  border: 3px solid rgb(99 102 241 / 10%);
  border-left-color: #6366f1;
  border-radius: 50%;
  animation: spin .8s linear infinite;
}

.error-wrapper {
  background: white;
  border-radius: 24px;
  padding: 40px;
  box-shadow: 0 10px 30px rgb(239 68 68 / 5%);
  text-align: center;
  max-width: 450px;
  border: 1px solid rgb(239 68 68 / 10%);
}

.error-icon {
  font-size: 3rem;
  display: block;
  margin-bottom: 16px;
}

.retry-btn {
  margin-top: 24px;
  background: #6366f1;
  color: white;
  border: none;
  padding: 12px 28px;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: background .2s;
}

.retry-btn:hover {
  background: #4f46e5;
}

.empty-state {
  margin-top: 60px;
  text-align: center;
  color: #555c65;
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: 16px;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.mini-spinner {
  width: 18px;
  height: 18px;
  border: 2px solid rgb(99 102 241 / 20%);
  border-left-color: #6366f1;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}
</style>
