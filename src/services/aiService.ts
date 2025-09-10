interface AIConfig {
  baseURL: string
  apiKey: string
  model: string
}

interface ResumeData {
  name: string
  birthDate: string
  phone: string
  email: string
  address: string
  photo?: string
  education: Array<{
    school: string
    major: string
    degree: string
    startDate: string
    endDate: string
  }>
  workExperience: Array<{
    company: string
    position: string
    startDate: string
    endDate: string
    description: string
  }>
  selfEvaluation: string
}

// 默认配置 - 可以在使用时修改
export const defaultAIConfig: AIConfig = {
  baseURL: 'https://api.openai.com/v1',
  apiKey: 'your-api-key-here', // 需要替换为实际的API密钥
  model: 'gpt-3.5-turbo'
}

export class AIService {
  private config: AIConfig

  constructor(config: AIConfig = defaultAIConfig) {
    this.config = config
  }

  updateConfig(newConfig: Partial<AIConfig>) {
    this.config = { ...this.config, ...newConfig }
  }

  async generateOptimizedResume(resumeData: ResumeData, customPromptSuffix?: string): Promise<string> {
    const prompt = this.buildPrompt(resumeData, customPromptSuffix)
    console.log(prompt)
    try {
      const response = await fetch(`${this.config.baseURL}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.config.apiKey}`
        },
        body: JSON.stringify({
          model: this.config.model,
          messages: [
            {
              role: 'system',
              content: '你是一个专业的简历优化专家。请根据用户提供的简历信息，生成一份专业、简洁、有吸引力的HTML格式简历。保持原有信息的真实性，但优化表达方式和格式。'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.7,
          max_tokens: 2000
        })
      })

      if (!response.ok) {
        throw new Error(`API请求失败: ${response.status} ${response.statusText}`)
      }

      const data = await response.json()
      
      if (data.error) {
        throw new Error(`API错误: ${data.error.message}`)
      }

      const content = data.choices[0]?.message?.content || '生成失败，请重试'
      //console.log(content)
      const cleanContent = this.cleanMarkdownCodeBlocks(content)
      return this.sanitizeHTML(cleanContent)
    } catch (error) {
      console.error('AI生成简历失败:', error)
      throw error
    }
  }

  private cleanMarkdownCodeBlocks(content: string): string {
    // 移除各种形式的markdown代码块标记
    return content
      .replace(/^```html\s*/i, '')     // 移除开头的 ```html
      .replace(/^```HTML\s*/i, '')     // 移除开头的 ```HTML
      .replace(/^```\s*/m, '')         // 移除开头的 ```
      .replace(/\s*```\s*$/i, '')      // 移除结尾的 ```
      .replace(/^\s*html\s*/i, '')     // 移除单独的 html 标记
      .trim()
  }

  private sanitizeHTML(html: string): string {
    // 移除可能影响外部布局的危险样式
    return html
      .replace(/position:\s*(fixed|absolute)/gi, 'position: relative')  // 替换固定定位
      .replace(/z-index:\s*\d+/gi, '')                                  // 移除z-index
      .replace(/body\s*\{[^}]*\}/gi, '')                               // 移除body样式
      .replace(/html\s*\{[^}]*\}/gi, '')                               // 移除html样式
      .replace(/\*\s*\{[^}]*\}/gi, '')                                 // 移除通配符样式
      .replace(/width:\s*100vw/gi, 'width: 100%')                     // 替换视口宽度
      .replace(/height:\s*100vh/gi, 'height: auto')                   // 替换视口高度
      .replace(/overflow:\s*hidden/gi, 'overflow: visible')            // 确保内容可见
  }

  private buildPrompt(resumeData: ResumeData, customPromptSuffix?: string): string {
    const basePrompt = `
请帮我优化以下简历信息，生成一份专业的HTML格式简历：

个人信息：
- 姓名：${resumeData.name}
- 出生日期：${resumeData.birthDate}
- 电话：${resumeData.phone}
- 邮箱：${resumeData.email}
- 地址：${resumeData.address}
${resumeData.photo ? `- 照片：有个人照片` : ''}

教育经历：
${resumeData.education.map(edu => `
- ${edu.school} - ${edu.major} (${edu.degree})
  时间：${edu.startDate} 至 ${edu.endDate}
`).join('')}

工作经历：
${resumeData.workExperience.map(work => `
- ${work.company} - ${work.position}
  时间：${work.startDate} 至 ${work.endDate}
  工作描述：${work.description}
`).join('')}

自我评价：
${resumeData.selfEvaluation}
`

    // 使用自定义提示词或默认提示词
    const requirements = customPromptSuffix || `
请生成一份简洁美观的HTML简历，包含以下要求：
1. 使用内联CSS样式或内部<style>标签
2. 布局清晰，易于阅读
3. 突出重点信息
4. 适合打印和转换为PDF
5. 优化语言表达，使其更专业
6. 保持信息的真实性，不添加虚假内容
7. 不要使用position: fixed/absolute，不要设置body/html的全局样式
8. 所有样式都应该在内容容器内部，不要影响外部页面布局
9. 使用相对单位（%、em、rem）而不是固定像素尺寸

请只返回纯HTML代码，不要包含任何解释文字、markdown格式或代码块标记（如三个反引号加html）。直接以<开始，以>结束。`

    return (basePrompt + requirements).trim()
  }

  // 生成职业建议
  async generateCareerAdvice(resumeData: ResumeData): Promise<string> {
    const prompt = `
基于以下简历信息，请提供一些职业发展建议：

工作经历：${resumeData.workExperience.map(work => `${work.company} - ${work.position}: ${work.description}`).join('; ')}
教育背景：${resumeData.education.map(edu => `${edu.school} ${edu.major} ${edu.degree}`).join('; ')}
自我评价：${resumeData.selfEvaluation}

请提供：
1. 职业发展方向建议
2. 技能提升建议
3. 简历改进建议
4. 面试准备要点
    `

    try {
      const response = await fetch(`${this.config.baseURL}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.config.apiKey}`
        },
        body: JSON.stringify({
          model: this.config.model,
          messages: [
            {
              role: 'system',
              content: '你是一个资深的职业规划顾问，请根据用户的简历信息提供专业的职业发展建议。'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.7,
          max_tokens: 1500
        })
      })

      const data = await response.json()
      return data.choices[0]?.message?.content || '生成建议失败，请重试'
    } catch (error) {
      console.error('生成职业建议失败:', error)
      throw error
    }
  }
}

// 导出单例实例
export const aiService = new AIService()