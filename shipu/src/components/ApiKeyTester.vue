<template>
  <div class="card shadow-sm">
    <div class="card-body">
      <h5 class="card-title mb-3">
        <i class="bi bi-shield-check"></i> API Key 测试工具
      </h5>

      <div class="alert alert-info small">
        <i class="bi bi-info-circle"></i>
        使用此工具测试你的 DeepSeek API Key 是否有效
      </div>

      <!-- API Key 输入 -->
      <div class="mb-3">
        <label class="form-label">DeepSeek API Key</label>
        <div class="input-group">
          <input
            v-model="apiKey"
            :type="showKey ? 'text' : 'password'"
            class="form-control"
            placeholder="sk-xxxxxxxxxxxxxxxx"
          />
          <button
            class="btn btn-outline-secondary"
            type="button"
            @click="showKey = !showKey"
          >
            <i class="bi" :class="showKey ? 'bi-eye-slash' : 'bi-eye'"></i>
          </button>
        </div>
        <small class="text-muted">
          请确保 API Key 以 "sk-" 开头，没有多余的空格
        </small>
      </div>

      <!-- 测试按钮 -->
      <div class="d-grid mb-3">
        <button
          class="btn btn-primary"
          @click="testApiKey"
          :disabled="!apiKey || testing"
        >
          <span v-if="testing">
            <span class="spinner-border spinner-border-sm me-2"></span>
            测试中...
          </span>
          <span v-else>
            <i class="bi bi-play-circle"></i> 测试 API Key
          </span>
        </button>
      </div>

      <!-- 测试结果 -->
      <div v-if="result" class="alert" :class="result.success ? 'alert-success' : 'alert-danger'">
        <h6 class="alert-heading">
          <i class="bi" :class="result.success ? 'bi-check-circle' : 'bi-x-circle'"></i>
          {{ result.title }}
        </h6>
        <p class="mb-0 small">{{ result.message }}</p>
        <div v-if="result.details" class="mt-2">
          <hr>
          <pre class="mb-0 small">{{ result.details }}</pre>
        </div>
      </div>

      <!-- 常见问题 -->
      <div class="accordion accordion-flush" id="faqAccordion">
        <div class="accordion-item">
          <h2 class="accordion-header">
            <button
              class="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#faq1"
            >
              <i class="bi bi-question-circle me-2"></i>
              API Key 总是提示无效怎么办？
            </button>
          </h2>
          <div id="faq1" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
            <div class="accordion-body small">
              <ol>
                <li>检查 API Key 是否完整复制（包括 "sk-" 前缀）</li>
                <li>确保没有多余的空格或换行符</li>
                <li>检查 DeepSeek 账户是否已充值（可能需要最低余额）</li>
                <li>确认 API Key 的状态是"启用"而非"禁用"</li>
                <li>尝试重新生成一个新的 API Key</li>
              </ol>
            </div>
          </div>
        </div>

        <div class="accordion-item">
          <h2 class="accordion-header">
            <button
              class="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#faq2"
            >
              <i class="bi bi-question-circle me-2"></i>
              如何获取 API Key？
            </button>
          </h2>
          <div id="faq2" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
            <div class="accordion-body small">
              <ol>
                <li>访问 <a href="https://platform.deepseek.com" target="_blank">DeepSeek 平台</a></li>
                <li>注册并登录账号</li>
                <li>进入"API Keys"或"密钥管理"页面</li>
                <li>点击"创建新密钥"</li>
                <li>复制生成的 API Key（只显示一次，请妥善保存）</li>
                <li>确保账户有足够的余额</li>
              </ol>
            </div>
          </div>
        </div>

        <div class="accordion-item">
          <h2 class="accordion-header">
            <button
              class="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#faq3"
            >
              <i class="bi bi-question-circle me-2"></i>
              是否需要等待激活？
            </button>
          </h2>
          <div id="faq3" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
            <div class="accordion-body small">
              通常情况下，DeepSeek API Key 创建后<strong>立即可用</strong>，无需等待激活。
              如果提示无效，可能的原因：
              <ul>
                <li>账户余额不足（需要充值）</li>
                <li>API Key 复制错误</li>
                <li>API Key 已被禁用或删除</li>
                <li>网络连接问题</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import axios from 'axios';

const apiKey = ref('');
const showKey = ref(false);
const testing = ref(false);
const result = ref(null);

async function testApiKey() {
  testing.value = true;
  result.value = null;

  try {
    // 清理 API Key（去除空格）
    const cleanApiKey = apiKey.value.trim();

    // 基本格式检查
    if (!cleanApiKey.startsWith('sk-')) {
      result.value = {
        success: false,
        title: '格式错误',
        message: 'API Key 应该以 "sk-" 开头，请检查是否完整复制',
      };
      testing.value = false;
      return;
    }

    // 发送测试请求
    const response = await axios.post(
      'https://api.deepseek.com/v1/chat/completions',
      {
        model: 'deepseek-chat',
        messages: [
          {
            role: 'user',
            content: '你好',
          },
        ],
        max_tokens: 10,
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${cleanApiKey}`,
        },
        timeout: 10000,
      }
    );

    if (response.data && response.data.choices) {
      result.value = {
        success: true,
        title: '✅ API Key 有效！',
        message: '你的 API Key 工作正常，可以正常生成食谱了。',
        details: `返回内容: ${response.data.choices[0]?.message?.content || '测试成功'}`,
      };
    }
  } catch (error) {
    console.error('API 测试失败:', error);

    // 详细的错误处理
    if (error.response) {
      const status = error.response.status;
      const errorData = error.response.data;

      switch (status) {
        case 401:
          result.value = {
            success: false,
            title: '❌ API Key 无效',
            message: 'API Key 认证失败。请检查：\n1. API Key 是否正确复制\n2. 账户是否已充值\n3. API Key 是否被禁用',
            details: JSON.stringify(errorData, null, 2),
          };
          break;
        case 429:
          result.value = {
            success: false,
            title: '⚠️ 请求过于频繁',
            message: '你的请求超过了限制，请稍后再试。',
          };
          break;
        case 402:
          result.value = {
            success: false,
            title: '💰 余额不足',
            message: '账户余额不足，请前往 DeepSeek 平台充值。',
          };
          break;
        default:
          result.value = {
            success: false,
            title: `错误 ${status}`,
            message: errorData?.error?.message || '服务器返回错误',
            details: JSON.stringify(errorData, null, 2),
          };
      }
    } else if (error.request) {
      result.value = {
        success: false,
        title: '🌐 网络连接失败',
        message: '无法连接到 DeepSeek 服务器，请检查网络连接。可能原因：\n1. 网络不稳定\n2. 防火墙阻止\n3. 需要代理访问',
      };
    } else {
      result.value = {
        success: false,
        title: '❌ 测试失败',
        message: error.message || '未知错误',
      };
    }
  } finally {
    testing.value = false;
  }
}
</script>

<style scoped>
pre {
  background-color: #f8f9fa;
  padding: 0.5rem;
  border-radius: 0.25rem;
  max-height: 200px;
  overflow-y: auto;
}

.accordion-button:not(.collapsed) {
  background-color: #e7f1ff;
  color: #0a58ca;
}
</style>
