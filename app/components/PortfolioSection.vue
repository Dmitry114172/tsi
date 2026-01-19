<template>
  <section class="portfolio">
    <h2 class="portfolio__title">Портфолио</h2>

    <!-- Скелетон при загрузке -->
    <div v-if="pending" class="portfolio-skeleton">
      <div class="portfolio__grid">
        <div v-for="n in 6" :key="n" class="portfolio__item-skeleton">
          <div class="devices-container-skeleton">
            <div class="device-wrapper laptop-skeleton">
              <div class="laptop-screen-skeleton">
                <div class="mask-skeleton"></div>
                <div class="device__img-skeleton"></div>
              </div>
            </div>

            <div class="device-mobile-skeleton">
              <div class="mobile-screen-skeleton">
                <div class="maskmob-skeleton"></div>
                <div class="mobile-img-skeleton"></div>
              </div>
            </div>

            <div class="portfolio__item-tags-skeleton">
              <span class="portfolio__item-tag-skeleton"></span>
              <span class="portfolio__item-tag-skeleton"></span>
            </div>
          </div>
          <div class="portfolio__item-title-skeleton"></div>
        </div>
      </div>
    </div>

    <!-- Состояние ошибки -->
    <div v-else-if="error" class="portfolio-error">
      <p>Ошибка загрузки: {{ error?.message || 'Неизвестная ошибка' }}</p>
      <button @click="refresh()" class="retry-btn">Попробовать снова</button>
    </div>

    <!-- Основное содержимое -->
    <div v-else>
      <div class="portfolio__grid">
        <NuxtLink
          v-for="item in filteredItems"
          :key="item.id"
          :to="getProjectLink(item)"
          class="portfolio__item-link"
        >
          <article class="portfolio__item">
            <div class="devices-container">
              <div class="device-wrapper laptop">
                <div class="laptop-screen">
                  <img
                    src="/img/notebook_mask.png"
                    alt="Ноутбук"
                    class="mask"
                  />
                  <div
                    class="device__img"
                    :style="{
                      backgroundImage: `url(${getImagePath(item.preview_image || item.preview || item.imgLap)})`
                    }"
                  ></div>
                </div>
              </div>

              <div class="device-mobile">
                <div class="mobile-screen">
                  <img src="/img/mobmask.png" alt="Телефон" class="maskmob" />
                  <div
                    class="mobile-img"
                    :style="{
                      backgroundImage: `url(${getMobileImagePath(item.mobile_preview || item.imgMob || item.preview)})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'top center',
                    }"
                  ></div>
                </div>
              </div>

              <div
                v-if="item.tags && item.tags.length > 0"
                class="portfolio__item-tags"
              >
                <span
                  v-for="tag in item.tags"
                  :key="tag"
                  class="portfolio__item-tag"
                  @click.prevent="setFilter(tag, $event)"
                >
                  {{ tag }}
                </span>
              </div>
            </div>
            <h2 class="portfolio__item-title">
              {{ item.work_title || item.title || "Проект" }}
            </h2>
          </article>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup>
import { usePortfolioStore } from '~/stores/portfolio'
import { storeToRefs } from 'pinia'

const config = useRuntimeConfig()
const portfolioStore = usePortfolioStore()

// Получаем функции из хранилища
const { 
  getProjectLink, 
  getImagePath, 
  getMobileImagePath,
  setSelectedTag,
  applyFilter,
  selectedTag 
} = portfolioStore

// Загружаем данные с SSR поддержкой
const { 
  data: portfolioData, 
  pending, 
  error, 
  refresh 
} = await useFetch(
  () => `${config.public.apiBaseUrl || 'http://localhost:3001/api'}/portfolio`,
  {
    method: 'GET',
    server: true, // Важно для SSR
    lazy: false, // Загружать сразу
    transform: (response) => {
      // Преобразуем ответ API в нужный формат
      if (response?.success && Array.isArray(response.data)) {
        return response.data.map(item => ({
          id: item.id || Date.now() + Math.random(),
          title: item.title || item.work_title || 'Проект',
          work_title: item.work_title || item.title || 'Проект',
          preview_image: item.preview || item.imgLap || item.preview_image || '',
          mobile_preview: item.mobile_preview || item.imgMob || item.preview || '',
          tags: Array.isArray(item.tags) ? item.tags : [],
          slug: item.slug || '',
          work_link: item.work_link || '',
          work_domain: item.work_domain || '',
          description: item.description || '',
          full_description: item.full_description || '',
          images: Array.isArray(item.images) ? item.images : [],
          meta_title: item.meta_title || '',
          meta_description: item.meta_description || '',
          meta_keywords: item.meta_keywords || ''
        }))
      }
      return []
    }
  }
)

// Вычисляем отфильтрованные элементы
const filteredItems = computed(() => {
  const items = portfolioData.value || []
  return applyFilter(items, selectedTag.value)
})

// Получаем уникальные теги
const uniqueTags = computed(() => {
  const items = portfolioData.value || []
  const allTags = items.flatMap(item => item.tags || [])
  return [...new Set(allTags)]
})

// Функция для фильтрации по тегу
const setFilter = (tag, event) => {
  if (event) {
    event.preventDefault()
    event.stopPropagation()
  }
  setSelectedTag(tag)
}
</script>

<style scoped>
/* Стили скелетона */
.portfolio-skeleton .portfolio__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  justify-content: center;
  align-items: start;
  gap: 40px;
}

.portfolio__item-skeleton {
  display: flex;
  flex-direction: column;
  align-items: center;
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
  padding: 20px;
  height: 100%;
  animation: pulse 1.5s ease-in-out infinite;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

.devices-container-skeleton {
  position: relative;
  width: 100%;
  max-width: 800px;
  height: 200px;
}

.laptop-screen-skeleton {
  position: relative;
  width: 100%;
  height: 60%;
  background: #f0f0f0;
  border-radius: 8px;
  overflow: hidden;
}

.mask-skeleton {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  height: 100%;
  background: #e0e0e0;
}

.device__img-skeleton {
  position: absolute;
  top: 5%;
  left: 7%;
  width: 84%;
  height: 60%;
  background: #d8d8d8;
  border-radius: 4px;
}

.device-mobile-skeleton {
  position: absolute;
  width: 20%;
  height: 35%;
  right: 2%;
  bottom: 30%;
  transform: translate(20%, 20%);
}

.mobile-screen-skeleton {
  position: relative;
  width: 100%;
  height: 100%;
  background: #f0f0f0;
  border-radius: 12px;
  overflow: hidden;
}

.maskmob-skeleton {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: #e0e0e0;
}

.mobile-img-skeleton {
  position: absolute;
  top: 3%;
  left: 8%;
  width: 82%;
  height: 94%;
  background: #d8d8d8;
  border-radius: 10%;
}

.portfolio__item-tags-skeleton {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
  margin-top: 10px;
  width: 100%;
}

.portfolio__item-tag-skeleton {
  padding: 5px 12px;
  background: #f0f0f0;
  border-radius: 20px;
  width: 60px;
  height: 20px;
}

.portfolio__item-title-skeleton {
  width: 80%;
  height: 24px;
  background: #f0f0f0;
  border-radius: 4px;
  margin-top: 20px;
  margin-bottom: 15px;
}

/* Стили состояния ошибки */
.portfolio-error {
  text-align: center;
  padding: 60px 0;
  color: #e74c3c;
}

.portfolio-error p {
  margin-bottom: 20px;
  font-size: 1.1rem;
}

.retry-btn {
  padding: 10px 20px;
  background-color: #3498db;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.3s;
}

.retry-btn:hover {
  background-color: #2980b9;
}

/* Ваши существующие стили остаются без изменений */
.portfolio {
  padding: 60px 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.portfolio__title {
  text-align: center;
  font-size: clamp(1.8rem, 4vw, 2.5rem);
  margin-bottom: 50px;
  color: #333;
  font-weight: 700;
}

.portfolio__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  justify-content: center;
  align-items: start;
  gap: 40px;
}

.portfolio__item-link {
  text-decoration: none;
  color: inherit;
  display: block;
}

.portfolio__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: pointer;
  background: white;
  border: 1px solid #333;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
  padding: 20px;
  min-height: 50vh;
}

.portfolio__item:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}

.portfolio__item-title {
  font-size: clamp(1.1rem, 2vw, 1.3rem);
  margin-top: 20px;
  margin-bottom: 15px;
  color: #444;
  text-align: center;
  width: 100%;
}

.portfolio__item-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
  margin-top: 10px;
  width: 100%;
}

.portfolio__item-tag {
  padding: 5px 12px;
  background: #f5f5f5;
  border-radius: 20px;
  font-size: 0.85rem;
  color: #666;
  transition: all 0.2s ease;
  cursor: pointer;
}

.portfolio__item-tag:hover {
  background: #e9e9e9;
  color: #333;
}

.devices-container {
  position: relative;
  width: 100%;
  max-width: 800px;
}

.laptop-screen {
  position: relative;
  width: 100%;
  aspect-ratio: 16/9;
}

.mask {
  display: block;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  height: auto;
  z-index: 3;
  pointer-events: none;
  object-fit: contain;
  overflow: hidden;
}

.device__img {
      position: absolute;
    top: 4.5%;
    left: 13%;
    bottom: 20%;
    right: 13%;
    z-index: 2;
    width: 74%;
    background-position: top center;
    background-size: contain;
    background-repeat: no-repeat;
    overflow: hidden;
}

.device-mobile {
  position: absolute;
  width: 20%;
  right: 2%;
  bottom: 30%;
  transform: translate(20%, 20%);
  z-index: 70;
}

.mobile-screen {
  position: relative;
  width: 100%;
  aspect-ratio: 9/16;
}

.maskmob {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 50;
  pointer-events: none;
  object-fit: contain;
}

.mobile-img {
  position: absolute;
  top: 2%;
  left: 10%;
  width: 83%;
  height: 96%;
  z-index: 40;
  background-position: center center;
  background-size: cover;
  background-repeat: no-repeat;
  overflow: hidden;
  border-radius: 10%;
}

@media (min-width: 1024px) {
  .portfolio__grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .portfolio-skeleton .portfolio__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 767px) {
  .portfolio {
    padding: 40px 15px;
  }

  .portfolio__grid {
    grid-template-columns: 1fr;
    gap: 30px;
  }

  .portfolio-skeleton .portfolio__grid {
    grid-template-columns: 1fr;
    gap: 30px;
  }

  .portfolio__item {
    padding: 15px;
  }

  .portfolio__item-skeleton {
    padding: 15px;
  }

  .portfolio__item-title {
    margin-bottom: 15px;
  }

  .portfolio__item-tags {
    margin-top: 8px;
  }

  .portfolio__item-tag {
    font-size: 0.8rem;
    padding: 4px 10px;
  }
}

@media (min-width: 768px) and (max-width: 1023px) {
  .portfolio__grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 30px;
  }

  .portfolio-skeleton .portfolio__grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 30px;
  }

  .device-mobile {
    width: 18%;
  }

  .device-mobile-skeleton {
    width: 18%;
  }
}

@media (min-width: 1400px) {
  .devices-container {
    max-width: 900px;
  }

  .devices-container-skeleton {
    max-width: 900px;
  }

  .device-mobile {
    width: 18%;
  }

  .device-mobile-skeleton {
    width: 18%;
  }
}

@media (max-width: 480px) {
  .device-mobile {
    width: 18%;
    transform: translate(15%, 15%);
  }

  .device-mobile-skeleton {
    width: 18%;
    transform: translate(15%, 15%);
  }

  .portfolio__grid {
    grid-template-columns: 1fr;
    gap: 25px;
  }

  .portfolio-skeleton .portfolio__grid {
    grid-template-columns: 1fr;
    gap: 25px;
  }
  .portfolio__item {
  
  min-height: auto;
}
}
</style>