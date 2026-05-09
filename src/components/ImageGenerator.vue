<template>
  <section class="generator-section">
    <div class="container">
      <div class="generator-wrapper">
        <h2 class="generator-title">AI 图像生成器</h2>
        <p class="generator-subtitle">点这里可切换到 🍌 Nano Banana 2</p>
        
        <div class="generator-card">
          <div class="generator-main">
            <div class="upload-section" v-if="!referenceImage" @click="triggerUpload">
              <div class="upload-icon">📷</div>
              <span class="upload-text">上传参考图</span>
              <input 
                ref="fileInput" 
                type="file" 
                accept="image/*" 
                class="file-input" 
                @change="handleFileUpload"
              />
            </div>
            
            <div class="reference-preview" v-else>
              <img :src="referenceImage" alt="参考图" />
              <button class="remove-reference" @click="removeReference">✕</button>
            </div>
            
            <div class="prompt-section">
              <textarea 
                v-model="prompt" 
                placeholder="描述您想生成的图像..." 
                class="prompt-input"
                rows="3"
                @input="checkCanGenerate"
              ></textarea>
              
              <div class="options-bar">
                <div class="ratio-selector">
                  <button 
                    v-for="ratio in aspectRatios" 
                    :key="ratio.id"
                    class="ratio-btn"
                    :class="{ active: selectedRatio === ratio.id }"
                    @click="selectedRatio = ratio.id"
                  >
                    {{ ratio.label }}
                  </button>
                </div>
                
                <div class="style-controls">
                  <div class="control-dropdown" :class="{ open: showStyleDropdown }">
                    <button class="control-btn" @click="toggleDropdown('style')">
                      {{ selectedStyle }}
                      <span class="dropdown-arrow">▼</span>
                    </button>
                    <div class="dropdown-menu" v-if="showStyleDropdown">
                      <button 
                        v-for="style in styles" 
                        :key="style.id"
                        class="dropdown-item"
                        @click="selectStyle(style.name)"
                      >
                        <span class="style-icon">{{ style.icon }}</span>
                        {{ style.name }}
                      </button>
                    </div>
                  </div>
                  
                  <div class="control-dropdown" :class="{ open: showColorDropdown }">
                    <button class="control-btn" @click="toggleDropdown('color')">
                      {{ selectedColor }}
                      <span class="dropdown-arrow">▼</span>
                    </button>
                    <div class="dropdown-menu" v-if="showColorDropdown">
                      <button 
                        v-for="color in colorOptions" 
                        :key="color.id"
                        class="dropdown-item"
                        @click="selectColor(color.name)"
                      >
                        <span class="color-dot" :style="{ backgroundColor: color.color }"></span>
                        {{ color.name }}
                      </button>
                    </div>
                  </div>
                  
                  <div class="control-dropdown" :class="{ open: showLightingDropdown }">
                    <button class="control-btn" @click="toggleDropdown('lighting')">
                      {{ selectedLighting }}
                      <span class="dropdown-arrow">▼</span>
                    </button>
                    <div class="dropdown-menu" v-if="showLightingDropdown">
                      <button 
                        v-for="light in lightingOptions" 
                        :key="light.id"
                        class="dropdown-item"
                        @click="selectLighting(light.name)"
                      >
                        <span class="style-icon">{{ light.icon }}</span>
                        {{ light.name }}
                      </button>
                    </div>
                  </div>
                  
                  <div class="control-dropdown" :class="{ open: showCompositionDropdown }">
                    <button class="control-btn" @click="toggleDropdown('composition')">
                      {{ selectedComposition }}
                      <span class="dropdown-arrow">▼</span>
                    </button>
                    <div class="dropdown-menu" v-if="showCompositionDropdown">
                      <button 
                        v-for="comp in compositionOptions" 
                        :key="comp.id"
                        class="dropdown-item"
                        @click="selectComposition(comp.name)"
                      >
                        <span class="style-icon">{{ comp.icon }}</span>
                        {{ comp.name }}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="generator-footer">
            <div class="footer-left">
              <div class="model-selector">
                <button class="model-btn" @click="showModelDropdown = !showModelDropdown">
                  <span class="model-label">Model:</span>
                  <span class="model-name">{{ selectedModel }}</span>
                  <span class="dropdown-arrow">▼</span>
                </button>
                <div class="model-dropdown" v-if="showModelDropdown">
                  <button 
                    v-for="model in models" 
                    :key="model.id"
                    class="model-dropdown-item"
                    :class="{ active: selectedModel === model.name }"
                    @click="selectModel(model.name)"
                  >
                    <span class="model-name">{{ model.name }}</span>
                    <span class="model-desc">{{ model.description }}</span>
                  </button>
                </div>
              </div>
              
              <div class="toggle-options">
                <button 
                  class="toggle-btn" 
                  :class="{ active: quickMode }"
                  @click="quickMode = !quickMode"
                >
                  ⚡ 快速模式
                </button>
                <button 
                  class="toggle-btn"
                  :class="{ active: showNegativePrompt }"
                  @click="showNegativePrompt = !showNegativePrompt"
                >
                  负面提示词
                </button>
              </div>
            </div>
            
            <div class="footer-right">
              <button 
                class="generate-btn" 
                :disabled="!canGenerate || isGenerating"
                @click="generateImage"
              >
                <span v-if="!isGenerating">{{ generatingProgress }}%</span>
                <span v-else class="loading-spinner"></span>
                生成 Free
              </button>
            </div>
          </div>
          
          <div v-if="showNegativePrompt" class="negative-prompt-section">
            <textarea 
              v-model="negativePrompt" 
              placeholder="负面提示词：描述不想要的元素..." 
              class="negative-prompt-input"
              rows="2"
            ></textarea>
          </div>
        </div>
        
        <div v-if="generatedResult" class="result-section">
          <h3 class="result-title">生成结果</h3>
          <div class="result-image">
            <img :src="generatedResult" alt="生成的图像" />
            <div class="result-actions">
              <button class="result-btn">📥 下载</button>
              <button class="result-btn">↻ 重新生成</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { models, aspectRatios, styles, colorOptions, lightingOptions, compositionOptions } from '../data/mockData'

const fileInput = ref(null)
const referenceImage = ref(null)
const prompt = ref('')
const negativePrompt = ref('')
const selectedRatio = ref('1:1')
const selectedStyle = ref('无风格')
const selectedColor = ref('无色彩')
const selectedLighting = ref('无光照')
const selectedComposition = ref('无构图')
const selectedModel = ref('Raphael Basic')
const quickMode = ref(false)
const showNegativePrompt = ref(false)
const showModelDropdown = ref(false)
const showStyleDropdown = ref(false)
const showColorDropdown = ref(false)
const showLightingDropdown = ref(false)
const showCompositionDropdown = ref(false)
const isGenerating = ref(false)
const generatingProgress = ref(0)
const generatedResult = ref(null)

const canGenerate = computed(() => {
  return prompt.value.trim().length > 0
})

function checkCanGenerate() {
}

function triggerUpload() {
  fileInput.value?.click()
}

function handleFileUpload(e) {
  const file = e.target.files?.[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = (ev) => {
      referenceImage.value = ev.target?.result
    }
    reader.readAsDataURL(file)
  }
}

function removeReference() {
  referenceImage.value = null
  if (fileInput.value) {
    fileInput.value.value = ''
  }
}

function toggleDropdown(type) {
  showStyleDropdown.value = false
  showColorDropdown.value = false
  showLightingDropdown.value = false
  showCompositionDropdown.value = false
  showModelDropdown.value = false
  
  if (type === 'style') showStyleDropdown.value = true
  if (type === 'color') showColorDropdown.value = true
  if (type === 'lighting') showLightingDropdown.value = true
  if (type === 'composition') showCompositionDropdown.value = true
}

function selectStyle(name) {
  selectedStyle.value = name
  showStyleDropdown.value = false
}

function selectColor(name) {
  selectedColor.value = name
  showColorDropdown.value = false
}

function selectLighting(name) {
  selectedLighting.value = name
  showLightingDropdown.value = false
}

function selectComposition(name) {
  selectedComposition.value = name
  showCompositionDropdown.value = false
}

function selectModel(name) {
  selectedModel.value = name
  showModelDropdown.value = false
}

async function generateImage() {
  if (!canGenerate.value || isGenerating.value) return
  
  isGenerating.value = true
  generatingProgress.value = 0
  
  const interval = setInterval(() => {
    generatingProgress.value += Math.random() * 15
    if (generatingProgress.value > 100) {
      generatingProgress.value = 100
      clearInterval(interval)
    }
  }, 300)
  
  await new Promise(resolve => setTimeout(resolve, 2500))
  
  clearInterval(interval)
  generatingProgress.value = 100
  
  const encodedPrompt = encodeURIComponent(prompt.value)
  generatedResult.value = `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${encodedPrompt}&image_size=square_hd`
  
  isGenerating.value = false
}

function handleClickOutside(e) {
  const target = e.target
  if (!target.closest('.control-dropdown') && !target.closest('.model-selector')) {
    showStyleDropdown.value = false
    showColorDropdown.value = false
    showLightingDropdown.value = false
    showCompositionDropdown.value = false
    showModelDropdown.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})

defineExpose({
  prompt,
  selectedStyle
})
</script>

<style scoped>
.generator-section {
  padding: 40px 0 60px;
  position: relative;
  z-index: 2;
}

.generator-wrapper {
  max-width: 900px;
  margin: 0 auto;
}

.generator-title {
  text-align: center;
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 8px;
}

.generator-subtitle {
  text-align: center;
  color: var(--text-secondary);
  font-size: 14px;
  margin-bottom: 32px;
}

.generator-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 24px;
  box-shadow: var(--shadow-lg);
}

.generator-main {
  display: flex;
  gap: 16px;
  margin-bottom: 20px;
}

.upload-section {
  width: 120px;
  height: 120px;
  border: 2px dashed var(--border-color);
  border-radius: var(--radius-md);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  flex-shrink: 0;
}

.upload-section:hover {
  border-color: var(--primary-color);
  background: rgba(99, 102, 241, 0.1);
}

.upload-icon {
  font-size: 32px;
  margin-bottom: 8px;
}

.upload-text {
  font-size: 12px;
  color: var(--text-secondary);
  text-align: center;
}

.file-input {
  display: none;
}

.reference-preview {
  width: 120px;
  height: 120px;
  position: relative;
  border-radius: var(--radius-md);
  overflow: hidden;
  flex-shrink: 0;
}

.reference-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.remove-reference {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 24px;
  height: 24px;
  background: rgba(0, 0, 0, 0.7);
  border-radius: 50%;
  color: white;
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.prompt-section {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.prompt-input {
  width: 100%;
  padding: 16px;
  background: var(--bg-dark);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  color: var(--text-primary);
  font-size: 15px;
  resize: none;
  transition: border-color 0.2s;
}

.prompt-input:focus {
  border-color: var(--primary-color);
}

.prompt-input::placeholder {
  color: var(--text-secondary);
}

.options-bar {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ratio-selector {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.ratio-btn {
  padding: 8px 16px;
  background: var(--bg-dark);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
  font-size: 13px;
  transition: all 0.2s;
}

.ratio-btn.active {
  background: var(--primary-color);
  border-color: var(--primary-color);
  color: white;
}

.ratio-btn:hover:not(.active) {
  border-color: var(--primary-color);
  color: var(--text-primary);
}

.style-controls {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.control-dropdown {
  position: relative;
}

.control-btn {
  padding: 8px 14px;
  background: var(--bg-dark);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  color: var(--text-primary);
  font-size: 13px;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s;
}

.control-btn:hover {
  border-color: var(--primary-color);
}

.dropdown-arrow {
  font-size: 10px;
  opacity: 0.6;
}

.dropdown-menu {
  position: absolute;
  top: 100%;
  left: 0;
  margin-top: 4px;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 8px;
  min-width: 160px;
  box-shadow: var(--shadow-lg);
  z-index: 100;
  max-height: 300px;
  overflow-y: auto;
}

.dropdown-item {
  width: 100%;
  padding: 10px 12px;
  background: none;
  border-radius: var(--radius-sm);
  color: var(--text-primary);
  font-size: 13px;
  display: flex;
  align-items: center;
  gap: 10px;
  text-align: left;
}

.dropdown-item:hover {
  background: var(--bg-card-hover);
}

.style-icon {
  font-size: 16px;
}

.color-dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 1px solid var(--border-color);
}

.generator-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 20px;
  border-top: 1px solid var(--border-color);
  flex-wrap: wrap;
  gap: 16px;
}

.footer-left {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.model-selector {
  position: relative;
}

.model-btn {
  padding: 10px 16px;
  background: var(--bg-dark);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  color: var(--text-primary);
  font-size: 13px;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.2s;
}

.model-btn:hover {
  border-color: var(--primary-color);
}

.model-label {
  color: var(--text-secondary);
}

.model-name {
  font-weight: 500;
}

.model-dropdown {
  position: absolute;
  bottom: 100%;
  left: 0;
  margin-bottom: 8px;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 8px;
  min-width: 240px;
  box-shadow: var(--shadow-lg);
  z-index: 100;
}

.model-dropdown-item {
  width: 100%;
  padding: 12px;
  background: none;
  border-radius: var(--radius-sm);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  text-align: left;
  transition: background 0.2s;
}

.model-dropdown-item:hover,
.model-dropdown-item.active {
  background: var(--bg-card-hover);
}

.model-desc {
  font-size: 12px;
  color: var(--text-secondary);
}

.toggle-options {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.toggle-btn {
  padding: 8px 14px;
  background: var(--bg-dark);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
  font-size: 13px;
  transition: all 0.2s;
}

.toggle-btn.active {
  background: rgba(99, 102, 241, 0.2);
  border-color: var(--primary-color);
  color: var(--text-primary);
}

.toggle-btn:hover {
  border-color: var(--primary-color);
}

.footer-right {
  display: flex;
  align-items: center;
}

.generate-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 32px;
  background: var(--accent-gradient);
  border: none;
  border-radius: var(--radius-md);
  color: white;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: 0 4px 20px rgba(99, 102, 241, 0.4);
}

.generate-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 30px rgba(99, 102, 241, 0.5);
}

.generate-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.loading-spinner {
  width: 18px;
  height: 18px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.negative-prompt-section {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid var(--border-color);
}

.negative-prompt-input {
  width: 100%;
  padding: 12px 16px;
  background: var(--bg-dark);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  color: var(--text-primary);
  font-size: 14px;
  resize: none;
}

.negative-prompt-input::placeholder {
  color: var(--text-secondary);
}

.result-section {
  margin-top: 32px;
}

.result-title {
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 16px;
}

.result-image {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 16px;
  text-align: center;
}

.result-image img {
  max-width: 100%;
  max-height: 512px;
  border-radius: var(--radius-md);
  margin-bottom: 16px;
}

.result-actions {
  display: flex;
  justify-content: center;
  gap: 12px;
}

.result-btn {
  padding: 10px 24px;
  background: var(--bg-dark);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  color: var(--text-primary);
  font-size: 14px;
  transition: all 0.2s;
}

.result-btn:hover {
  border-color: var(--primary-color);
  background: var(--bg-card-hover);
}

@media (max-width: 768px) {
  .generator-main {
    flex-direction: column;
  }
  
  .upload-section,
  .reference-preview {
    width: 100%;
    height: 150px;
  }
  
  .generator-footer {
    flex-direction: column;
    align-items: stretch;
  }
  
  .footer-left {
    justify-content: center;
  }
  
  .footer-right {
    justify-content: center;
  }
  
  .generate-btn {
    width: 100%;
    justify-content: center;
  }
}
</style>
