<template>
  <div
    class="weather-bg"
    :class="bgClass"
  >
    <div
      v-if="isSnowy"
      class="particles snow"
    >
      <div
        v-for="n in 50"
        :key="n"
        class="snowflake"
        :style="{
          left: Math.random() * 100 + '%',
          animationDelay: Math.random() * 5 + 's',
          animationDuration: 5 + Math.random() * 5 + 's',
        }"
      />
    </div>

    <div
      v-if="isRainy"
      class="particles rain"
    >
      <div
        v-for="n in 60"
        :key="n"
        class="drop"
        :style="{
          left: Math.random() * 100 + '%',
          animationDelay: Math.random() * 1 + 's',
        }"
      />
    </div>

    <div
      v-if="isSunny"
      class="sun-glow"
    />

    <div
      v-if="isMisty"
      class="mist-overlay"
    />

    <div class="vignette" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{ iconCode: string }>();

const bgClass = computed(() => {
  if (!props.iconCode) {
    return 'default-sky';
  }

  const code = props.iconCode.slice(0, 2);

  const map: Record<string, string> = {
    '01': 'sunny-sky',
    '02': 'cloudy-sky',
    '03': 'cloudy-sky',
    '04': 'overcast-sky',
    '09': 'rainy-sky',
    10: 'rainy-sky',
    11: 'storm-sky',
    13: 'snowy-sky',
    50: 'misty-sky',
  };

  return map[code] || 'default-sky';
});

const isRainy = computed(() => /09|10|11/.test(props.iconCode));
const isSnowy = computed(() => props.iconCode?.includes('13'));
const isSunny = computed(() => props.iconCode?.includes('01'));
const isMisty = computed(() => props.iconCode?.includes('50'));
</script>

<style scoped>
.weather-bg {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: -1;

  /* transition: all 2s ease-in-out; */
  overflow: hidden;
}

.default-sky {
  background: linear-gradient(to bottom, #f8fafc, #e2e8f0);
}

.sunny-sky {
  background: linear-gradient(to bottom, #4facfe 0%, #00f2fe 100%);
}

.cloudy-sky {
  background: linear-gradient(to bottom, #89f7fe 0%, #66a6ff 100%);
}

.overcast-sky {
  background: linear-gradient(to bottom, #757f9a 0%, #d7dde8 100%);
}

.rainy-sky {
  background: linear-gradient(to bottom, #203a43 0%, #2c5364 100%);
}

.snowy-sky {
  background: linear-gradient(to bottom, #96989d 0%, #eef1f5 100%);
}

.storm-sky {
  background: linear-gradient(to bottom, #0f2027 0%, #203a43 100%);
}

.snow .snowflake {
  position: absolute;
  width: 6px;
  height: 6px;
  background: white;
  border-radius: 50%;
  top: -10px;
  opacity: .8;
  filter: blur(1px);
  animation: snow-fall linear infinite;
  box-shadow: 0 0 5px rgb(255 255 255 / 80%);
  border: .5px solid rgb(0 0 0 / 5%);
}

@keyframes snow-fall {
  0% {
    transform: translateY(-10vh) translateX(0);
  }

  100% {
    transform: translateY(110vh) translateX(50px);
  }
}

.rain .drop {
  position: absolute;
  width: 2px;
  height: 25px;
  background: rgb(255 255 255 / 40%);
  top: -30px;
  animation: rain-fall .7s linear infinite;
}

@keyframes rain-fall {
  to {
    transform: translateY(110vh);
  }
}

.sun-glow {
  position: absolute;
  top: -10%;
  right: -10%;
  width: 70vw;
  height: 70vw;
  background: radial-gradient(circle, rgb(255 255 255 / 50%) 0%, transparent 70%);
  animation: pulse 6s infinite ease-in-out;
}

@keyframes pulse {
  0%,
  100% {
    transform: scale(1);
    opacity: .4;
  }

  50% {
    transform: scale(1.1);
    opacity: .7;
  }
}

.mist-overlay {
  position: absolute;
  width: 200%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgb(255 255 255 / 20%), transparent);
  animation: drift 20s linear infinite;
}

@keyframes drift {
  from {
    transform: translateX(-50%);
  }

  to {
    transform: translateX(0);
  }
}

.vignette {
  position: absolute;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle, transparent 40%, rgb(0 0 0 / 10%) 100%);
}

.snowflake:nth-child(n) {
  left: calc(var(--n, 1) * 2%);
  animation-duration: calc(5s + var(--n, 1) * .2s);
  animation-delay: calc(var(--n, 1) * -.5s);
}

.drop:nth-child(n) {
  left: calc(var(--n, 1) * 1.6%);
  animation-delay: calc(var(--n, 1) * -.1s);
}
</style>
