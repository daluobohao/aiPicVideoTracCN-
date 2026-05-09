<template>
  <section class="inspiration-section">
    <div class="container">
      <h2 class="section-title">获取灵感</h2>
      <p class="section-subtitle">从 Raphael 的创作中获取灵感</p>
      
      <div class="gallery-wrapper">
        <button class="nav-btn nav-prev" @click="prevPage" :disabled="currentPage === 0">
          ← 上一张
        </button>
        
        <div class="gallery-grid">
          <div 
            v-for="item in currentItems" 
            :key="item.id" 
            class="gallery-item"
            @click="usePrompt(item.prompt)"
          >
            <div class="gallery-image">
              <img :src="item.image" alt="" loading="lazy" />
              <div class="gallery-overlay">
                <span class="use-prompt-btn">点击使用</span>
              </div>
            </div>
            <p class="gallery-prompt">{{ truncateText(item.prompt, 60) }}</p>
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
import { inspirationGallery } from '../data/mockData'

const emit = defineEmits(['use-prompt'])

const currentPage = ref(0)
const itemsPerPage = 8

const totalPages = computed(() => {
  return Math.ceil(inspirationGallery.length / itemsPerPage)
})

const isLastPage = computed(() => {
  return currentPage.value >= totalPages.value - 1
})

const currentItems = computed(() => {
  const start = currentPage.value * itemsPerPage
  const end = start + itemsPerPage
  return inspirationGallery.slice(start, end)
})

function truncateText(text, maxLength) {
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength) + '...'
}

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

function usePrompt(prompt) {
  emit('use-prompt', prompt)
}
</script>

<style scoped>
.inspiration-section {
  padding: 80px 0;
}

.gallery-wrapper {
  display: flex;
  align-items: center;
  gap: 20px;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  flex: 1;
}

.gallery-item {
  cursor: pointer;
  transition: transform 0.3s ease;
}

.gallery-item:hover {
  transform: translateY(-4px);
}

.gallery-image {
  position: relative;
  aspect-ratio: 1;
  border-radius: var(--radius-md);
  overflow: hidden;
  background: var(--bg-card);
}

.gallery-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.gallery-item:hover .gallery-image img {
  transform: scale(1.05);
}

.gallery-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent 50%);
  opacity: 0;
  transition: opacity 0.3s ease;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding-bottom: 20px;
}

.gallery-item:hover .gallery-overlay {
  opacity: 1;
}

.use-prompt-btn {
  background: var(--primary-color);
  color: white;
  padding: 8px 20px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 500;
}

.gallery-prompt {
  margin-top: 10px;
  font-size: 12px;
  color: var(--text-secondary);
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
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
  .gallery-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .nav-btn {
    display: none;
  }
}

@media (max-width: 640px) {
  .gallery-grid {
    grid-template-columns: 1fr;
  }
}
</style>
