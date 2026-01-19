<script setup>
const showPopup = ref(false);
const popupType = ref("landing");
const apiBaseUrl = "http://localhost:1337/api";
const apiBaseUrlImg = "http://localhost:1337";
const openPopup = (type) => {
  popupType.value = type;
  showPopup.value = true;
};

const closePopup = () => {
  showPopup.value = false;
};

// Получаем данные иконок из Strapi
const { data: iconsResponse } = await useFetch(
  `${apiBaseUrl}/hero-icons?populate=*`
);

// Получаем данные hero из Strapi
const { data: heroResponse } = await useFetch(
  `${apiBaseUrl}/heroes?populate=*`
);

// Обрабатываем иконки
const icons = computed(() => {
  if (!iconsResponse.value || 
      !iconsResponse.value.data || 
      iconsResponse.value.data.length === 0) {
    return [];
  }
  
  // Ваш Strapi возвращает данные в корне объекта, без attributes
  return iconsResponse.value.data.map(item => ({
    id: item.id,
    description: item.icon_descr,
    icon_url: item.hero_icon?.url
  }));
});

// Обрабатываем hero данные
const hero = computed(() => {
  if (!heroResponse.value || 
      !heroResponse.value.data || 
      heroResponse.value.data.length === 0) {
    return {
      title: '',
      descr: '',
      hero_img: null,
      backgraund_img: null
    };
  }
  
  const heroData = heroResponse.value.data[0];
  
  return {
    title: heroData.title || '',
    descr: heroData.descr || '',
    hero_img: heroData.hero_img?.url,
    backgraund_img: heroData.backgraund_img?.url
  };
});

// Для отладки можно добавить
onMounted(() => {
  console.log('Hero data:', hero.value);
  console.log('Icons data:', icons.value);
});
</script>

<template>
  <section class="hero">
    <div class="hero__container">
     
      
      <div class="hero__left">
        <h1 class="hero-title">
          {{ hero.title }}
        </h1>
        <p class="hero__descr">{{ hero.descr }}</p>
        
        <ul class="hero__list list-reset">
          <li 
            v-for="iconItem in icons" 
            :key="iconItem.id" 
            class="hero__item"
          >
            <!-- Показываем иконку только если есть URL -->
            <img
              v-if="iconItem.icon_url"
              :src="`${apiBaseUrlImg}${iconItem.icon_url}`"
              :alt="iconItem.description"
              class="hero-lead__img"
              loading="lazy"
            />
            <p class="hero-lead__descr">
              {{ iconItem.description }}
            </p>
          </li>
        </ul>

        <div class="buttons">
          <button class="btn" @click="openPopup('landing')">
            Оставить заявку
          </button>
          <button class="btn" @click="openPopup('consultation')">
            Онлайн-консультация
          </button>
        </div>
      </div>

      <div class="hero__right">
        <!-- Показываем изображение hero только если оно есть -->
        <img
          v-if="hero.hero_img"
          :src="`${apiBaseUrlImg}${hero.hero_img}`"
          class="hero__right-img"
          :alt="hero.title"
          loading="lazy"
        />
      </div>
    </div>

    <div class="hero__marquee">
      <Marquee />
    </div>

    <Popup v-if="showPopup" :type="popupType" @close="closePopup" />
  </section>
</template>



<style scoped>
.hero {
  padding-top: 80px ;
  border-radius: 20px;
  max-width: 1733px;
  margin: 0 15px ;
  margin: 0 auto;
  
  min-height: 800px;
  background: #3980ff;
  background-image: url(/img/hero-back.webp);
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  

  overflow: hidden;
  display: flex;
  flex-direction: column;
  margin-bottom: 80px;
  box-shadow: 0 4px 4px 0 rgba(0, 0, 0, 0.25), 0 4px 4px 0 rgba(0, 0, 0, 0.25);
}

.hero__container {
  
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  padding-left: 80px;
  overflow: hidden;
  align-items: center;
  
}

.hero__left {
  display: flex;
  flex-direction: column;
  justify-content: center;
  
}

.hero-title {
 
  font-size: clamp(32px, 4vw, 48px);
  font-weight: 700;
  color: white;
  margin-bottom: 40px;
  line-height: 1.2;
}
.hero__descr {
  font-size: clamp(16px, 4vw, 32px);
  font-weight: 400;
  color: white;
  margin-bottom: 40px;
  line-height: 1.2;
}
.hero__list {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin: 0;
  padding: 0;
}

.hero__item {
  display: flex;
  align-items: center;
  gap: 15px;
  color: white;
}

.hero-lead__img {
  width: 24px;
  height: 24px;
  flex-shrink: 0;
}

.hero-lead__descr {
  font-size: clamp(16px, 2vw, 18px);
  margin: 0;
  line-height: 1.4;
  text-align: left;
}

.span {
  color: #ff6b35;
  font-weight: 700;
}

.buttons {
  display: flex;
  gap: 20px;
  margin-top: 40px;
  flex-wrap: wrap;
}

.btn {
  padding: 15px 30px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
  flex-shrink: 0;
}

.btn:first-child {
  background: #ff6b35;
  color: white;
}

.btn:last-child {
  background: #0c4ab3;
  color: white;
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}



.hero__right {
  display: flex;
  align-items: center;
  justify-content: center;
  
}

.hero__right-img {
  
  width: 100%;
  max-width: 600px;
  
  object-fit: contain;
}
.hero__right-img1 {
  position: absolute;
  width: 100%;
  max-width: 100px;
  z-index: 1;
  left: 0;
  top: -20px;
  object-fit: contain;
}
.hero__right-img2 {
  position: absolute;
  width: 100%;
  max-width: 100px;
  z-index: 1;
  right: 0;
  top: 2%;
  object-fit: contain;
}
.hero__right-img3 {
  position: absolute;
  width: 100%;
  max-width: 100px;
  z-index: 1;
  left: 50%;
  bottom:  0;
  object-fit: contain;
}
/* Контейнер для бегущей строки */
.hero__marquee {
  width: 100%;
  margin-top: auto;
  min-height: 50px; /* Гарантированная высота для видимости */
  display: flex;
  align-items: center;
}

/* Адаптив для планшетов */
@media (max-width: 992px) {
  .hero__container {
    grid-template-columns: 1fr;
    padding: 0 30px;
    gap: 30px;
  }

  .hero {
    min-height: auto;
  }

  .hero__right-img {
    max-width: 400px;
  }

  .buttons {
    justify-content: center;
  }

  .hero__item {
    justify-content: flex-start; /* Иконки слева, текст справа */
  }

  .hero-lead__descr {
    text-align: left;
  }
}

/* Адаптив для мобильных */
@media (max-width: 768px) {
  .hero__container {
    padding: 0 20px;
    gap: 30px;
  }

  .hero {
    padding: 40px 0 0 0;
    min-height: 600px; /* Уменьшил минимальную высоту для мобильных */
  }

  .hero-title {
    margin-bottom: 30px;
    text-align: center;
  }

  .buttons {
    flex-direction: column;
    align-items: center;
  }

  .btn {
    width: 100%;
    max-width: 300px;
  }

  .hero__item {
    flex-direction: row; /* Сохраняем иконки слева, текст справа */
    text-align: left;
    gap: 15px;
    justify-content: flex-start;
  }

  .hero__marquee {
    min-height: 50px; /* Меньшая высота для мобильных */
  }
}

/* Адаптив для маленьких мобильных */
@media (max-width: 556px) {
  .hero__container {
    padding: 0 15px;
  }

  .hero {
    padding: 30px 0 0 0;
    min-height: 500px; /* Еще меньше для очень маленьких экранов */
  }
  .hero__left {
    margin-bottom: 20px;
  }
  .hero-title {
    font-size: 24px;
    margin-bottom: 25px;
  }

  .hero-lead__descr {
    font-size: 14px;
  }

  .buttons {
    gap: 15px;
  }

  .btn {
    padding: 12px 20px;
    font-size: 14px;
  }

  .hero__item {
    gap: 12px;
  }

  .hero-lead__img {
    width: 20px;
    height: 20px;
  }
  .hero__right {
    display: none;
  }
  .hero__marquee {
    min-height: 45px;
  }
}

/* Для очень маленьких экранов */
@media (max-width: 360px) {
  .hero {
    min-height: 450px;
    padding: 20px 0 0 0;
  }

  .hero-title {
    font-size: 22px;
  }

  .hero-lead__descr {
    font-size: 13px;
  }

  .hero__marquee {
    min-height: 40px;
  }
}
</style>