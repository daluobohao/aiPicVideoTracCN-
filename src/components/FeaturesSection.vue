<template>
  <section id="features" class="features-section">
    <div class="container">
      <h2 class="section-title">Raphael AI 图像生成器的主要特点</h2>
      <p class="section-subtitle">
        体验下一代 AI 图像生成——Raphael AI 图像生成器——强大、免费且注重隐私。
      </p>
      
      <div class="features-grid">
        <div v-for="feature in features" :key="feature.title" class="feature-card card">
          <div class="feature-icon">{{ feature.icon }}</div>
          <h3 class="feature-title">{{ feature.title }}</h3>
          <p class="feature-desc">{{ feature.description }}</p>
        </div>
      </div>
      
      <div class="advanced-features">
        <h2 class="section-title">Raphael AI 图像生成器的先进功能</h2>
        <p class="section-subtitle">
          体验 Raphael AI 图像生成器与 AI Image Editor 带来的强大创作能力
        </p>
        
        <div class="advanced-content">
          <div class="advanced-text">
            <h3>⚡ 闪电般快速的生成</h3>
            <p>
              Raphael AI 图像生成器采用先进的图像生成引擎，以出色速度创建专业级图像。
              非常适合快速原型设计和创意工作流程，它能在几秒钟内生成令人惊艳的视觉效果，
              同时保持卓越质量。
            </p>
          </div>
          <div class="advanced-image">
            <img 
              src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=futuristic%20ai%20art%20generation%20workflow%20creative%20studio&image_size=square_hd" 
              alt="生成的 AI 艺术作品展示" 
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { features } from '../data/mockData'
</script>

<style scoped>
.features-section {
  padding: 80px 0;
  background: linear-gradient(to bottom, var(--bg-dark), var(--bg-card) 50%, var(--bg-dark));
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin-top: 48px;
}

.feature-card {
  padding: 32px;
  text-align: left;
}

.feature-icon {
  font-size: 40px;
  margin-bottom: 20px;
}

.feature-title {
  font-size: 1.3rem;
  font-weight: 600;
  margin-bottom: 12px;
}

.feature-desc {
  color: var(--text-secondary);
  font-size: 14px;
  line-height: 1.7;
}

.advanced-features {
  margin-top: 100px;
}

.advanced-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
  margin-top: 48px;
}

.advanced-text h3 {
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 20px;
}

.advanced-text p {
  color: var(--text-secondary);
  font-size: 15px;
  line-height: 1.8;
}

.advanced-image {
  border-radius: var(--radius-lg);
  overflow: hidden;
  aspect-ratio: 1;
}

.advanced-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

@media (max-width: 1024px) {
  .features-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .advanced-content {
    grid-template-columns: 1fr;
    gap: 40px;
  }
}

@media (max-width: 640px) {
  .features-grid {
    grid-template-columns: 1fr;
  }
  
  .feature-card {
    padding: 24px;
  }
}
</style>
