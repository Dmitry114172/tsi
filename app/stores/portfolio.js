import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const usePortfolioStore = defineStore('portfolio', () => {
  // Только управление состоянием
  const selectedTag = ref('')
  const filterItems = ref([])

  // Вспомогательные функции
  const getSlug = (title) => {
    if (!title || typeof title !== 'string') return 'project'
    return title
      .toLowerCase()
      .replace(/[^\w\s-а-яё]/gi, '')
      .replace(/\s+/g, '-')
      .replace(/--+/g, '-')
      .trim()
  }

  const getProjectLink = (item) => {
    if (!item) return '/portfolio/project'
    if (item.slug) return `/portfolio/${item.slug}`
    if (item.work_title) {
      const slug = getSlug(item.work_title)
      return `/portfolio/${slug}`
    }
    if (item.title) {
      const slug = getSlug(item.title)
      return `/portfolio/${slug}`
    }
    return '/portfolio/project'
  }

  const getImagePath = (image) => {
    if (!image) return '/img/imglap.png'
    if (image.startsWith('http') || image.startsWith('/')) return image
    return `/uploads/${image}`
  }

  const getMobileImagePath = (image) => {
    if (!image) return '/img/landmob.png'
    if (image.startsWith('http') || image.startsWith('/')) return image
    return `/uploads/${image}`
  }

  const setSelectedTag = (tag) => {
    selectedTag.value = tag
  }

  const clearFilter = () => {
    selectedTag.value = ''
  }

  const applyFilter = (items, tag) => {
    if (!tag || !items.length) return items
    return items.filter(item => item.tags && item.tags.includes(tag))
  }

  return {
    // Состояние
    selectedTag,
    filterItems,
    
    // Функции
    getSlug,
    getProjectLink,
    getImagePath,
    getMobileImagePath,
    setSelectedTag,
    clearFilter,
    applyFilter
  }
})