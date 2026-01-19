<template>
  <NuxtLink :to="projectLink" class="portfolio-card-link">
    <article class="portfolio-card">
      <div class="devices-container">
        <div class="device-wrapper laptop">
          <div class="laptop-screen">
            <img src="/img/notebook_mask.png" alt="" class="mask">
            <div 
              class="device__img"
              :style="{ backgroundImage: `url(${laptopImage})` }"
            ></div>
          </div>
        </div>
        
        <div class="device-mobile">
          <div class="mobile-screen">
            <img src="/img/mobmask.png" alt="" class="maskmob">
            <div 
              class="mobile-img"
              :style="{ backgroundImage: `url(${mobileImage})` }"
            ></div>
          </div>
        </div>
      </div>
      
      <div class="portfolio-card-content">
        <h3 class="portfolio-card-title">{{ title }}</h3>
        
        <div v-if="tags && tags.length > 0" class="portfolio-card-tags">
          <span 
            v-for="tag in tags" 
            :key="tag"
            class="portfolio-card-tag"
          >
            {{ tag }}
          </span>
        </div>
        
        <div class="portfolio-card-meta">
          <span v-if="domain" class="portfolio-card-domain">{{ domain }}</span>
          <span class="portfolio-card-link-text">Подробнее →</span>
        </div>
      </div>
    </article>
  </NuxtLink>
</template>

<script setup>
// Пропсы
const props = defineProps({
  title: {
    type: String,
    required: true
  },
  laptopImage: {
    type: String,
    default: '/img/imglap.png'
  },
  mobileImage: {
    type: String,
    default: '/img/landmob.png'
  },
  tags: {
    type: Array,
    default: () => []
  },
  slug: String,
  link: String,
  domain: String
})

// Создаем ссылку на проект
const projectLink = computed(() => {
  if (props.slug) {
    return `/portfolio/${props.slug}`
  }
  
  // Если нет slug, создаем из заголовка
  const slug = props.title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/--+/g, '-')
    .trim()
  
  return `/portfolio/${slug}`
})
</script>

<style scoped>
.portfolio-card-link {
  text-decoration: none;
  color: inherit;
  display: block;
  transition: transform 0.3s ease;
  height: 100%;
}

.portfolio-card-link:hover {
  transform: translateY(-5px);
}

.portfolio-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0,0,0,0.08);
  height: 100%;
  display: flex;
  flex-direction: column;
}

.devices-container {
  position: relative;
  width: 100%;
  aspect-ratio: 16/9;
  background: #f8f9fa;
  padding: 20px;
}

.laptop-screen {
  position: relative;
  width: 100%;
  height: 100%;
}

.mask {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 3;
  pointer-events: none;
  object-fit: contain;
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
  border-radius: 10%;
}

.portfolio-card-content {
  padding: 20px;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
}

.portfolio-card-title {
  font-size: 1.2rem;
  margin: 0 0 12px 0;
  color: #333;
  line-height: 1.4;
}

.portfolio-card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 15px;
}

.portfolio-card-tag {
  padding: 4px 10px;
  background: #f5f5f5;
  border-radius: 15px;
  font-size: 0.8rem;
  color: #666;
}

.portfolio-card-meta {
  margin-top: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.9rem;
  color: #666;
}

.portfolio-card-domain {
  font-weight: 500;
  color: #007bff;
}

.portfolio-card-link-text {
  color: #007bff;
  font-weight: 500;
}

/* Адаптивность */
@media (max-width: 768px) {
  .devices-container {
    padding: 15px;
  }
  
  .portfolio-card-content {
    padding: 15px;
  }
  
  .portfolio-card-title {
    font-size: 1.1rem;
  }
}
</style>