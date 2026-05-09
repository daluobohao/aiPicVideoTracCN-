<template>
  <section class="styles-section">
    <div class="container">
      <h2 class="section-title">尝试一种风格</h2>
      
      <div class="gallery-wrapper">
        <button class="nav-btn nav-prev" @click="prevPage" :disabled="currentPage === 0">
          ← 上一张
        </button>
        
        <div class="styles-grid">
          <div 
            v-for="style in currentItems" 
            :key="style.id" 
            class="style-item"
            @click="selectStyle(style)"
          >
            <div class="style-image">
              <img :src="style.image" :alt="style.name" loading="lazy" />
              <div class="style-overlay">
                <span class="style-icon">{{ style.icon }}</span>
              </div>
            </div>
            <p class="style-name">{{ style.name }}</p>
          </div>
        </div>
        
        <button class="nav-btn nav-next" @click="nextPage" :disabled="isLastPage">
          下一张 →
        </button>
      </div>
      
      <div class="pagination">
        <span 
          v-for="(_, index) in totalPages" 
          :key="index"
          class="pagination-dot"
          :class="{ active: currentPage === index }"
          @click="goToPage(index)"
        ></span>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { styleGallery } from '../data/mockData'

const emit = defineEmits(['select-style'])

const currentPage = ref(0)
const itemsPerPage = 8

const totalPages = computed(() => {
  return Math.ceil(styleGallery.length / itemsPerPage)
})

const isLastPage = computed(() => {
  return currentPage.value >= totalPages.value - 1
})

const currentItems = computed(() => {
  const start = currentPage.value * itemsPerPage
  const end = start + itemsPerPage
  return styleGallery.slice(start, end)
})

function prevPage() {
  if (currentPage.value > 0) {
    currentPage.value--
  }
}

function nextPage() {
  if (currentPage.value < totalPages.value - 1) {
    currentPage.value++
  }
}

function goToPage(index) {
  currentPage.value = index
}

function selectStyle(style) {
  emit('select-style', style)
}
</script>

<style scoped>
.styles-section {
  padding: 80px 0;
}

.gallery-wrapper {
  display: flex;
  align-items: center;
  gap: 20px;
}

.styles-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  flex: 1;
}

.style-item {
  cursor: pointer;
  text-align: center;
  transition: transform 0.3s ease;
}

.style-item:hover {
  transform: translateY(-4px);
}

.style-image {
  position: relative;
  aspect-ratio: 1;
  border-radius: var(--radius-md);
  overflow: hidden;
  background: var(--bg-card);
  margin-bottom: 12px;
}

.style-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.style-item:hover .style-image img {
  transform: scale(1.05);
}

.style-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.7), transparent);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.style-item:hover .style-overlay {
  opacity: 1;
}

.style-icon {
  font-size: 32px;
}

.style-name {
  font-size: 14px;
  font-weight: 500;
}

.nav-btn {
  padding: 12px 16px;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  color: var(--text-primary);
  font-size: 13px;
  white-space: nowrap;
  transition: all 0.2s;
}

.nav-btn:hover:not(:disabled) {
  border-color: var(--primary-color);
  background: var(--bg-card-hover);
}

.nav-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.pagination {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 32px;
}

.pagination-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--border-color);
  cursor: pointer;
  transition: all 0.2s;
}

.pagination-dot.active {
  background: var(--primary-color);
  width: 24px;
  border-radius: 4px;
}

@media (max-width: 1024px) {
  .styles-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .nav-btn {
    display: none;
  }
}

@media (max-width: 640px) {
  .styles-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
