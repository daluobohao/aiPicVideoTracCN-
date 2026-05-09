<template>
  <div class="app">
    <Header />
    
    <main>
      <Hero />
      
      <ImageGenerator 
        ref="imageGeneratorRef"
      />
      
      <InspirationGallery 
        @use-prompt="handleUsePrompt"
      />
      
      <StylesGallery 
        @select-style="handleSelectStyle"
      />
      
      <TemplatesGallery 
        @use-template="handleUseTemplate"
      />
      
      <FeaturesSection />
      
      <TestimonialsSection />
      
      <FAQSection />
    </main>
    
    <FooterSection />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Header from './components/Header.vue'
import Hero from './components/Hero.vue'
import ImageGenerator from './components/ImageGenerator.vue'
import InspirationGallery from './components/InspirationGallery.vue'
import StylesGallery from './components/StylesGallery.vue'
import TemplatesGallery from './components/TemplatesGallery.vue'
import FeaturesSection from './components/FeaturesSection.vue'
import TestimonialsSection from './components/TestimonialsSection.vue'
import FAQSection from './components/FAQSection.vue'
import FooterSection from './components/FooterSection.vue'

const imageGeneratorRef = ref(null)

function handleUsePrompt(prompt) {
  if (imageGeneratorRef.value) {
    imageGeneratorRef.value.prompt = prompt
    window.scrollTo({ top: 200, behavior: 'smooth' })
  }
}

function handleSelectStyle(style) {
  if (imageGeneratorRef.value) {
    imageGeneratorRef.value.selectedStyle = style.name
  }
}

function handleUseTemplate(template) {
  if (imageGeneratorRef.value) {
    imageGeneratorRef.value.prompt = template.prompt
    window.scrollTo({ top: 200, behavior: 'smooth' })
  }
}
</script>

<style scoped>
.app {
  min-height: 100vh;
}

main {
  position: relative;
  z-index: 1;
}
</style>
