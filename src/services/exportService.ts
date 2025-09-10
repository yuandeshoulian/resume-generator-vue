import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

export class ExportService {
  
  // HTML转PDF
  async exportToPDF(elementId: string, filename: string = 'resume.pdf'): Promise<void> {
    try {
      const element = document.getElementById(elementId)
      if (!element) {
        throw new Error('找不到要导出的元素')
      }

      // 使用html2canvas截图
      const canvas = await html2canvas(element, {
        scale: 2, // 提高清晰度
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        width: element.scrollWidth,
        height: element.scrollHeight
      })

      // 创建PDF
      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      })

      // 计算图片在PDF中的尺寸
      const imgWidth = 210 // A4纸宽度(mm)
      const pageHeight = 295 // A4纸高度(mm) 
      const imgHeight = (canvas.height * imgWidth) / canvas.width
      
      let heightLeft = imgHeight
      let position = 0

      // 添加第一页
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
      heightLeft -= pageHeight

      // 如果内容超过一页，添加更多页面
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight
        pdf.addPage()
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
        heightLeft -= pageHeight
      }

      // 下载PDF
      pdf.save(filename)
    } catch (error) {
      console.error('导出PDF失败:', error)
      throw new Error('导出PDF失败')
    }
  }

  // 高质量PDF导出（使用Puppeteer）
  async exportToPDFWithPuppeteer(htmlContent: string): Promise<void> {
    try {
      // 创建完整的HTML页面
      const fullHTML = this.createFullHTMLPage(htmlContent)
      
      // 这里需要服务端支持，暂时使用客户端方案
      console.warn('Puppeteer导出需要服务端支持，使用客户端方案替代')
      
      // 创建临时iframe用于PDF导出
      const iframe = document.createElement('iframe')
      iframe.style.position = 'absolute'
      iframe.style.top = '-9999px'
      iframe.style.left = '-9999px'
      iframe.style.width = '210mm'
      iframe.style.height = '297mm'
      document.body.appendChild(iframe)

      const doc = iframe.contentWindow?.document
      if (doc) {
        doc.open()
        doc.write(fullHTML)
        doc.close()

        // 等待内容加载
        await new Promise(resolve => setTimeout(resolve, 1000))

        // 使用浏览器打印功能
        iframe.contentWindow?.print()
      }

      // 清理
      setTimeout(() => {
        document.body.removeChild(iframe)
      }, 2000)

    } catch (error) {
      console.error('高质量PDF导出失败:', error)
      throw new Error('高质量PDF导出失败')
    }
  }

  // PDF转DOCX（需要服务端支持或使用在线API）
  async convertPDFToDocx(pdfFile: File): Promise<void> {
    try {
      // 这是一个示例实现，实际需要服务端API或在线转换服务
      console.warn('PDF转DOCX需要服务端支持或在线API')
      
      // 示例：使用在线转换API
      const formData = new FormData()
      formData.append('file', pdfFile)
      
      // 这里应该调用实际的转换API
      // const response = await fetch('/api/convert/pdf-to-docx', {
      //   method: 'POST',
      //   body: formData
      // })
      
      // if (response.ok) {
      //   const blob = await response.blob()
      //   this.downloadBlob(blob, filename)
      // }
      
      throw new Error('PDF转DOCX功能需要服务端支持，暂未实现')
    } catch (error) {
      console.error('PDF转DOCX失败:', error)
      throw error
    }
  }

  // 导出HTML
  async exportToHtml(htmlContent: string, filename: string = 'resume.html'): Promise<void> {
    try {
      // 创建完整的HTML页面
      const fullHTML = this.createFullHTMLPage(htmlContent)
      
      // 创建Blob并下载
      const blob = new Blob([fullHTML], { 
        type: 'text/html;charset=utf-8' 
      })
      
      this.downloadBlob(blob, filename)
    } catch (error) {
      console.error('导出HTML失败:', error)
      throw new Error('导出HTML失败')
    }
  }

  // 创建完整的HTML页面
  private createFullHTMLPage(content: string): string {
    return `
      <!DOCTYPE html>
      <html lang="zh-CN">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>简历</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            line-height: 1.6;
            color: #333;
            background: white;
            padding: 20mm;
          }
          .resume-content { max-width: 100%; }
          .resume-header {
            display: flex;
            align-items: flex-start;
            margin-bottom: 30px;
            padding-bottom: 20px;
            border-bottom: 2px solid #4a90e2;
          }
          .photo { margin-right: 20px; }
          .photo img {
            width: 100px;
            height: 100px;
            border-radius: 8px;
            object-fit: cover;
            border: 2px solid #e1e8ed;
          }
          .basic-info h1 {
            font-size: 28px;
            margin-bottom: 15px;
            color: #333;
          }
          .contact-info p {
            margin: 5px 0;
            color: #666;
          }
          .resume-section {
            margin-bottom: 30px;
            break-inside: avoid;
          }
          .resume-section h2 {
            font-size: 20px;
            margin-bottom: 15px;
            color: #4a90e2;
            border-bottom: 1px solid #e1e8ed;
            padding-bottom: 8px;
          }
          .education-item, .work-item {
            margin-bottom: 20px;
            padding: 15px;
            background: #f8f9fa;
            border-radius: 6px;
            break-inside: avoid;
          }
          .item-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 10px;
          }
          .item-header h3 {
            font-size: 16px;
            color: #333;
            margin: 0;
          }
          .date {
            color: #666;
            font-size: 14px;
          }
          @media print {
            body { padding: 0; }
            .resume-section { break-inside: avoid; }
          }
        </style>
      </head>
      <body>
        ${content}
      </body>
      </html>
    `
  }

  // 下载Blob文件
  private downloadBlob(blob: Blob, filename: string): void {
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    link.style.display = 'none'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.URL.revokeObjectURL(url)
  }

  // 获取元素的完整HTML（包括样式）
  getElementHTML(elementId: string): string {
    const element = document.getElementById(elementId)
    if (!element) {
      throw new Error('找不到指定元素')
    }
    return element.outerHTML
  }
}

// 导出单例实例
export const exportService = new ExportService()