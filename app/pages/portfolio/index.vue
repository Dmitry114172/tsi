<template>
  <div class="portfolio-page">
    <header class="portfolio-header">
      <div class="container">
        <div class="portfolio-header__content">
          <div class="portfolio-header__title animation_point__top" data-time="20">
            <h1>Наши работы</h1>
          </div>
          
          <!-- Фильтры -->
          <div class="portfolio-header__links">
            <ul>
              <li>
                <a 
                  href="#" 
                  class="link" 
                  :class="{ active: !selectedTag }"
                  @click.prevent="clearFilter"
                >
                  Все работы
                </a>
              </li>
              <li v-for="tag in tagsList" :key="tag">
                <a 
                  href="#" 
                  class="link" 
                  :class="{ active: selectedTag === tag }"
                  @click.prevent="filterByTag(tag)"
                >
                  {{ tag }}
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div class="breadcrumbs">
          <ul itemscope itemtype="https://schema.org/BreadcrumbList" class="breadcrumb">
            <li class="breadcrumb-item" itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
              <NuxtLink to="/" itemprop="item">
                <span itemprop="name">Главная</span>
              </NuxtLink>
              <meta itemprop="position" content="1" />
            </li>
            <span class="icon icon-arrow-right"></span>
            <li class="breadcrumb-item active">Наши работы</li>
          </ul>
        </div>
      </div>
    </header>

    <!-- Сетка портфолио -->
    <PortfolioSection ref="portfolioSection" />
  </div>
</template>

<script setup>
import { usePortfolioStore } from '~/stores/portfolio'
import { storeToRefs } from 'pinia'

const portfolioStore = usePortfolioStore()
const portfolioSection = ref(null)

// Получаем реактивные свойства
const { selectedTag } = storeToRefs(portfolioStore)

// Получаем методы
const { setSelectedTag, clearFilter } = portfolioStore

// Получаем данные для фильтров через useFetch
const config = useRuntimeConfig()
const { data: portfolioData } = await useFetch(
  () => `${config.public.apiBaseUrl || 'http://localhost:3001/api'}/portfolio`,
  { server: true, lazy: false }
)

// Вычисляем теги из данных
const tagsList = computed(() => {
  const items = portfolioData.value?.data || []
  const allTags = items.flatMap(item => item.tags || [])
  return [...new Set(allTags)].slice(0, 10) // Ограничиваем 10 тегами
})

// Функции фильтрации
const filterByTag = (tag) => {
  setSelectedTag(tag)
}

// При загрузке страницы очищаем фильтры
onMounted(() => {
  clearFilter()
})
</script>
<style scoped>
/* Основные стили страницы портфолио */
.portfolio-page {
  min-height: 100vh;
  background: #f8f9fa;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* Шапка */
.portfolio-header {
  background: white;
  padding: 40px 0 20px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
}

.portfolio-header__content {
  text-align: center;
  margin-bottom: 30px;
}

.portfolio-header__title h1 {
  font-size: clamp(2rem, 4vw, 3rem);
  color: #333;
  margin-bottom: 30px;
  font-weight: 700;
}

.portfolio-header__links ul {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 15px;
  list-style: none;
  padding: 0;
  margin: 0;
}

.portfolio-header__links li {
  margin: 0;
}

.portfolio-header__links .link {
  display: inline-block;
  padding: 10px 20px;
  background: #f5f5f5;
  border-radius: 30px;
  color: #666;
  text-decoration: none;
  font-size: 16px;
  transition: all 0.3s ease;
  border: 2px solid transparent;
  cursor: pointer;
}

.portfolio-header__links .link:hover,
.portfolio-header__links .link.active {
  background: #007bff;
  color: white;
  border-color: #007bff;
}

/* Хлебные крошки */
.breadcrumbs {
  padding: 15px 0;
  border-top: 1px solid #eee;
}

.breadcrumb {
  display: flex;
  align-items: center;
  list-style: none;
  padding: 0;
  margin: 0;
  font-size: 14px;
  color: #666;
}

.breadcrumb-item {
  display: flex;
  align-items: center;
}

.breadcrumb-item a {
  color: #007bff;
  text-decoration: none;
}

.breadcrumb-item.active {
  color: #666;
}

.icon-arrow-right {
  margin: 0 10px;
  color: #999;
}

/* Сетка портфолио */
.portfolio-grid-section {
  padding: 40px 0;
}

.portfolio-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 40px;
}

.portfolio-grid__item-link {
  text-decoration: none;
  color: inherit;
  display: block;
  transition: transform 0.3s ease;
}

.portfolio-grid__item-link:hover {
  transform: translateY(-5px);
}

.portfolio-grid__item {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0,0,0,0.08);
  padding: 20px;
  height: 100%;
  display: flex;
  flex-direction: column;
  cursor: pointer;
}

.portfolio-grid__item-title {
  font-size: 1.2rem;
  margin: 20px 0 10px;
  color: #333;
  text-align: center;
  flex-grow: 1;
}

.portfolio-grid__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
  margin-top: 15px;
}

.portfolio-grid__tag {
  padding: 5px 12px;
  background: #f5f5f5;
  border-radius: 20px;
  font-size: 0.8rem;
  color: #666;
}

.portfolio-empty {
  text-align: center;
  padding: 60px 0;
  font-size: 18px;
  color: #666;
}

/* Кнопка "Показать еще" */
.load-more {
  text-align: center;
  padding: 40px 0 60px;
}

.load-more__button {
  padding: 12px 40px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 30px;
  font-size: 16px;
  cursor: pointer;
  transition: background 0.3s ease;
}

.load-more__button:hover {
  background: #0056b3;
}

/* Стили для устройств */
.devices-container {
  position: relative;
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
}

.laptop-screen {
  position: relative;
  width: 100%;
  aspect-ratio: 16/9;
}

.mask {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  height: 100%;
  z-index: 3;
  pointer-events: none;
  object-fit: contain;
  overflow: hidden;
}

.device__img {
  position: absolute;
  top: 5%;
  left: 7%;
  width: 84%;
  height: 60%;
  z-index: 2;
  background-position: center;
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
  top: 3%;
  left: 8%;
  width: 82%;
  height: 94%;
  z-index: 40;
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  overflow: hidden;
  border-radius: 10%;
}

/* Адаптивность */
@media (max-width: 768px) {
  .portfolio-header {
    padding: 30px 0 15px;
  }
  
  .portfolio-header__title h1 {
    font-size: 2rem;
    margin-bottom: 20px;
  }
  
  .portfolio-header__links ul {
    gap: 10px;
  }
  
  .portfolio-header__links .link {
    padding: 8px 15px;
    font-size: 14px;
  }
  
  .portfolio-grid {
    grid-template-columns: 1fr;
    gap: 30px;
  }
  
  .portfolio-grid__item {
    padding: 15px;
  }
  
  .load-more__button {
    padding: 10px 30px;
    font-size: 14px;
  }
}

@media (max-width: 480px) {
  .container {
    padding: 0 15px;
  }
  
  .portfolio-header__links ul {
    flex-direction: column;
    align-items: center;
  }
  
  .portfolio-header__links .link {
    width: 100%;
    text-align: center;
    max-width: 250px;
  }
}
</style>