<template>
  <div class="resume-generator">
    <el-row :gutter="20" class="main-container">
      <!-- 左侧表单区域 -->
      <el-col :span="12" :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
        <el-card class="form-card">
          <template #header>
            <div class="section-header">
              <el-icon><Edit /></el-icon>
              <span>简历信息填写</span>
              <el-button type="primary" size="small" @click="fillRandomData" class="add-btn">
                <el-icon><Refresh /></el-icon>
                随机填充示例
              </el-button>
            </div>
          </template>
          
          <el-form :model="resumeData" label-width="80px" label-position="top">
            <!-- 基本信息 -->
            <el-card class="section-card" shadow="never">
              <template #header>
                <div class="section-header">
                  <el-icon><User /></el-icon>
                  <span>基本信息</span>
                </div>
              </template>
              
              <el-row :gutter="16">
                <el-col :span="12">
                  <el-form-item label="姓名" required>
                    <el-input 
                      v-model="resumeData.name" 
                      placeholder="请输入姓名" 
                      clearable
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="出生日期">
                    <el-date-picker
                      v-model="resumeData.birthDate"
                      type="date"
                      placeholder="选择出生日期"
                      format="YYYY-MM-DD"
                      value-format="YYYY-MM-DD"
                      style="width: 100%"
                    />
                  </el-form-item>
                </el-col>
              </el-row>
              
              <el-row :gutter="16">
                <el-col :span="12">
                  <el-form-item label="电话">
                    <el-input 
                      v-model="resumeData.phone" 
                      placeholder="请输入电话号码" 
                      clearable
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="邮箱">
                    <el-input 
                      v-model="resumeData.email" 
                      type="email"
                      placeholder="请输入邮箱地址" 
                      clearable
                    />
                  </el-form-item>
                </el-col>
              </el-row>
              
              <el-row :gutter="16">
                <el-col :span="16">
                  <el-form-item label="地址">
                    <el-input 
                      v-model="resumeData.address" 
                      placeholder="请输入现居地址" 
                      clearable
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="照片">
                    <el-upload
                      class="avatar-uploader"
                      :show-file-list="false"
                      :before-upload="beforeAvatarUpload"
                      action="#"
                    >
                      <img v-if="resumeData.photo" :src="resumeData.photo" class="avatar" />
                      <div v-else class="avatar-uploader-placeholder">
                        <el-icon class="avatar-uploader-icon"><Plus /></el-icon>
                        <div class="upload-text">上传照片</div>
                      </div>
                    </el-upload>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-card>

            <!-- 教育经历 -->
            <el-card class="section-card" shadow="never">
              <template #header>
                <div class="section-header">
                  <el-icon><School /></el-icon>
                  <span>教育经历</span>
                  <el-button type="primary" size="small" @click="addEducation" class="add-btn">
                    <el-icon><Plus /></el-icon>
                    添加教育经历
                  </el-button>
                </div>
              </template>
              
              <div v-if="resumeData.education.length === 0" class="empty-section">
                <el-empty 
                  description="暂无教育经历"
                  :image-size="60"
                >
                  <el-button type="primary" @click="addEducation">
                    <el-icon><Plus /></el-icon>
                    添加第一条教育经历
                  </el-button>
                </el-empty>
              </div>
              
              <div v-else>
                <div v-for="(edu, index) in resumeData.education" :key="index" class="education-item">
                  <div class="item-header">
                    <span class="item-title">教育经历 {{ index + 1 }}</span>
                    <el-button 
                      type="danger" 
                      size="small" 
                      text 
                      @click="removeEducation(index)"
                    >
                      <el-icon><Delete /></el-icon>
                      删除
                    </el-button>
                  </div>
                  
                  <el-row :gutter="16">
                    <el-col :span="12">
                      <el-form-item label="学校名称">
                        <el-input 
                          v-model="edu.school" 
                          placeholder="请输入学校名称" 
                          clearable
                        />
                      </el-form-item>
                    </el-col>
                    <el-col :span="12">
                      <el-form-item label="专业名称">
                        <el-input 
                          v-model="edu.major" 
                          placeholder="请输入专业名称" 
                          clearable
                        />
                      </el-form-item>
                    </el-col>
                  </el-row>
                  
                  <el-row :gutter="16">
                    <el-col :span="8">
                      <el-form-item label="学历层次">
                        <el-select v-model="edu.degree" placeholder="请选择学历" style="width: 100%">
                          <el-option label="高中" value="高中" />
                          <el-option label="大专" value="大专" />
                          <el-option label="本科" value="本科" />
                          <el-option label="硕士" value="硕士" />
                          <el-option label="博士" value="博士" />
                        </el-select>
                      </el-form-item>
                    </el-col>
                    <el-col :span="8">
                      <el-form-item label="开始时间">
                        <el-date-picker
                          v-model="edu.startDate"
                          type="month"
                          placeholder="选择开始时间"
                          format="YYYY-MM"
                          value-format="YYYY-MM"
                          style="width: 100%"
                        />
                      </el-form-item>
                    </el-col>
                    <el-col :span="8">
                      <el-form-item label="结束时间">
                        <el-date-picker
                          v-model="edu.endDate"
                          type="month"
                          placeholder="选择结束时间"
                          format="YYYY-MM"
                          value-format="YYYY-MM"
                          style="width: 100%"
                        />
                      </el-form-item>
                    </el-col>
                  </el-row>
                  
                  <el-divider v-if="index < resumeData.education.length - 1" />
                </div>
              </div>
            </el-card>

            <!-- 工作经历 -->
            <el-card class="section-card" shadow="never">
              <template #header>
                <div class="section-header">
                  <el-icon><Briefcase /></el-icon>
                  <span>工作经历</span>
                  <el-button type="primary" size="small" @click="addWorkExperience" class="add-btn">
                    <el-icon><Plus /></el-icon>
                    添加工作经历
                  </el-button>
                </div>
              </template>
              
              <div v-if="resumeData.workExperience.length === 0" class="empty-section">
                <el-empty 
                  description="暂无工作经历"
                  :image-size="60"
                >
                  <el-button type="primary" @click="addWorkExperience">
                    <el-icon><Plus /></el-icon>
                    添加第一条工作经历
                  </el-button>
                </el-empty>
              </div>
              
              <div v-else>
                <div v-for="(work, index) in resumeData.workExperience" :key="index" class="work-item">
                  <div class="item-header">
                    <span class="item-title">工作经历 {{ index + 1 }}</span>
                    <el-button 
                      type="danger" 
                      size="small" 
                      text 
                      @click="removeWorkExperience(index)"
                    >
                      <el-icon><Delete /></el-icon>
                      删除
                    </el-button>
                  </div>
                  
                  <el-row :gutter="16">
                    <el-col :span="12">
                      <el-form-item label="公司名称">
                        <el-input 
                          v-model="work.company" 
                          placeholder="请输入公司名称" 
                          clearable
                        />
                      </el-form-item>
                    </el-col>
                    <el-col :span="12">
                      <el-form-item label="职位名称">
                        <el-input 
                          v-model="work.position" 
                          placeholder="请输入职位名称" 
                          clearable
                        />
                      </el-form-item>
                    </el-col>
                  </el-row>
                  
                  <el-row :gutter="16">
                    <el-col :span="12">
                      <el-form-item label="开始时间">
                        <el-date-picker
                          v-model="work.startDate"
                          type="month"
                          placeholder="选择开始时间"
                          format="YYYY-MM"
                          value-format="YYYY-MM"
                          style="width: 100%"
                        />
                      </el-form-item>
                    </el-col>
                    <el-col :span="12">
                      <el-form-item label="结束时间">
                        <el-date-picker
                          v-model="work.endDate"
                          type="month"
                          placeholder="选择结束时间"
                          format="YYYY-MM"
                          value-format="YYYY-MM"
                          style="width: 100%"
                        />
                      </el-form-item>
                    </el-col>
                  </el-row>
                  
                  <el-form-item label="工作描述">
                    <el-input
                      v-model="work.description"
                      type="textarea"
                      :rows="4"
                      placeholder="请详细描述您的工作内容、主要职责和重要成就..."
                      maxlength="500"
                      show-word-limit
                    />
                  </el-form-item>
                  
                  <el-divider v-if="index < resumeData.workExperience.length - 1" />
                </div>
              </div>
            </el-card>

            <!-- 自我评价 -->
            <el-card class="section-card" shadow="never">
              <template #header>
                <div class="section-header">
                  <el-icon><ChatDotRound /></el-icon>
                  <span>自我评价</span>
                </div>
              </template>
              
              <el-form-item label="个人简介">
                <el-input
                  v-model="resumeData.selfEvaluation"
                  type="textarea"
                  :rows="5"
                  placeholder="请简要介绍您的个人特点、技能优势、职业目标和核心竞争力..."
                  maxlength="300"
                  show-word-limit
                />
              </el-form-item>
            </el-card>
          </el-form>
        </el-card>
      </el-col>

      <!-- 右侧预览区域 -->
      <el-col :span="12" :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
        <el-card class="preview-card">
          <template #header>
            <div class="section-header">
              <el-icon><View /></el-icon>
              <span>简历预览</span>
              <div class="header-actions">
                <el-button 
                  type="primary" 
                  size="small" 
                  @click="showAIConfigDialog" 
                  :loading="generating"
                  style="margin-right: 10px;"
                >
                  <el-icon><MagicStick /></el-icon>
                  AI 优化简历
                </el-button>
                <el-button-group v-show="aiGeneratedHTML" size="small">
                  <el-button 
                    :type="!showAIPreview ? 'primary' : 'default'" 
                    @click="showAIPreview = false"
                  >
                    表单预览
                  </el-button>
                  <el-button 
                    :type="showAIPreview ? 'primary' : 'default'" 
                    @click="showAIPreview = true"
                  >
                    AI优化版
                  </el-button>
                </el-button-group>
                <el-button 
                  type="success" 
                  size="small" 
                  @click="exportToPDF" 
                  :loading="exporting"
                  style="margin-left: 10px;"
                >
                  <el-icon><Download /></el-icon>
                  导出 PDF
                </el-button>
                <el-button 
                  type="warning" 
                  size="small" 
                  @click="exportToHtml" 
                  :loading="exporting"
                  style="margin-left: 5px;"
                >
                  <el-icon><Document /></el-icon>
                  导出 HTML
                </el-button>
              </div>
            </div>
          </template>
          
          <div id="resume-preview" class="resume-preview">
            <div v-show="!showAIPreview" class="manual-preview" v-html="resumeHTML"></div>
            <div v-show="showAIPreview" class="ai-preview" v-html="aiGeneratedHTML"></div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- AI配置对话框 -->
    <el-dialog
      v-model="aiConfigVisible"
      title="AI 配置"
      width="600px"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
    >
      <template #header>
        <div class="dialog-header">
          <el-icon><Setting /></el-icon>
          <span>AI 配置</span>
        </div>
      </template>

      <el-form :model="aiConfig" label-width="100px" label-position="left">
        <el-form-item label="API地址" required>
          <el-input
            v-model="aiConfig.baseURL"
            placeholder="例如: https://api.openai.com/v1"
            clearable
          >
            <template #prepend>
              <el-icon><Link /></el-icon>
            </template>
          </el-input>
          <div class="form-tip">
            支持 OpenAI 官方 API 或兼容 OpenAI 格式的其他服务
          </div>
        </el-form-item>

        <el-form-item label="API密钥" required>
          <el-input
            v-model="aiConfig.apiKey"
            type="password"
            placeholder="请输入您的 API Key"
            show-password
            clearable
          >
            <template #prepend>
              <el-icon><Key /></el-icon>
            </template>
          </el-input>
          <div class="form-tip">
            您的 API 密钥将仅在本次会话中使用，不会被存储
          </div>
        </el-form-item>

        <el-form-item label="模型名称" required>
          <el-select 
            v-model="aiConfig.model" 
            placeholder="选择或输入模型名称"
            filterable
            allow-create
            style="width: 100%"
          >
            <el-option label="gpt-3.5-turbo" value="gpt-3.5-turbo" />
            <el-option label="gpt-4" value="gpt-4" />
            <el-option label="gpt-4-turbo-preview" value="gpt-4-turbo-preview" />
            <el-option label="claude-3-sonnet" value="claude-3-sonnet" />
            <el-option label="claude-3-opus" value="claude-3-opus" />
          </el-select>
          <div class="form-tip">
            选择适合的模型，不同模型效果和费用可能不同
          </div>
        </el-form-item>

        <el-form-item label="主题颜色">
          <div class="color-selector">
            <div 
              v-for="color in Object.keys(themeColorMap)" 
              :key="color"
              class="color-tag"
              :class="{ 'color-tag--selected': selectedThemeColor === color }"
              @click="selectedThemeColor = color; updatePromptWithColor()"
            >
              <div 
                class="color-tag__preview" 
                :style="{ background: `linear-gradient(135deg, ${themeColorMap[color as ThemeColorKey].primary}, ${themeColorMap[color as ThemeColorKey].secondary})` }"
              ></div>
              <span class="color-tag__label">{{ themeColorMap[color as ThemeColorKey].name }}系</span>
            </div>
          </div>
          <div class="form-tip">
            选择简历的主题配色方案
          </div>
        </el-form-item>

        <el-form-item label="简历风格">
          <div class="style-tags">
            <el-tag 
              v-for="style in stylePresets" 
              :key="style.key"
              :type="selectedStyles.includes(style.key) ? 'primary' : 'info'"
              class="style-tag"
              @click="toggleStyle(style.key)"
            >
              {{ style.label }}
            </el-tag>
          </div>
          <div class="form-tip">
            点击选择需要的简历风格，可多选
          </div>
        </el-form-item>

        <el-form-item label="附加要求">
          <el-input
            v-model="customPrompt"
            type="textarea"
            :rows="4"
            placeholder="请输入您对简历的特殊要求或偏好，例如：突出项目经验、强调技术技能、适合金融行业等..."
            maxlength="500"
            show-word-limit
          />
          <div class="form-tip">
            描述您的具体需求，AI将根据这些要求定制简历样式和内容表达
          </div>
        </el-form-item>
      </el-form>

      <template #footer>
        <div class="dialog-footer">
          <el-button @click="aiConfigVisible = false">取消</el-button>
          <el-button 
            type="primary" 
            @click="generateAIResume"
            :loading="generating"
          >
            <el-icon><MagicStick /></el-icon>
            开始生成
          </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { aiService } from '../services/aiService'
import { exportService } from '../services/exportService'

interface Education {
  school: string
  major: string
  degree: string
  startDate: string
  endDate: string
}

interface WorkExperience {
  company: string
  position: string
  startDate: string
  endDate: string
  description: string
}

interface ResumeData {
  name: string
  birthDate: string
  phone: string
  email: string
  address: string
  photo: string
  education: Education[]
  workExperience: WorkExperience[]
  selfEvaluation: string
}

const generating = ref(false)

const resumeData = reactive<ResumeData>({
  name: '',
  birthDate: '',
  phone: '',
  email: '',
  address: '',
  photo: '',
  education: [],
  workExperience: [],
  selfEvaluation: ''
})

// 生成简历HTML预览
const resumeHTML = computed(() => {
  return `
    <div style="padding: 20px; font-family: Arial, sans-serif; line-height: 1.5; color: #333;">
      <div style="text-align: center; margin-bottom: 20px; border-bottom: 2px solid #ccc; padding-bottom: 15px;">
        ${resumeData.photo ? `<img src="${resumeData.photo}" alt="照片" style="width: 90px; height: 120px; border-radius: 6px; margin-bottom: 10px; object-fit: cover; border: 2px solid #e1e8ed;">` : ''}
        <h1 style="margin: 10px 0; color: #2c3e50;">${resumeData.name || '姓名'}</h1>
        <p style="margin: 5px 0;">出生日期：${resumeData.birthDate || '未填写'}</p>
        <p style="margin: 5px 0;">电话：${resumeData.phone || '未填写'}</p>
        <p style="margin: 5px 0;">邮箱：${resumeData.email || '未填写'}</p>
        <p style="margin: 5px 0;">地址：${resumeData.address || '未填写'}</p>
      </div>
      
      ${resumeData.education.filter(edu => edu.school || edu.major).length > 0 ? `
      <div style="margin-bottom: 25px;">
        <h2 style="color: #34495e; border-bottom: 1px solid #bdc3c7; padding-bottom: 5px;">教育经历</h2>
        ${resumeData.education.filter(edu => edu.school || edu.major).map(edu => `
          <div style="margin-bottom: 15px; padding: 10px; background-color: #f8f9fa; border-left: 3px solid #3498db;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <strong>${edu.school || '学校名称'}</strong>
              <span style="color: #7f8c8d; font-size: 14px;">${edu.startDate || ''} - ${edu.endDate || ''}</span>
            </div>
            <p style="margin: 5px 0 0 0;">${edu.degree || '学历'} - ${edu.major || '专业'}</p>
          </div>
        `).join('')}
      </div>` : ''}
      
      ${resumeData.workExperience.filter(work => work.company || work.position).length > 0 ? `
      <div style="margin-bottom: 25px;">
        <h2 style="color: #34495e; border-bottom: 1px solid #bdc3c7; padding-bottom: 5px;">工作经历</h2>
        ${resumeData.workExperience.filter(work => work.company || work.position).map(work => `
          <div style="margin-bottom: 15px; padding: 10px; background-color: #f8f9fa; border-left: 3px solid #e74c3c;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <strong>${work.company || '公司名称'} - ${work.position || '职位'}</strong>
              <span style="color: #7f8c8d; font-size: 14px;">${work.startDate || ''} - ${work.endDate || ''}</span>
            </div>
            <p style="margin: 5px 0 0 0;">${work.description || '工作描述'}</p>
          </div>
        `).join('')}
      </div>` : ''}
      
      <div style="margin-bottom: 25px;">
        <h2 style="color: #34495e; border-bottom: 1px solid #bdc3c7; padding-bottom: 5px;">自我评价</h2>
        <div style="padding: 10px; background-color: #f8f9fa; border-left: 3px solid #27ae60;">
          <p style="margin: 0;">${resumeData.selfEvaluation || '暂无自我评价'}</p>
        </div>
      </div>
    </div>
  `
})

// 添加教育经历
const addEducation = () => {
  resumeData.education.push({
    school: '',
    major: '',
    degree: '',
    startDate: '',
    endDate: ''
  })
}

// 删除教育经历
const removeEducation = (index: number) => {
  resumeData.education.splice(index, 1)
}

// 添加工作经历
const addWorkExperience = () => {
  resumeData.workExperience.push({
    company: '',
    position: '',
    startDate: '',
    endDate: '',
    description: ''
  })
}

// 删除工作经历
const removeWorkExperience = (index: number) => {
  resumeData.workExperience.splice(index, 1)
}

// 随机填充示例数据
const fillRandomData = () => {
  const sampleData = {
    name: '张三',
    birthDate: '1995-06-15',
    phone: '138-8888-8888',
    email: 'zhangsan@example.com',
    address: '北京市朝阳区',
    photo: '',
    education: [
      {
        school: '清华大学',
        major: '计算机科学与技术',
        degree: '本科',
        startDate: '2013-09',
        endDate: '2017-06'
      }
    ],
    workExperience: [
      {
        company: '阿里巴巴',
        position: '高级前端工程师',
        startDate: '2017-07',
        endDate: '2023-12',
        description: '负责电商平台前端开发，参与多个核心项目的架构设计和开发工作。熟练掌握Vue.js、React等前端框架，具备丰富的大型项目开发经验。'
      }
    ],
    selfEvaluation: '具有5年以上前端开发经验，熟练掌握现代前端技术栈。具备良好的团队协作能力和问题解决能力，能够独立承担复杂项目的开发工作。对新技术有强烈的学习兴趣，追求代码质量和用户体验。'
  }
  
  Object.assign(resumeData, sampleData)
  ElMessage.success('示例数据填充成功！')
}

// 上传头像前的处理
const beforeAvatarUpload = (file: File) => {
  const isImage = file.type.startsWith('image/')
  const isLt2M = file.size / 1024 / 1024 < 2

  if (!isImage) {
    ElMessage.error('只能上传图片文件！')
    return false
  }
  if (!isLt2M) {
    ElMessage.error('图片大小不能超过 2MB！')
    return false
  }

  // 读取文件并转换为base64
  const reader = new FileReader()
  reader.onload = (e) => {
    resumeData.photo = e.target?.result as string
  }
  reader.readAsDataURL(file)
  
  return false // 阻止自动上传
}

// 添加AI生成的HTML内容状态
const aiGeneratedHTML = ref('')
const showAIPreview = ref(false)

// AI配置相关状态
const aiConfigVisible = ref(false)
const aiConfig = reactive({
  baseURL: 'https://api.openai.com/v1',
  apiKey: '',
  model: 'gpt-3.5-turbo'
})

// 新增的AI定制选项
const selectedThemeColor = ref('blue')
const selectedStyles = ref<string[]>([])
const customPrompt = ref('')

// 风格预设选项
const stylePresets = [
  { key: 'modern', label: '现代简约' },
  { key: 'professional', label: '商务专业' },
  { key: 'creative', label: '创意设计' },
  { key: 'academic', label: '学术研究' },
  { key: 'tech', label: '科技互联网' },
  { key: 'traditional', label: '传统经典' },
  { key: 'minimal', label: '极简主义' },
  { key: 'colorful', label: '活力多彩' }
]

// 主题颜色映射
type ThemeColorKey = 'blue' | 'green' | 'red' | 'purple' | 'orange' | 'gray'

const themeColorMap: Record<ThemeColorKey, { primary: string; secondary: string; name: string }> = {
  blue: { primary: '#3498db', secondary: '#2980b9', name: '蓝色' },
  green: { primary: '#27ae60', secondary: '#229954', name: '绿色' },
  red: { primary: '#e74c3c', secondary: '#c0392b', name: '红色' },
  purple: { primary: '#9b59b6', secondary: '#8e44ad', name: '紫色' },
  orange: { primary: '#f39c12', secondary: '#e67e22', name: '橙色' },
  gray: { primary: '#34495e', secondary: '#2c3e50', name: '灰色' }
}

// 保存AI配置到localStorage
const saveAIConfig = () => {
  try {
    localStorage.setItem('aiConfig', JSON.stringify({
      baseURL: aiConfig.baseURL,
      apiKey: aiConfig.apiKey,
      model: aiConfig.model
    }))
  } catch (error) {
    console.warn('保存AI配置失败:', error)
  }
}

// 从localStorage加载AI配置
const loadAIConfig = () => {
  try {
    const saved = localStorage.getItem('aiConfig')
    if (saved) {
      const parsed = JSON.parse(saved)
      Object.assign(aiConfig, parsed)
    }
  } catch (error) {
    console.warn('加载AI配置失败:', error)
  }
}

// 组件挂载时加载配置
onMounted(() => {
  loadAIConfig()
})

// 显示AI配置对话框
const showAIConfigDialog = () => {
  // 检查基本信息是否填写完整
  if (!resumeData.name.trim()) {
    ElMessage.warning('请至少填写姓名信息')
    return
  }
  aiConfigVisible.value = true
}

// 切换风格选择
const toggleStyle = (styleKey: string) => {
  const index = selectedStyles.value.indexOf(styleKey)
  if (index > -1) {
    selectedStyles.value.splice(index, 1)
  } else {
    selectedStyles.value.push(styleKey)
  }
}

// 更新提示词（颜色变化时）
const updatePromptWithColor = () => {
  // 这个方法可以预留，目前颜色选择会在生成时自动应用
}

// 构建完整的AI提示词
const buildEnhancedPrompt = () => {
  const baseRequirements = [
    '请生成一份简洁美观的HTML简历，包含以下要求：',
    '1. 使用内联CSS样式或内部<style>标签',
    '2. 布局清晰，易于阅读',
    '3. 突出重点信息',
    '4. 适合打印和转换为PDF',
    '5. 优化语言表达，使其更专业',
    '6. 保持信息的真实性，不添加虚假内容',
    '7. 不要使用position: fixed/absolute，不要设置body/html的全局样式',
    '8. 所有样式都应该在内容容器内部，不要影响外部页面布局',
    '9. 使用相对单位（%、em、rem）而不是固定像素尺寸'
  ]

  let requirementIndex = 10

  // 添加颜色主题要求
  const colorTheme = themeColorMap[selectedThemeColor.value as ThemeColorKey]
  baseRequirements.push(`${requirementIndex}. 使用${colorTheme.name}系配色方案，主色调为${colorTheme.primary}，辅助色为${colorTheme.secondary}`)
  requirementIndex++

  // 添加风格要求
  if (selectedStyles.value.length > 0) {
    const styleDescriptions = selectedStyles.value.map(style => {
      const styleInfo = stylePresets.find(s => s.key === style)
      return styleInfo ? styleInfo.label : style
    }).join('、')
    baseRequirements.push(`${requirementIndex}. 采用${styleDescriptions}的设计风格`)
    requirementIndex++
  }

  // 添加照片处理说明
  if (resumeData.photo) {
    baseRequirements.push(`${requirementIndex}. 【重要】必须包含照片：使用<img>标签显示照片，src="{{PHOTO_PLACEHOLDER}}"，尺寸设置为一寸照片比例(宽度90px，高度120px，宽高比3:4)，放在个人信息区域右上角或左侧，添加合适的边距和圆角样式`)
    requirementIndex++
  }

  // 添加自定义要求
  if (customPrompt.value.trim()) {
    baseRequirements.push(`${requirementIndex}. 特殊要求：${customPrompt.value.trim()}`)
    requirementIndex++
  }

  baseRequirements.push('\n请只返回纯HTML代码，不要包含任何解释文字、markdown格式或代码块标记（如三个反引号加html）。直接以<开始，以>结束。')
  
  return baseRequirements.join('\n')
}

// AI生成简历
const generateAIResume = async () => {
  // 验证配置
  if (!aiConfig.baseURL.trim() || !aiConfig.apiKey.trim() || !aiConfig.model.trim()) {
    ElMessage.error('请完整填写AI配置信息')
    return
  }

  // 保存AI配置到localStorage
  saveAIConfig()

  // 更新AI服务配置
  aiService.updateConfig({
    baseURL: aiConfig.baseURL,
    apiKey: aiConfig.apiKey,
    model: aiConfig.model
  })

  generating.value = true
  aiConfigVisible.value = false
  
  try {
    // 构建增强的提示词
    const enhancedPrompt = buildEnhancedPrompt()
    let optimizedHTML = await aiService.generateOptimizedResume(resumeData, enhancedPrompt)
    
    // 如果有照片，替换占位符为实际的图片URL
    if (resumeData.photo) {
      optimizedHTML = optimizedHTML.replace(/{{PHOTO_PLACEHOLDER}}/g, resumeData.photo)
    }
    
    aiGeneratedHTML.value = optimizedHTML
    showAIPreview.value = true
    ElMessage.success('AI简历生成成功！')
  } catch (error) {
    console.error('AI生成失败:', error)
    ElMessage.error(`生成失败: ${error instanceof Error ? error.message : '未知错误'}`)
  } finally {
    generating.value = false
  }
}

// 导出状态
const exporting = ref(false)

// 导出PDF
const exportToPDF = async () => {
  if (!resumeData.name.trim()) {
    ElMessage.warning('请至少填写姓名信息')
    return
  }

  exporting.value = true
  try {
    const filename = `${resumeData.name}_简历.pdf`
    await exportService.exportToPDF('resume-preview', filename)
    ElMessage.success('PDF导出成功！')
  } catch (error) {
    console.error('PDF导出失败:', error)
    ElMessage.error(`PDF导出失败: ${error instanceof Error ? error.message : '未知错误'}`)
  } finally {
    exporting.value = false
  }
}

// 导出HTML
const exportToHtml = async () => {
  if (!resumeData.name.trim()) {
    ElMessage.warning('请至少填写姓名信息')
    return
  }

  exporting.value = true
  try {
    // 获取当前显示的HTML内容
    const currentHTML = showAIPreview.value ? aiGeneratedHTML.value : resumeHTML.value
    const filename = `${resumeData.name}_简历.html`
    
    await exportService.exportToHtml(currentHTML, filename)
    ElMessage.success('HTML导出成功！')
  } catch (error) {
    console.error('HTML导出失败:', error)
    ElMessage.error(`HTML导出失败: ${error instanceof Error ? error.message : '未知错误'}`)
  } finally {
    exporting.value = false
  }
}
</script>

<style scoped>
.resume-generator {
  width: 100%;
}

.main-container {
  min-height: 80vh;
  align-items: stretch;
}

.main-container .el-col {
  display: flex;
  flex-direction: column;
}

.form-card {
  height: 80vh;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.form-card :deep(.el-card__body) {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
}

.preview-card {
  height: 80vh;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.preview-card :deep(.el-card__body) {
  flex: 1;
  padding: 0;
  overflow: hidden;
}

/* 节标题样式 */
.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-weight: 600;
  color: #409eff;
  width: 100%;
}

.section-header .add-btn {
  margin-left: auto;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: auto;
  min-height: 32px;
  flex-wrap: nowrap;
}

/* 卡片样式 */
.section-card {
  margin-bottom: 24px;
  border: 1px solid #e4e7ed;
  border-radius: 8px;
}

/* 条目样式 */
.education-item,
.work-item {
  padding: 16px;
  background: #fafafa;
  border-radius: 6px;
  margin-bottom: 16px;
  border: 1px solid #f0f0f0;
}

.item-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid #e4e7ed;
}

.item-title {
  font-weight: 600;
  color: #303133;
  font-size: 14px;
}

/* 头像上传样式优化 */
.avatar-uploader-placeholder {
  width: 80px;
  height: 80px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border: 2px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  transition: border-color 0.3s;
}

.avatar-uploader-placeholder:hover {
  border-color: #409eff;
}

.upload-text {
  font-size: 12px;
  color: #8c939d;
  margin-top: 4px;
}

/* 对话框样式 */
.dialog-header {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  color: #409eff;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

.form-tip {
  font-size: 12px;
  color: #909399;
  margin-top: 4px;
  line-height: 1.4;
}

.avatar-uploader .avatar {
  width: 100px;
  height: 100px;
  display: block;
  border-radius: 4px;
}

.avatar-uploader .el-upload {
  border: 1px dashed #d9d9d9;
  border-radius: 4px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: .2s;
}

.avatar-uploader .el-upload:hover {
  border-color: #409EFF;
}

.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 100px;
  height: 100px;
  line-height: 100px;
  text-align: center;
}

/* 简历预览样式 */
.resume-preview {
  padding: 20px;
  background: white;
  height: 100%;
  overflow-y: auto;
  font-size: 14px;
  line-height: 1.6;
  position: relative;
}

.resume-preview > div {
  width: 100%;
  min-height: fit-content;
}

/* AI生成内容的样式隔离 */
.ai-preview {
  isolation: isolate;
  contain: layout style;
}

.ai-preview :deep(*) {
  /* 重置可能影响外部布局的样式 */
  max-width: 100% !important;
  position: static !important;
}

/* 阻止AI生成的全局样式影响外部 */
.ai-preview :deep(style) {
  display: none !important;
}

.manual-preview {
  isolation: isolate;
  contain: layout style;
}


:deep(.resume-content) {
  max-width: 100%;
}

:deep(.resume-header) {
  display: flex;
  align-items: flex-start;
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 2px solid #4a90e2;
}

:deep(.photo) {
  margin-right: 20px;
}

:deep(.photo img) {
  width: 100px;
  height: 100px;
  border-radius: 8px;
  object-fit: cover;
  border: 2px solid #e1e8ed;
}

:deep(.basic-info h1) {
  font-size: 28px;
  margin-bottom: 15px;
  color: #333;
}

:deep(.contact-info p) {
  margin: 5px 0;
  color: #666;
}

:deep(.resume-section) {
  margin-bottom: 30px;
}

:deep(.resume-section h2) {
  font-size: 20px;
  margin-bottom: 15px;
  color: #4a90e2;
  border-bottom: 1px solid #e1e8ed;
  padding-bottom: 8px;
}

:deep(.education-item),
:deep(.work-item) {
  margin-bottom: 20px;
  padding: 15px;
  background: #f8f9fa;
  border-radius: 6px;
}

:deep(.item-header) {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

:deep(.item-header h3) {
  font-size: 16px;
  color: #333;
  margin: 0;
}

:deep(.date) {
  color: #666;
  font-size: 14px;
}

:deep(.placeholder) {
  color: #999;
  font-style: italic;
}

/* 新添加的AI定制选项样式 */
.color-selector {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.color-tag {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border: 2px solid #e1e8ed;
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  background: #ffffff;
  font-size: 13px;
  user-select: none;
}

.color-tag:hover {
  border-color: #d1d8dd;
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.color-tag--selected {
  border-color: var(--el-color-primary);
  background: rgba(64, 158, 255, 0.05);
  box-shadow: 0 0 0 1px rgba(64, 158, 255, 0.2);
}

.color-tag__preview {
  width: 16px;
  height: 16px;
  border-radius: 3px;
  flex-shrink: 0;
}

.color-tag__label {
  color: #606266;
  font-weight: 500;
}

.style-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.style-tag {
  cursor: pointer;
  transition: all 0.3s ease;
  user-select: none;
}

.style-tag:hover {
  transform: translateY(-1px);
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.dialog-header {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

.form-tip {
  font-size: 12px;
  color: #909399;
  margin-top: 4px;
  line-height: 1.4;
}
</style>