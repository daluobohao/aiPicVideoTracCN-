<template>
  <header class="header">
    <div class="container header-container">
      <div class="logo">
        <div class="logo-icon">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="14" fill="url(#gradient)" />
            <path d="M10 20L14 12L18 18L22 10" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
            <defs>
              <linearGradient id="gradient" x1="0" y1="0" x2="32" y2="32">
                <stop stop-color="#6366f1"/>
                <stop offset="0.5" stop-color="#8b5cf6"/>
                <stop offset="1" stop-color="#ec4899"/>
              </linearGradient>
            </defs>
          </svg>
        </div>
        <span class="logo-text">Raphael AI</span>
      </div>
      <nav class="nav">
        <a href="#" class="nav-link">Try Raphael AI</a>
        <a href="#features" class="nav-link">功能</a>
        <a href="#pricing" class="nav-link">定价</a>
        <a href="#partners" class="nav-link">合作伙伴</a>
      </nav>
      <div class="header-actions">
        <button class="btn-secondary">登录</button>
        <button class="btn-primary">免费开始</button>
      </div>
      <button class="mobile-menu-btn" @click="mobileMenuOpen = !mobileMenuOpen">
        <span v-if="!mobileMenuOpen">☰</span>
        <span v-else>✕</span>
      </button>
    </div>
    <div v-if="mobileMenuOpen" class="mobile-menu">
      <nav class="mobile-nav">
        <a href="#" class="mobile-nav-link">Try Raphael AI</a>
        <a href="#features" class="mobile-nav-link">功能</a>
        <a href="#pricing" class="mobile-nav-link">定价</a>
        <a href="#partners" class="mobile-nav-link">合作伙伴</a>
        <div class="mobile-actions">
          <button class="btn-secondary">登录</button>
          <button class="btn-primary">免费开始</button>
        </div>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'

const mobileMenuOpen = ref(false)
</script>

<style scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: rgba(10, 10, 10, 0.8);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--border-color);
}

.header-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 72px;
  padding: 0 24px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
  font-weight: 700;
  font-size: 20px;
}

.logo-icon {
  display: flex;
  align-items: center;
  justify-content: center;
}

.logo-text {
  background: var(--accent-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.nav {
  display: flex;
  align-items: center;
  gap: 32px;
}

.nav-link {
  color: var(--text-secondary);
  text-decoration: none;
  font-size: 15px;
  font-weight: 500;
  transition: color 0.2s;
}

.nav-link:hover {
  color: var(--text-primary);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.mobile-menu-btn {
  display: none;
  background: none;
  color: var(--text-primary);
  font-size: 24px;
  padding: 8px;
}

.mobile-menu {
  display: none;
  background: var(--bg-dark);
  border-top: 1px solid var(--border-color);
}

.mobile-nav {
  display: flex;
  flex-direction: column;
  padding: 16px 24px;
  gap: 16px;
}

.mobile-nav-link {
  color: var(--text-secondary);
  text-decoration: none;
  padding: 12px 0;
  font-size: 16px;
}

.mobile-actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid var(--border-color);
}

@media (max-width: 1024px) {
  .nav,
  .header-actions {
    display: none;
  }
  
  .mobile-menu-btn {
    display: block;
  }
  
  .mobile-menu {
    display: block;
  }
}
</style>
