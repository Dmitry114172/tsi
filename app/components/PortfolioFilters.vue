<template>
  <div class="portfolio-filters">
    <div class="filters-container">
      <button
        class="filter-button"
        :class="{ 'filter-button--active': activeFilter === 'all' }"
        @click="setFilter('all')"
      >
        Все работы
      </button>
      
      <button
        v-for="tag in tags"
        :key="tag"
        class="filter-button"
        :class="{ 'filter-button--active': activeFilter === tag }"
        @click="setFilter(tag)"
      >
        {{ tag }}
      </button>
    </div>
  </div>
</template>

<script setup>
// Пропсы
const props = defineProps({
  tags: {
    type: Array,
    required: true,
    default: () => []
  },
  activeFilter: {
    type: String,
    default: 'all'
  }
})

// Emit события
const emit = defineEmits(['filter-changed'])

// Установка фильтра
const setFilter = (tag) => {
  emit('filter-changed', tag)
}
</script>

<style scoped>
.portfolio-filters {
  margin-bottom: 40px;
}

.filters-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
}

.filter-button {
  padding: 10px 24px;
  background: #f5f5f5;
  border: 2px solid transparent;
  border-radius: 30px;
  font-size: 16px;
  color: #666;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 500;
  outline: none;
}

.filter-button:hover {
  background: #e0e0e0;
  transform: translateY(-2px);
}

.filter-button--active {
  background: #007bff;
  color: white;
  border-color: #007bff;
}

/* Адаптивность */
@media (max-width: 768px) {
  .filters-container {
    gap: 8px;
  }
  
  .filter-button {
    padding: 8px 16px;
    font-size: 14px;
  }
}

@media (max-width: 480px) {
  .filters-container {
    overflow-x: auto;
    justify-content: flex-start;
    padding-bottom: 10px;
  }
}
</style>