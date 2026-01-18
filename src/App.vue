<template>
  <WeatherBackground :icon-code="currentIcon" />

  <header class="header">
    <div class="header-content">
      <span class="logo-emoji">🌦</span>
      <h1>EcoWatch</h1>
    </div>
  </header>

  <main class="main">
    <HomeView @weather-updated="updateBackground" />
  </main>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const currentIcon = ref('');

function updateBackground(icon: string) {
  currentIcon.value = icon;
}
</script>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  padding: 0;
  font-family:
    Inter,
    -apple-system,
    sans-serif;
  background-color: #0f172a;
  color: #0f172a;
  -webkit-font-smoothing: antialiased;
  min-height: 100vh;
}

[data-v-app] {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  position: relative;
}

.header {
  padding-top: 30px;
  text-align: center;
  z-index: 10;
}

.header-content {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  background: rgb(255 255 255 / 40%);
  padding: 8px 20px;
  border-radius: 50px;
  backdrop-filter: blur(10px);
}

.logo-emoji {
  font-size: 1.8rem;
}

.header h1 {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 800;
  letter-spacing: -.025em;
  color: #1e293b;
}

.main {
  flex: 1;
  padding: 20px 24px 60px;
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 10;
}

.main :deep(.card),
.main :deep(.skeleton-card),
.main :deep(.error-wrapper) {
  backdrop-filter: blur(16px) saturate(180%) !important;
  background: rgb(255 255 255 / 60%) !important;
  border: 1px solid rgb(255 255 255 / 40%) !important;
  box-shadow: 0 20px 40px rgb(0 0 0 / 10%) !important;
}
</style>
