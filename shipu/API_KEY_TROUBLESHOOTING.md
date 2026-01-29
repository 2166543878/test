# DeepSeek API Key 问题排查指南

## 问题：API Key 总是提示无效

如果你遇到 "API Key 无效" 的错误，请按照以下步骤逐一排查：

## 🔍 排查步骤

### 1. 检查 API Key 格式

**正确的格式**：
- API Key 应该以 `sk-` 开头
- 长度通常在 40-60 个字符之间
- 只包含字母、数字和连字符

**常见错误**：
- ❌ 复制时漏掉了 `sk-` 前缀
- ❌ 复制时包含了多余的空格或换行符
- ❌ 只复制了部分 API Key

**解决方法**：
```
1. 重新访问 DeepSeek 平台
2. 完整复制 API Key（包括 sk- 前缀）
3. 粘贴到记事本检查是否有多余字符
4. 再粘贴到应用中
```

### 2. 检查账户状态

**可能的原因**：
- 账户余额不足
- API Key 已被禁用
- 账户未完成实名认证（如果需要）

**解决方法**：
```
1. 登录 DeepSeek 平台
2. 检查账户余额（可能需要最低余额，如 ¥1）
3. 查看 API Key 状态是否为"启用"
4. 如果余额不足，进行充值
```

### 3. 测试 API Key

使用应用内置的 **API Key 测试工具**：

1. 在主页左侧找到 "API Key 测试工具" 卡片
2. 输入你的 API Key
3. 点击"测试 API Key"按钮
4. 查看详细的测试结果和错误信息

### 4. 检查网络连接

**可能的问题**：
- 无法访问 DeepSeek API 服务器
- 防火墙阻止了请求
- 需要使用代理

**解决方法**：
```
1. 确保网络连接正常
2. 尝试访问 https://api.deepseek.com
3. 检查防火墙设置
4. 如果在国内，可能需要稳定的网络环境
```

### 5. 重新生成 API Key

如果以上方法都不行，尝试重新生成：

```
1. 登录 DeepSeek 平台
2. 进入 API Keys 管理页面
3. 删除旧的 API Key（或禁用）
4. 创建新的 API Key
5. 立即复制并保存（只显示一次）
6. 在应用中使用新的 API Key
```

## 📋 常见错误代码

### 401 Unauthorized
**含义**：API Key 无效或未授权

**可能原因**：
- API Key 错误
- API Key 已过期
- API Key 已被禁用
- 账户余额不足

**解决方法**：
1. 检查 API Key 是否正确
2. 确认账户有余额
3. 重新生成 API Key

### 429 Too Many Requests
**含义**：请求过于频繁

**可能原因**：
- 短时间内发送了太多请求
- 超过了 API 调用限制

**解决方法**：
1. 等待几分钟后再试
2. 减少请求频率
3. 检查是否有程序在循环调用

### 402 Payment Required
**含义**：需要付费或余额不足

**可能原因**：
- 账户余额为 0
- 未充值

**解决方法**：
1. 前往 DeepSeek 平台充值
2. 确保账户有足够余额

### 500 Internal Server Error
**含义**：服务器内部错误

**可能原因**：
- DeepSeek 服务器临时故障
- API 正在维护

**解决方法**：
1. 等待几分钟后重试
2. 查看 DeepSeek 官方状态页面

## 🔧 使用测试工具

应用内置了 API Key 测试工具，可以帮助你快速诊断问题：

### 测试步骤：

1. **打开应用**
   - 启动开发服务器：`npm run dev`
   - 在浏览器中打开应用

2. **找到测试工具**
   - 在主页左侧找到 "API Key 测试工具" 卡片

3. **输入 API Key**
   - 粘贴你的 DeepSeek API Key
   - 确保没有多余的空格

4. **运行测试**
   - 点击"测试 API Key"按钮
   - 等待测试结果

5. **查看结果**
   - ✅ 绿色：API Key 有效，可以正常使用
   - ❌ 红色：显示具体错误信息和解决建议

## 💡 最佳实践

### 1. API Key 安全
- ❌ 不要在代码中硬编码 API Key
- ❌ 不要将 API Key 提交到 Git 仓库
- ✅ 使用应用的本地存储功能
- ✅ 定期更换 API Key

### 2. 使用建议
- 在测试时使用较小的 `max_tokens` 值
- 避免频繁调用 API
- 监控账户余额
- 保存重要的生成结果

### 3. 成本控制
- DeepSeek API 按 token 计费
- 每次生成食谱约消耗 500-2000 tokens
- 建议充值适量金额（如 ¥10-50）
- 定期检查使用情况

## 🆘 仍然无法解决？

如果按照以上步骤仍然无法解决问题，请：

1. **检查浏览器控制台**
   - 按 F12 打开开发者工具
   - 查看 Console 标签中的错误信息
   - 查看 Network 标签中的 API 请求详情

2. **查看详细错误**
   - 使用 API Key 测试工具
   - 复制完整的错误信息

3. **联系支持**
   - DeepSeek 官方支持：https://platform.deepseek.com
   - 查看 DeepSeek 文档：https://platform.deepseek.com/docs

## 📝 检查清单

在提交问题前，请确认：

- [ ] API Key 格式正确（以 sk- 开头）
- [ ] 没有多余的空格或换行符
- [ ] 账户有余额（至少 ¥1）
- [ ] API Key 状态为"启用"
- [ ] 网络连接正常
- [ ] 已使用测试工具验证
- [ ] 浏览器控制台没有其他错误

## 🎯 快速测试命令

你也可以使用 curl 命令直接测试 API Key：

```bash
curl https://api.deepseek.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "deepseek-chat",
    "messages": [{"role": "user", "content": "你好"}],
    "max_tokens": 10
  }'
```

将 `YOUR_API_KEY` 替换为你的实际 API Key。

**成功响应示例**：
```json
{
  "id": "...",
  "object": "chat.completion",
  "created": 1234567890,
  "model": "deepseek-chat",
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "content": "你好！"
      },
      "finish_reason": "stop"
    }
  ]
}
```

**失败响应示例**：
```json
{
  "error": {
    "message": "Invalid API key",
    "type": "invalid_request_error",
    "code": "invalid_api_key"
  }
}
```

---

**最后更新**：2026-01-29
**适用版本**：AI 食谱生成器 v1.0
