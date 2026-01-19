<template>
  <div class="portfolio-page">
    <!-- Шапка портфолио -->
    <div class="portfolio-header">
      <div class="container">
        <div class="portfolio-title-row">
          <div class="title-animation">
            <h1 class="portfolio-title">
              <span class="title-text">{{ project.work_title || project.title || 'Проект' }}</span>
            </h1>
          </div>
          <div
            v-if="project.tags && project.tags.length"
            class="work-tags-container"
          >
            <div class="tags-wrapper">
              <ul class="tags-list">
                <li
                  v-for="(tag, index) in project.tags"
                  :key="index"
                  class="tag-item"
                >
                  <span class="tag-text">{{ tag }}</span>
                </li>
              </ul>
            </div>
            <a
              v-if="project.work_link"
              :href="project.work_link"
              class="work-link"
              target="_blank"
              rel="noindex,nofollow"
            >
              {{ project.work_domain || 'Перейти на сайт' }}
            </a>
          </div>
        </div>

        <div v-if="project.work_description || project.description" class="work-intro">
          <div class="work-description">
            <div v-html="project.work_description || project.description"></div>
          </div>

          <div v-if="project.preview_image || project.preview" class="work-preview">
            <div class="preview-image-wrapper">
              <img
                src="/img/notebook_mask.png"
                class="notebook-mask"
                alt="Первый экран сайта"
                width="1200"
                height="675"
              />
              <div
                class="preview-image"
                :style="{ backgroundImage: `url(${getImagePath(project.preview_image || project.preview)})` }"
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
              <NuxtLink to="/" class="breadcrumb-link">Главная</NuxtLink>
            </li>
            <li class="breadcrumb-separator">›</li>
            <li class="breadcrumb-item">
              <NuxtLink to="/portfolio" class="breadcrumb-link"
                >Наши работы</NuxtLink
              >
            </li>
            <li class="breadcrumb-separator">›</li>
            <li class="breadcrumb-item active">{{ project.work_title || project.title || 'Проект' }}</li>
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
            <div v-if="project.images && project.images.length">
              <div class="images-grid">
                <img
                  v-for="(image, index) in project.images"
                  :key="index"
                  :src="getImagePath(image.image_path || image.src || image)"
                  class="portfolio-image"
                  :alt="image.alt_text || image.alt || project.work_title || project.title"
                  loading="lazy"
                  width="1200"
                  height="675"
                  @load="onImageLoad"
                />
              </div>
            </div>
            <div v-else class="no-images">
              <p>Изображения проекта отсутствуют</p>
            </div>
          </div>

          <!-- Вкладка с описанием -->
          <div
            v-show="activeTab === 'description'"
            class="tab-content description-tab"
          >
            <div
              v-if="project.full_description"
              class="work-content"
              v-html="project.full_description"
            ></div>
            <div v-else class="no-description">
              <p>Подробное описание проекта отсутствует</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { usePortfolioStore } from '~/stores/portfolio'

const route = useRoute()
const config = useRuntimeConfig()
const portfolioStore = usePortfolioStore()

// Получаем функции из хранилища
const { getImagePath } = portfolioStore

// Загружаем проект по slug
const { data: projectData, pending, error } = await useFetch(
  () => `${config.public.apiBaseUrl || 'http://localhost:3001/api'}/portfolio/${route.params.slug}`,
  {
    method: 'GET',
    server: true,
    lazy: false,
    transform: (response) => {
      if (response?.success && response.data) {
        const item = response.data
        return {
          id: item.id,
          title: item.title || item.work_title || 'Проект',
          work_title: item.work_title || item.title || 'Проект',
          work_description: item.description || item.work_description || '',
          work_link: item.work_link || '',
          work_domain: item.work_domain || '',
          preview_image: item.preview || item.imgLap || item.preview_image || '',
          tags: Array.isArray(item.tags) ? item.tags : [],
          images: Array.isArray(item.images) ? item.images : [],
          full_description: item.full_description || '',
          meta_title: item.meta_title || '',
          meta_description: item.meta_description || '',
          meta_keywords: item.meta_keywords || ''
        }
      }
      return {}
    }
  }
)

// Используем данные проекта
const project = computed(() => projectData.value || {})

// Локальное состояние
const activeTab = ref('design')
const imagesLoaded = ref(false)

// Табы
const tabs = [
  { id: 'design', title: 'Дизайн' },
  { id: 'description', title: 'Описание' }
]

// Устанавливаем активную вкладку
const setActiveTab = (tabId) => {
  if (['design', 'description'].includes(tabId)) {
    activeTab.value = tabId
  }
}

// Отслеживаем загрузку изображений
const onImageLoad = () => {
  imagesLoaded.value = true
}
</script>

<style scoped>
/* Основные стили */
.portfolio-page {
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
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
  background-color: var(--color-btn-hover);
  padding: 40px 0;
  color: var(--color-white);
}

.portfolio-title-row {
  margin-bottom: 40px;
}

.title-animation {
  opacity: 0;
  animation: fadeInUp 0.6s ease forwards;
  animation-delay: 0.2s;
  color: var(--color-white);
}

.portfolio-title {
  font-size: 2.5rem;
  font-weight: 700;
  margin: 0 0 20px 0;
  color: var(--color-white);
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
  color: var(--color-white);
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
}

.work-link:hover {
  transform: scale(1.1);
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
  top: 4%;
  left: 13.5%;
  bottom: 19%;
  right: 13.6%;
  z-index: 2;
  background-position: top center;
  background-size: contain;
  background-repeat: no-repeat;
  background-color: var(--color-white);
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
  background-color: #fdf7f7;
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
  min-height: 100vh;
}

.tab-content {
  display: flex;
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

.no-images,
.no-description {
  text-align: center;
  padding: 40px;
  color: #666;
  font-style: italic;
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