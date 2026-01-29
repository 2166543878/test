import axios from 'axios';

// DeepSeek API 配置
const DEEPSEEK_API_URL = 'https://api.deepseek.com/v1/chat/completions';

// 创建 axios 实例
const apiClient = axios.create({
  baseURL: DEEPSEEK_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30秒超时
});

/**
 * 调用 DeepSeek API 生成食谱
 * @param {Array<string>} ingredients - 食材列表
 * @param {string} apiKey - DeepSeek API Key
 * @param {Object} options - 额外选项（如菜系、难度等）
 * @returns {Promise<Object>} 生成的食谱数据
 */
export async function generateRecipe(ingredients, apiKey, options = {}) {
  if (!apiKey) {
    throw new Error('请先配置 DeepSeek API Key');
  }

  if (!ingredients || ingredients.length === 0) {
    throw new Error('请至少输入一种食材');
  }

  // 构建提示词
  const prompt = buildPrompt(ingredients, options);

  try {
    const response = await apiClient.post('', {
      model: 'deepseek-chat',
      messages: [
        {
          role: 'system',
          content: '你是一个专业的厨师和营养师，擅长根据用户提供的食材创造美味且营养均衡的食谱。请以 JSON 格式返回食谱信息。'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 2000,
    }, {
      headers: {
        'Authorization': `Bearer ${apiKey}`
      }
    });

    // 解析返回的食谱数据
    return parseRecipeResponse(response.data);
  } catch (error) {
    console.error('DeepSeek API 调用失败:', error);
    throw handleApiError(error);
  }
}

/**
 * 构建提示词
 */
function buildPrompt(ingredients, options) {
  const { cuisine, difficulty, cookingTime, dietaryRestrictions } = options;

  let prompt = `请根据以下食材生成一个食谱：${ingredients.join('、')}。\n\n`;

  if (cuisine) prompt += `菜系：${cuisine}\n`;
  if (difficulty) prompt += `难度：${difficulty}\n`;
  if (cookingTime) prompt += `烹饪时间：${cookingTime}\n`;
  if (dietaryRestrictions) prompt += `饮食限制：${dietaryRestrictions}\n`;

  prompt += `\n请以以下 JSON 格式返回食谱：
{
  "name": "菜品名称",
  "description": "简短描述",
  "cuisine": "菜系",
  "difficulty": "简单/中等/困难",
  "prepTime": "准备时间（分钟）",
  "cookTime": "烹饪时间（分钟）",
  "servings": "份数",
  "ingredients": [
    {"name": "食材名", "amount": "用量"}
  ],
  "steps": [
    "步骤1描述",
    "步骤2描述"
  ],
  "tips": ["小贴士1", "小贴士2"],
  "nutrition": {
    "calories": "卡路里",
    "protein": "蛋白质",
    "carbs": "碳水化合物",
    "fat": "脂肪"
  }
}`;

  return prompt;
}

/**
 * 解析 API 响应
 */
function parseRecipeResponse(data) {
  try {
    const content = data.choices[0].message.content;

    // 尝试提取 JSON
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const recipe = JSON.parse(jsonMatch[0]);

      // 添加唯一 ID 和时间戳
      recipe.id = Date.now().toString();
      recipe.createdAt = new Date().toISOString();
      recipe.isFavorite = false;

      return recipe;
    }

    throw new Error('无法解析食谱数据');
  } catch (error) {
    console.error('解析响应失败:', error);
    throw new Error('食谱数据格式错误，请重试');
  }
}

/**
 * 处理 API 错误
 */
function handleApiError(error) {
  if (error.response) {
    // 服务器返回错误
    const status = error.response.status;
    const message = error.response.data?.error?.message || '未知错误';

    switch (status) {
      case 401:
        return new Error('API Key 无效，请检查配置');
      case 429:
        return new Error('请求过于频繁，请稍后再试');
      case 500:
        return new Error('服务器错误，请稍后再试');
      default:
        return new Error(`API 错误: ${message}`);
    }
  } else if (error.request) {
    // 请求发送但没有收到响应
    return new Error('网络连接失败，请检查网络');
  } else {
    // 其他错误
    return error;
  }
}

export default {
  generateRecipe,
};
