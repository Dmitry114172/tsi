<script setup>
const config = useRuntimeConfig();

const apiBaseUrl = "http://localhost:1337/api";

const { data: serviceResponse, error } = await useFetch(`${apiBaseUrl}/services?populate=*`, {
  onResponseError: ({ response }) => {
    console.error('API Error for services:', response.status, response._data);
  }
});

const services = computed(() => {
  if (serviceResponse.value && serviceResponse.value.data) {
    return serviceResponse.value.data.map(service => {
      return {
        id: service.id,
        img: service.srv_img ? `http://localhost:1337${service.srv_img.url}` : null,
        title: service.srv_title,
        description: service.srv_descr
      };
    });
  }
  
  console.warn('Некорректный ответ от API. Используется пустой массив.');
  return [];
});

const activeCard = ref(null);

const setActiveCard = (index) => {
  activeCard.value = activeCard.value === index ? null : index;
};
</script>

<template>
  <section class="services services-container">
    <div class="services__header">
      <h2 class="services__title">Наши услуги</h2>
      <p class="services__description">
        Разработка сайтов, веб-приложений <br />
        и парсинг сайтов
      </p>
    </div>
    
    <div class="services__content" v-if="services.length > 0 && !error">
      <article
        class="card"
        v-for="(service, index) in services"
        :key="service.id"
        :class="{ 'card--active': activeCard === index }"
        @click="setActiveCard(index)"
        @mouseenter="activeCard = index"
        @mouseleave="activeCard = null"
        @focus="activeCard = index"
        @blur="activeCard = null"
        tabindex="0"
        role="button"
        :aria-expanded="activeCard === index"
        :aria-label="`${service.title}. Нажмите для подробной информации`"
      >
        <div class="card__top">
          <img
            v-if="service.img"
            :src="service.img"
            :alt="service.title"
            class="card__img"
            loading="lazy"
            width="516"
            height="344"
          />
          <div v-else class="card__img-placeholder">
            <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <rect x="3" y="3" width="18" height="18" rx="2" stroke-width="2"/>
              <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor"/>
              <path d="M21 15l-5-5L5 21" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <h3 class="card__title">{{ service.title }}</h3>
        </div>
        <div class="card__content">
          <p class="card__descr">{{ service.description }}</p>
        </div>
        <div class="card__arrow">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M6 9L12 15L18 9"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
        <div class="card__hover-effect"></div>
      </article>
    </div>
    
    <div v-else-if="error">
      <p>Ошибка при загрузке услуг. Попробуйте перезагрузить страницу.</p>
    </div>
    
    <div v-else>
      <p>Услуги не загружены. Попробуйте перезагрузить страницу.</p>
    </div>
  </section>
</template>

<style scoped>
.services {
  padding: 80px 0;
  min-height: 500px;
  margin-bottom: 100px;
}

.services-container {
  max-width: 1288px;
  margin: 0 auto;
  padding: 0 20px;
}

.services__header {
  margin: 0;
  padding: 0;
  display: flex;
  align-items: center;
  gap: 60px;
  margin-bottom: 60px;
}

.services__title {
  font-size: 48px;
  font-weight: 700;
  color: #333;

  line-height: 1.2;
}

.services__description {
  font-size: 18px;
  color: #666;
  line-height: 1.6;
  margin: 0;
}

.services__content {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
  align-items: start;
}

.card {
  border: 2px solid #e0e0e0;
  min-height: 250px;
  padding: 30px;
  border-radius: 20px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
  background: white;
  min-height: 200px;
  display: flex;
  flex-direction: column;
}

.card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #3980ff, #ff6b35);
  transform: scaleX(0);
  transition: transform 0.3s ease;
}

.card--active {
  border-color: #3980ff;
  box-shadow: 0 8px 30px rgba(57, 128, 255, 0.2);
  min-height: 300px;
  transform: translateY(-10px);
}

.card--active::before {
  transform: scaleX(1);
}

.card__top {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 20px;
  transition: all 0.3s ease;
  z-index: 2;
}

.card--active .card__top {
  flex-direction: row;
  text-align: left;
  gap: 15px;
  margin-bottom: 20px;
}

.card__img {
  width: 100%;
  height:  100px;
  object-fit: contain;
  transition: all 0.3s ease;
  flex-shrink: 0;
}

.card--active .card__img {
  height: 50px;
  width: 50px;
}

.card__title {
  font-size: 20px;
  font-weight: 700;
  color: #333;
  margin: 0;
  line-height: 1.3;
  transition: all 0.3s ease;
}

.card--active .card__title {
  font-size: 18px;
}

.card__content {
  overflow: hidden;
  transition: all 0.3s ease;
  max-height: 0;
  opacity: 0;
  transform: translateY(-10px);
}

.card--active .card__content {
  max-height: 200px;
  opacity: 1;
  transform: translateY(0);
}

.card__descr {
  font-size: 16px;
  color: #666;
  line-height: 1.6;
  margin: 0;
}

.card__arrow {
  position: absolute;
  bottom: 15px;
  left: 50%;
  bottom: 0;

  color: #3980ff;
  transition: all 0.3s ease;
  animation: bounce1 2s infinite;
  transform: translateX(-50%) rotate(0deg);
}

.card--active .card__arrow {
  animation: bounce 2s infinite;
  transform: translateX(-50%) rotate(180deg);
}
@keyframes bounce1 {
  0%,
  20%,
  50%,
  80%,
  100% {
    transform: translateX(-50%) rotate(0deg) translateY(0);
  }
  40% {
    transform: translateX(-50%) rotate(0deg) translateY(-5px);
  }
  60% {
    transform: translateX(-50%) rotate(0deg) translateY(-3px);
  }
}
@keyframes bounce {
  0%,
  20%,
  50%,
  80%,
  100% {
    transform: translateX(-50%) rotate(180deg) translateY(0);
  }
  40% {
    transform: translateX(-50%) rotate(180deg) translateY(-5px);
  }
  60% {
    transform: translateX(-50%) rotate(180deg) translateY(-3px);
  }
}

.card__hover-effect {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(57, 128, 255, 0.05),
    transparent
  );
  transition: left 0.6s ease;
}

.card--active .card__hover-effect {
  left: 100%;
}

/* Фокус для доступности */
.card:focus {
  outline: none;
  border-color: #3980ff;
  box-shadow: 0 0 0 3px rgba(57, 128, 255, 0.1);
}

/* Адаптив для планшетов */
@media (max-width: 992px) {
  .services__content {
    grid-template-columns: repeat(2, 1fr);
    gap: 25px;
    margin-bottom: 80px;
  }

  .services__header {
    flex-direction: column;
    gap: 30px;
    text-align: center;
  }

  .services__title {
    font-size: 36px;
  }
}

/* Адаптив для мобильных */
@media (max-width: 556px) {
  .services {
    padding: 60px 0;
  }

  .services__content {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .services__title {
    font-size: 32px;
  }

  .services__description {
    font-size: 16px;
  }

  .card {
    padding: 25px;
    
  }

 

  /* .card__top {
    flex-direction: row;
    text-align: left;
    gap: 15px;
  } */

  .card__img {
    height: 50px;
    width: 50px;
  }

  .card__title {
    font-size: 18px;
    flex: 1;
  }

  /* .card__content {
    max-height: none;
    opacity: 1;
    transform: none;
  } */

  .card__descr {
    margin-top: 15px;
    font-size: 14px;
  }

  
}

/* Адаптив для маленьких мобильных */
@media (max-width: 480px) {
  .services {
    padding: 40px 0;
  }

  .services-container {
    padding: 0 15px;
  }

  .services__title {
    font-size: 28px;
  }

  .services__description {
    font-size: 14px;
  }

  .card {
    padding: 20px;
  }

  .card__img {
    height: 40px;
    width: 40px;
  }

  .card__title {
    font-size: 16px;
  }

  .card__descr {
    font-size: 13px;
  }
}
</style>