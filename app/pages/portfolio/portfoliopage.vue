<template>
  <div class="portfolio-page">
    <!-- Шапка портфолио -->
    <div class="portfolio-header">
      <div class="container">
        <div class="portfolio-title-row">
          <div class="title-animation">
            <h1 class="portfolio-title">
              <span class="title-text">{{ portfolioData.workTitle }}</span>
            </h1>
          </div>
          <div class="work-tags-container">
            <div class="tags-wrapper">
              <ul class="tags-list">
                <li v-for="(tag, index) in portfolioData.tags" :key="index" class="tag-item">
                  <span class="tag-text">{{ tag }}</span>
                </li>
              </ul>
            </div>
            <a 
              :href="portfolioData.workLink" 
              class="work-link" 
              target="_blank" 
              rel="noindex,nofollow"
            >
              {{ portfolioData.workDomain }}
             
            </a>
          </div>
        </div>
        
        <div class="work-intro">
          <div class="work-description">
            <div v-html="portfolioData.workDescription"></div>
          </div>
          
          <div class="work-preview">
            <div class="preview-image-wrapper">
              <img 
                src="/img/notebook_mask.png" 
                class="notebook-mask" 
                alt="Первый экран сайта"
              >
              <div 
                class="preview-image" 
                :style="{ backgroundImage: `url(${portfolioData.previewImage})` }"
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Хлебные крошки -->
    <div class="breadcrumbs-section">
      <div class="container">
        <nav class="breadcrumbs">
          <ul class="breadcrumbs-list">
            <li class="breadcrumb-item">
              <a href="/" class="breadcrumb-link">Главная</a>
            </li>
            <li class="breadcrumb-separator">›</li>
            <li class="breadcrumb-item">
              <a href="/works" class="breadcrumb-link">Наши работы</a>
            </li>
            <li class="breadcrumb-separator">›</li>
            <li class="breadcrumb-item active">{{ portfolioData.workTitle }}</li>
          </ul>
        </nav>
      </div>
    </div>

    <!-- Основной контент с табами -->
    <div class="portfolio-tabs-section">
      <div class="container">
        <div class="tabs-nav-container">
          <ul class="tabs-nav-list">
            <li 
              v-for="tab in tabs" 
              :key="tab.id"
              class="tab-nav-item"
              :class="{ active: activeTab === tab.id }"
              @click="setActiveTab(tab.id)"
            >
              {{ tab.title }}
            </li>
          </ul>
        </div>
        
        <div class="tabs-content">
          <!-- Вкладка с изображениями -->
          <div v-show="activeTab === 'design'" class="tab-content design-tab">
            <img 
              v-for="(image, index) in portfolioData.designImages" 
              :key="index"
              :src="image.src" 
              class="portfolio-image" 
              :alt="image.alt"
            >
          </div>
          
          <!-- Вкладка с описанием -->
          <div v-show="activeTab === 'description'" class="tab-content description-tab">
            <div class="work-content" v-html="portfolioData.fullDescription"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

// Реактивное состояние
const activeTab = ref('design')

// Данные портфолио
const portfolioData = reactive({
  workTitle: 'Разработка личного сайта для адвоката по уголовным и гражданским делам',
  tags: ['Прототипирование', 'Дизайн', 'Разработка'],
  workLink: 'https://malyshev-sy.ru',
  workDomain: 'malyshev-sy.ru',
  workDescription: `
    <p>Личный сайта для адвоката по уголовным и гражданским делам — Малышев С. Ю.</p>
    <ul>
      <li>Современный и удобный дизайн</li>
      <li>Адаптивная верстка под мобильные разрешения</li>
      <li>Простая и понятная структура страниц</li>
      <li>Базовая SEO-оптимизация сайта</li>
      <li>Уникальные фото (профессиональная фотосессия)</li>
    </ul>
  `,
  previewImage: '/img/malyshev-anons.jpg',
  designImages: [
    { 
      src: '/img/malyshev-main.jpg', 
      alt: 'Разработка личного сайта для адвоката по уголовным и гражданским делам' 
    },
    { 
      src: '/img/malyshev-service.jpg', 
      alt: 'Разработка личного сайта для адвоката по уголовным и гражданским делам' 
    },
    { 
      src: '/img/malyshev-blog.jpg', 
      alt: 'Разработка личного сайта для адвоката по уголовным и гражданским делам' 
    },
    { 
      src: '/img/malyshev-contacts.jpg', 
      alt: 'Разработка личного сайта для адвоката по уголовным и гражданским делам' 
    }
  ],
  fullDescription: `
    <p>Личный сайт для адвоката по уголовным и гражданским делам был разработан в выдержанном стиле. На сайте представлена удобная навигация. Специалисты агентства организовали и провели профессиональную фотосессию для наполнения сайта.</p>
  `
})

// Табы
const tabs = [
  { id: 'design', title: 'Дизайн' },
  { id: 'description', title: 'Описание' }
]

// Методы
const setActiveTab = (tabId) => {
  activeTab.value = tabId
}

// Вычисляемые свойства (Computed) можно добавить через computed
import { computed } from 'vue'

// Пример вычисляемого свойства
const isDesignTabActive = computed(() => {
  return activeTab.value === 'design'
})
</script>

<style scoped>
/* Основные стили */
.portfolio-page {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #333;
  line-height: 1.6;
}

.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  box-sizing: border-box;
}

/* Шапка портфолио */
.portfolio-header {
  background-color: #f5cb91;
  padding: 40px 0;
}

.portfolio-title-row {
  margin-bottom: 40px;
}

.title-animation {
  opacity: 0;
  animation: fadeInUp 0.6s ease forwards;
  animation-delay: 0.2s;
}

.portfolio-title {
  font-size: 2.5rem;
  font-weight: 700;
  margin: 0 0 20px 0;
  color: #333;
}

.title-text {
  display: inline-block;
}

.work-tags-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}

.tags-list {
  display: flex;
  flex-wrap: wrap;
  list-style: none;
  padding: 0;
  margin: 0;
  gap: 15px;
}

.tag-item {
  background-color: rgba(255, 255, 255, 0.3);
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 500;
}

.work-link {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #333;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s ease;
}

.work-link:hover {
  color: #000;
  text-decoration: underline;
}

.link-icon img {
  width: 16px;
  height: 16px;
}

/* Блок с описанием и превью */
.work-intro {
  display: flex;
  flex-wrap: wrap;
  gap: 40px;
  align-items: flex-start;
}

.work-description {
  flex: 1;
  min-width: 300px;
}

.work-description p {
  font-size: 1.1rem;
  margin-bottom: 20px;
}

.work-description ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.work-description li {
  position: relative;
  padding-left: 25px;
  margin-bottom: 10px;
}

.work-description li:before {
  content: "✓";
  position: absolute;
  left: 0;
  color: #f5cb91;
  font-weight: bold;
}

.work-preview {
  flex: 1;
  min-width: 300px;
}

.preview-image-wrapper {
  position: relative;
  max-width: 600px;
  margin: 0 auto;
}

.notebook-mask {
  width: 100%;
  height: auto;
  display: block;
}

.preview-image {
      position: absolute;
    top: 3%;
    left: 13%;
    bottom: 20%;
    right: 13%;
    z-index: 2;
    background-position: center;
    -webkit-background-size: cover;
    background-size: cover;
    background-repeat: no-repeat;
}

/* Хлебные крошки */
.breadcrumbs-section {
  background-color: #fff;
  padding: 20px 0;
  border-bottom: 1px solid #eee;
}

.breadcrumbs-list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  list-style: none;
  padding: 0;
  margin: 0;
  gap: 10px;
}

.breadcrumb-item {
  font-size: 0.9rem;
}

.breadcrumb-link {
  color: #666;
  text-decoration: none;
  transition: color 0.3s ease;
}

.breadcrumb-link:hover {
  color: #f5cb91;
}

.breadcrumb-item.active {
  color: #333;
  font-weight: 500;
}

.breadcrumb-separator {
  color: #999;
}

/* Секция с табами */
.portfolio-tabs-section {
  background-color: #f8f9fa;
  padding: 40px 0;
}

.tabs-nav-container {
  background-color: #FDF7F7;
  border-radius: 8px 8px 0 0;
  overflow: hidden;
}

.tabs-nav-list {
  display: flex;
  list-style: none;
  padding: 0;
  margin: 0;
}

.tab-nav-item {
  padding: 15px 30px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;
  border-bottom: 3px solid transparent;
}

.tab-nav-item:hover {
  background-color: rgba(245, 203, 145, 0.1);
}

.tab-nav-item.active {
  background-color: rgba(245, 203, 145, 0.1);
  border-bottom-color: #f5cb91;
  color: #333;
}

/* Контент табов */
.tabs-content {
  background-color: #fff;
  padding: 40px;
  border-radius: 0 0 8px 8px;
}

.tab-content {
  display: block;
}

.portfolio-image {
  width: 100%;
  height: auto;
  display: block;
  margin-bottom: 30px;
  border-radius: 4px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.portfolio-image:last-child {
  margin-bottom: 0;
}

.work-content {
  font-size: 1.1rem;
  line-height: 1.8;
}

.work-content p {
  margin-bottom: 20px;
}

/* Анимации */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Адаптивность */
@media (max-width: 768px) {
  .portfolio-title {
    font-size: 2rem;
  }
  
  .work-tags-container {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }
  
  .work-intro {
    flex-direction: column;
  }
  
  .tabs-nav-list {
    flex-direction: column;
  }
  
  .tab-nav-item {
    text-align: center;
    border-bottom: 1px solid #eee;
  }
  
  .tab-nav-item.active {
    border-bottom: 3px solid #f5cb91;
  }
  
  .tabs-content {
    padding: 20px;
  }
  

}

@media (max-width: 480px) {
  .portfolio-title {
    font-size: 1.5rem;
  }
  
  .tag-item {
    font-size: 0.8rem;
    padding: 6px 12px;
  }
  
  .breadcrumbs-list {
    font-size: 0.8rem;
  }
}
</style>