<template>
  <article class="card">
    <div class="card-layout">
      <section class="column-primary">
        <header class="compact-header">
          <span class="city-badge">{{ weather.cityName || selectedCity }}</span>
          <p class="description">
            {{ weather.description }}
          </p>
        </header>

        <div class="main-display">
          <WeatherIcon
            :icon-code="weather.icon"
            :description="weather.description"
          />
          <div class="temp-big">
            {{ Math.round(weather.temp) }}°C
          </div>
        </div>

        <div class="mini-grid">
          <div class="mini-item">
            <Thermometer class="icon blue" />
            <div class="mini-text">
              <span>Відчувається</span>
              <strong>{{ Math.round(weather.feelsLike) }}°</strong>
            </div>
          </div>
          <div class="mini-item">
            <Droplets class="icon blue-light" />
            <div class="mini-text">
              <span>Вологість</span>
              <strong>{{ weather.humidity }}%</strong>
            </div>
          </div>
          <div class="mini-item">
            <CloudRain class="icon cyan" />
            <div class="mini-text">
              <span>Мін/Макс</span>
              <strong>{{ weather.tempMin }}°/{{ weather.tempMax }}°</strong>
            </div>
          </div>
          <div
            class="mini-item"
            :class="getAqiClass(weather.airQuality?.aqi || 0)"
          >
            <Wind class="icon" />
            <div class="mini-text">
              <span>Повітря</span>
              <strong>{{ getAqiLabel(weather.airQuality?.aqi || 0) }} ({{
                weather.airQuality?.aqi
              }})</strong>
            </div>
          </div>
        </div>
      </section>

      <section
        v-if="weather.aiTips"
        class="column-ai"
      >
        <h3 class="ai-title">
          Аналітика
        </h3>

        <div class="temp-range-container">
          <div class="range-labels">
            <div class="label-item">
              <span class="val">❄️ {{ weather.aiTips.recordLow.temp }}°</span>
              <span class="year">{{ weather.aiTips.recordLow.year }}</span>
            </div>
            <div
              class="label-item current"
              :style="{ left: tempPosition + '%' }"
            >
              <span class="val">{{ Math.round(weather.temp) }}°</span>
              <span class="text">Зараз</span>
            </div>
            <div class="label-item">
              <span class="val">🔥 {{ weather.aiTips.recordHigh.temp }}°</span>
              <span class="year">{{ weather.aiTips.recordHigh.year }}</span>
            </div>
          </div>
          <div class="range-bar">
            <div
              class="avg-marker"
              :style="{ left: avgPosition + '%' }"
            />
            <div
              class="current-dot"
              :style="{ left: tempPosition + '%' }"
            />
          </div>
        </div>

        <div class="ai-info-grid">
          <div class="compact-box history">
            <header><History class="icon-xs" /> <strong>Факт</strong></header>
            <p>{{ weather.aiTips.history }}</p>
          </div>
          <div class="compact-box clothing">
            <header><Shirt class="icon-xs" /> <strong>Порада</strong></header>
            <p>{{ weather.aiTips.clothing }}</p>
          </div>
        </div>
      </section>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { Thermometer, Droplets, Wind, CloudRain, Shirt, History } from 'lucide-vue-next';
import type { DailyWeatherUI } from '@/types/weather';

const props = defineProps<{
  selectedCity: string
  weather: DailyWeatherUI
}>();

const getAqiClass = (aqi: number) => {
  const classes = ['aqi-unknown', 'aqi-good', 'aqi-fair', 'aqi-mod', 'aqi-poor', 'aqi-bad'];

  return classes[aqi] || 'aqi-unknown';
};

const getAqiLabel = (aqi: number) => {
  const labels = ['Немає', 'Відмінно', 'Задовільно', 'Помірно', 'Погано', 'Дуже погано'];

  return labels[aqi] || 'Немає';
};

const calcPos = (val: string | number) => {
  const min = parseFloat(props.weather.aiTips!.recordLow.temp as string);
  const max = parseFloat(props.weather.aiTips!.recordHigh.temp as string);
  const current = typeof val === 'string' ? parseFloat(val) : val;

  return Math.min(Math.max(((current - min) / (max - min)) * 100, 0), 100);
};

const tempPosition = computed(() => calcPos(props.weather.temp));
const avgPosition = computed(() => calcPos(props.weather.aiTips!.avgTemp));
</script>

<style scoped>
.card {
  max-width: 850px;
  width: 100%;
  background: rgb(255 255 255 / 80%);
  backdrop-filter: blur(12px);
  border-radius: 24px;
  padding: 24px;
  border: 1px solid rgb(255 255 255 / 30%);
  box-shadow: 0 10px 40px rgb(0 0 0 / 5%);
}

.card-layout {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 32px;
  align-items: start;
}

.main-display {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 8px 0;
  justify-content: center;
  flex-wrap: wrap;
}

.compact-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
  min-height: 32px;
}

.city-badge {
  background: #f1f5f9;
  padding: 4px 12px;
  border-radius: 8px;
  font-weight: 600;
  font-size: .85rem;
  color: #181a1d;
  display: inline-block;
  min-width: 80px;
  text-align: center;
  min-height: 1.5rem;
}

.description {
  color: #64748b;
  font-size: .9rem;
  margin: 0;
  text-transform: capitalize;
}

.temp-big {
  font-size: 2rem;
  font-weight: 800;
  color: #1e293b;
  letter-spacing: -2px;
  margin: 8px 0;
}

.mini-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}

.mini-item {
  display: flex;
  align-items: center;
  gap: 10px;
  background: white;
  padding: 10px;
  border-radius: 12px;
}

.mini-text span {
  display: block;
  font-size: .65rem;
  color: #94a3b8;
  text-transform: uppercase;
}

.mini-text strong {
  font-size: .9rem;
  color: #1e293b;
}

.column-ai {
  height: 100%;
}

.ai-title {
  font-size: .95rem;
  margin: 0 0 16px;
  color: #4f46e5;
}

.temp-range-container {
  margin: 20px 0 24px;
}

.range-labels {
  display: flex;
  justify-content: space-between;
  position: relative;
  height: 35px;
  margin-bottom: 8px;
}

.label-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: .7rem;
  color: #64748b;
}

.label-item.current {
  position: absolute;
  transform: translateX(-50%);
  bottom: 0;
}

.label-item.current .val {
  font-weight: 800;
  color: #1e293b;
  font-size: .85rem;
}

.range-bar {
  height: 6px;
  background: linear-gradient(to right, #3b82f6, #facc15, #ef4444);
  border-radius: 10px;
  position: relative;
}

.current-dot {
  width: 14px;
  height: 14px;
  background: white;
  border: 3px solid #1e293b;
  border-radius: 50%;
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  box-shadow: 0 2px 5px rgb(0 0 0 / 10%);
}

.avg-marker {
  width: 2px;
  height: 15px;
  background: #10b981;
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
}

.ai-info-grid {
  display: grid;
  gap: 12px;
}

.compact-box {
  padding: 12px;
  border-radius: 12px;
  font-size: .82rem;
  line-height: 1.4;
  border-left: 3px solid;
  overflow-y: auto;
}

.compact-box header {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 4px;
}

.history {
  background: rgb(245 158 11 / 5%);
  border-color: #f59e0b;
  color: #92400e;
}

.clothing {
  background: rgb(16 185 129 / 5%);
  border-color: #10b981;
  color: #065f46;
}

.icon {
  width: 18px;
  height: 18px;
}

.icon-xs {
  width: 14px;
  height: 14px;
}

.blue {
  color: #3b82f6;
}

.blue-light {
  color: #60a5fa;
}

.cyan {
  color: #06b6d4;
}

.aqi-good strong {
  color: #10b981;
}

.aqi-bad strong {
  color: #ef4444;
}

@media (min-width: 768px) {
  .column-ai {
    background: rgb(79 70 229 / 3%);
    padding: 16px;
    border-radius: 20px;
  }

  .main-display {
    justify-content: start;
  }

  .mini-grid {
    grid-template-columns: 1fr 1fr;
  }

  .temp-big {
    font-size: 4.5rem;
  }

  .compact-box {
    max-height: 240px;
  }
}

@media (width <= 768px) {
  .card-layout {
    grid-template-columns: 1fr;
  }
}
</style>
