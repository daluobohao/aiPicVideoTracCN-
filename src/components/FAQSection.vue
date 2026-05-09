<template>
  <section class="faq-section">
    <div class="container">
      <h2 class="section-title">常见问题</h2>
      <p class="section-subtitle">
        还有其他问题吗？请通过 support@raphael.app 联系我们
      </p>
      
      <div class="faq-list">
        <div 
          v-for="faq in faqs" 
          :key="faq.id" 
          class="faq-item"
          :class="{ open: openId === faq.id }"
        >
          <button class="faq-question" @click="toggleFaq(faq.id)">
            <h3>{{ faq.question }}</h3>
            <span class="toggle-icon">{{ openId === faq.id ? '−' : '+' }}</span>
          </button>
          <div class="faq-answer">
            <p>{{ faq.answer }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { faqs } from '../data/mockData'

const openId = ref(null)

function toggleFaq(id) {
  openId.value = openId.value === id ? null : id
}
</script>

<style scoped>
.faq-section {
  padding: 80px 0;
  background: linear-gradient(to bottom, var(--bg-dark), var(--bg-card) 50%, var(--bg-dark));
}

.faq-list {
  max-width: 800px;
  margin: 0 auto;
}

.faq-item {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  margin-bottom: 16px;
  overflow: hidden;
  transition: all 0.3s ease;
}

.faq-item.open {
  border-color: var(--primary-color);
}

.faq-question {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px;
  background: none;
  color: var(--text-primary);
  text-align: left;
}

.faq-question h3 {
  font-size: 16px;
  font-weight: 600;
  flex: 1;
  padding-right: 20px;
}

.toggle-icon {
  font-size: 24px;
  color: var(--text-secondary);
  transition: transform 0.3s ease;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-dark);
  border-radius: 50%;
}

.faq-answer {
  padding: 0 24px;
  max-height: 0;
  overflow: hidden;
  transition: all 0.3s ease;
}

.faq-item.open .faq-answer {
  max-height: 300px;
  padding-bottom: 24px;
}

.faq-answer p {
  color: var(--text-secondary);
  line-height: 1.8;
  font-size: 15px;
}

@media (max-width: 640px) {
  .faq-question {
    padding: 20px;
  }
  
  .faq-question h3 {
    font-size: 14px;
  }
  
  .faq-item.open .faq-answer {
    padding-bottom: 20px;
  }
}
</style>
