<template>
  <section class="templates-section">
    <div class="container">
      <h2 class="section-title">发现新内容</h2>
      
      <div class="templates-grid">
        <div 
          v-for="template in templates" 
          :key="template.id" 
          class="template-item"
          @click="useTemplate(template)"
        >
          <div class="template-image">
            <img :src="template.image" :alt="template.title" loading="lazy" />
          </div>
          <p class="template-title">{{ template.title }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { templates } from '../data/mockData'

const emit = defineEmits(['use-template'])

function useTemplate(template) {
  emit('use-template', template)
}
</script>

<style scoped>
.templates-section {
  padding: 80px 0;
}

.templates-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.template-item {
  cursor: pointer;
  text-align: center;
  transition: transform 0.3s ease;
}

.template-item:hover {
  transform: translateY(-6px);
}

.template-image {
  aspect-ratio: 1;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--bg-card);
  margin-bottom: 14px;
}

.template-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.template-item:hover .template-image img {
  transform: scale(1.08);
}

.template-title {
  font-size: 14px;
  font-weight: 500;
  line-height: 1.4;
}

@media (max-width: 1024px) {
  .templates-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .templates-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }
}
</style>
