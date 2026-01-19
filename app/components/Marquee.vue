<script setup>

const apiBaseUrl = "http://localhost:1337/api";

const { data: marqueeResponse } = await useFetch(`${apiBaseUrl}/marquees`);

const marqueeItems = computed(() => {
  const response = marqueeResponse.value;
  
  if (response && Array.isArray(response.data)) {
    return response.data;
  }
  
  console.warn('Некорректный ответ от API marquee:', response);
  return [];
});
</script>

<template>
  <div class="marquee">
    <div class="marquee__content">
      <div class="marquee__item" v-for="(item, id) in marqueeItems" :key="id">
        <span class="marquee__text">{{ item.marquee_text }}</span>
        <span class="marquee__dot">•</span>
      </div>
      <!-- Дублируем для бесшовной анимации -->
      <div class="marquee__item" v-for="(item, id) in marqueeItems" :key="id + 'copy'">
        <span class="marquee__text">{{ item.marquee_text }}</span>
        <span class="marquee__dot">•</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.marquee {
  width: 100%;
  overflow: hidden;
  background: rgba(255, 107, 53, 0.1);
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  position: relative;
}

.marquee__content {
  display: flex;
  align-items: center;
  animation: marquee 30s linear infinite;
  white-space: nowrap;
  padding: 15px 0;
}

.marquee__item {
  display: flex;
  align-items: center;
  flex-shrink: 0;
}

.marquee__text {
  font-size: 18px;
  font-weight: 600;
  color: white;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.marquee__dot {
  color: rgba(255, 255, 255, 0.5);
  margin: 0 20px;
  font-size: 20px;
}

@keyframes marquee {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

/* Пауза при наведении */
.marquee:hover .marquee__content {
  animation-play-state: paused;
}

/* Адаптив */
@media (max-width: 768px) {
  .marquee__text {
    font-size: 16px;
  }
  
  .marquee__dot {
    margin: 0 15px;
  }
}

@media (max-width: 480px) {
  .marquee__text {
    font-size: 14px;
  }
  
  .marquee__dot {
    margin: 0 10px;
  }
  
  .marquee__content {
    padding: 12px 0;
  }
}
</style>