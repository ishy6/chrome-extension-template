<template>
  <div class="popup-container">
    <div class="header">
      <h1>🔌 Web</h1>
    </div>

    <div class="content">
      <div class="info-card">
        <div class="info-text">
          <p class="label">📄 当前页面：</p>
          <p class="url">{{ currentUrl || "加载中..." }}</p>
        </div>
      </div>

      <div class="counter-section">
        <p class="counter-label">点击次数：</p>
        <p class="counter-value">{{ count }}</p>
        <button class="btn-primary" @click="handleIncrement">增加计数</button>
      </div>

      <button class="btn-secondary" @click="handleSendMessage">
        ⚙️ 发送消息到页面
      </button>
    </div>

    <div class="footer">
      <p>由 Vite + Vue 3 + TypeScript 构建</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";

const currentUrl = ref<string>("");
const count = ref<number>(0);

onMounted(() => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0]?.url) {
      currentUrl.value = tabs[0].url;
    }
  });

  chrome.storage.local.get(["count"], (result) => {
    count.value = result.count || 0;
  });
});

const handleIncrement = () => {
  const newCount = count.value + 1;
  count.value = newCount;
  chrome.storage.local.set({ count: newCount });
};

const handleSendMessage = () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0]?.id) {
      chrome.tabs.sendMessage(tabs[0].id, {
        type: "GREETING",
        message: "你好，来自插件！",
      });
    }
  });
};
</script>

<style scoped>
.popup-container {
  width: 100%;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  display: flex;
  flex-direction: column;
}

.header {
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 12px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
}

.header h1 {
  font-size: 20px;
  font-weight: 600;
}

.content {
  flex: 1;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.info-card {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 16px;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.info-text {
  flex: 1;
  overflow: hidden;
}

.label {
  font-size: 12px;
  opacity: 0.8;
  margin-bottom: 4px;
}

.url {
  font-size: 13px;
  word-break: break-all;
  line-height: 1.4;
}

.counter-section {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 20px;
  text-align: center;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.counter-label {
  font-size: 14px;
  opacity: 0.9;
  margin-bottom: 8px;
}

.counter-value {
  font-size: 48px;
  font-weight: 700;
  margin-bottom: 16px;
}

.btn-primary,
.btn-secondary {
  width: 100%;
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.btn-primary {
  background: white;
  color: #667eea;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.btn-secondary {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.3);
}

.footer {
  padding: 16px 24px;
  text-align: center;
  font-size: 12px;
  opacity: 0.7;
  background: rgba(0, 0, 0, 0.1);
}
</style>
