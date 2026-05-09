<template>
  <section class="testimonials-section">
    <div class="container">
      <h2 class="section-title">深受数百万人信赖</h2>
      <p class="section-subtitle">加入全球最大的免费 AI 图像生成器社区</p>
      
      <div class="testimonials-header">
        <h3 class="testimonials-title">用户对 Raphael AI 的评价</h3>
        <p class="testimonials-subtitle">
          看看创作者如何使用 Raphael AI 和 AI Image Editor 提高生产力
        </p>
        <div class="rating-summary">
          <span class="stars">★★★★★</span>
          <span class="rating-text">基于 25,017+ 位用户评分，平均 4.9/5 分。</span>
        </div>
      </div>
      
      <div class="testimonials-grid">
        <div v-for="testimonial in testimonials" :key="testimonial.id" class="testimonial-card card">
          <div class="testimonial-header">
            <img :src="testimonial.avatar" :alt="testimonial.name" class="avatar" />
            <div class="user-info">
              <h4 class="user-name">{{ testimonial.name }}</h4>
              <p class="user-role">{{ testimonial.role }}</p>
            </div>
            <div class="rating">
              <span v-for="i in testimonial.rating" :key="i" class="star">★</span>
            </div>
          </div>
          <p class="testimonial-content">"{{ testimonial.content }}"</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { testimonials } from '../data/mockData'
</script>

<style scoped>
.testimonials-section {
  padding: 80px 0;
}

.testimonials-header {
  text-align: center;
  margin-bottom: 48px;
}

.testimonials-title {
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 12px;
}

.testimonials-subtitle {
  color: var(--text-secondary);
  margin-bottom: 20px;
}

.rating-summary {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.stars {
  color: #fbbf24;
  font-size: 20px;
}

.rating-text {
  color: var(--text-secondary);
  font-size: 14px;
}

.testimonials-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.testimonial-card {
  padding: 28px;
}

.testimonial-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 20px;
}

.avatar {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  object-fit: cover;
}

.user-info {
  flex: 1;
}

.user-name {
  font-weight: 600;
  font-size: 15px;
}

.user-role {
  color: var(--text-secondary);
  font-size: 13px;
}

.rating {
  color: #fbbf24;
}

.testimonial-content {
  color: var(--text-secondary);
  line-height: 1.7;
  font-size: 14px;
}

@media (max-width: 1024px) {
  .testimonials-grid {
    grid-template-columns: 1fr;
    max-width: 500px;
    margin: 0 auto;
  }
}
</style>
