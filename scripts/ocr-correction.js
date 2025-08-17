class OCRCorrection {
    constructor() {
        this.originalImage = null;
        this.recognizedText = '';
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadImageFromStorage();
        this.loadRecognizedText();
        this.updateCharCount();
    }

    bindEvents() {
        // AI校对按钮
        document.getElementById('ai-correct-btn').addEventListener('click', () => {
            this.performAICorrection();
        });

        // 清空按钮
        document.getElementById('clear-btn').addEventListener('click', () => {
            this.clearText();
        });

        // 返回按钮
        document.getElementById('back-btn').addEventListener('click', () => {
            this.goBack();
        });

        // 确认按钮
        document.getElementById('confirm-btn').addEventListener('click', () => {
            this.confirmAndAnalyze();
        });

        // 文本区域变化监听
        const textArea = document.getElementById('ingredients-text');
        textArea.addEventListener('input', () => {
            this.updateCharCount();
        });

        // 键盘快捷键
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey || e.metaKey) {
                switch(e.key) {
                    case 's':
                        e.preventDefault();
                        this.confirmAndAnalyze();
                        break;
                    case 'r':
                        e.preventDefault();
                        this.performAICorrection();
                        break;
                }
            }
        });
    }

    loadImageFromStorage() {
        // 从localStorage或sessionStorage加载图片
        const imageData = sessionStorage.getItem('ocrImage');
        if (imageData) {
            const imageElement = document.getElementById('original-image');
            imageElement.src = imageData;
            imageElement.style.display = 'block';
        } else {
            // 如果没有图片，显示占位符
            this.showImagePlaceholder();
        }
    }

    showImagePlaceholder() {
        const container = document.querySelector('.image-container');
        container.innerHTML = `
            <div style="color: #6c757d; text-align: center;">
                <div style="font-size: 3rem; margin-bottom: 1rem;">📷</div>
                <p>暂无图片</p>
                <p style="font-size: 0.9rem; opacity: 0.7;">请先拍照或上传图片</p>
            </div>
        `;
    }

    loadRecognizedText() {
        // 从存储中加载OCR识别的文本
        const recognizedText = sessionStorage.getItem('ocrText') || this.getMockOCRText();
        document.getElementById('ingredients-text').value = recognizedText;
        this.recognizedText = recognizedText;
    }

    getMockOCRText() {
        // 模拟OCR识别结果（包含一些常见错误）
        return `水、甘油、透明质酸钠、烟酰胺、维生素E、神经酰胺、
丁二醇、卡波姆、三乙醇胺、苯氧乙醇、香精、
CI 77891、聚二甲基硅氧烷、角鲨烷、
生育酚乙酸酯、泛醇、尿囊素、
柠檬酸、柠檬酸钠、EDTA二钠`;
    }

    updateCharCount() {
        const textArea = document.getElementById('ingredients-text');
        const charCount = textArea.value.length;
        document.getElementById('char-count').textContent = charCount;
    }

    async performAICorrection() {
        const textArea = document.getElementById('ingredients-text');
        const currentText = textArea.value.trim();
        
        if (!currentText) {
            this.showNotification('请先输入需要校对的文本', 'warning');
            return;
        }

        this.showLoading(true);
        
        try {
            // 模拟AI校对过程
            await this.simulateAICorrection(currentText);
        } catch (error) {
            console.error('AI校对失败:', error);
            this.showNotification('AI校对失败，请稍后重试', 'error');
        } finally {
            this.showLoading(false);
        }
    }

    async simulateAICorrection(text) {
        // 模拟AI校对延迟
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // 简单的文本校正规则
        let correctedText = text
            .replace(/，/g, '、')  // 统一分隔符
            .replace(/；/g, '、')
            .replace(/\s+/g, ' ')  // 规范空格
            .replace(/([a-zA-Z])([\u4e00-\u9fa5])/g, '$1、$2')  // 英文和中文之间加分隔符
            .replace(/([\u4e00-\u9fa5])([a-zA-Z])/g, '$1、$2')
            .replace(/、+/g, '、')  // 去除重复分隔符
            .replace(/^、|、$/g, '')  // 去除首尾分隔符
            .split('、')
            .map(item => item.trim())
            .filter(item => item.length > 0)
            .join('、');

        // 常见成分名称校正
        const corrections = {
            '透明质酸纳': '透明质酸钠',
            '烟酸胺': '烟酰胺',
            '维他命E': '维生素E',
            '维他命C': '维生素C',
            '神经酰氨': '神经酰胺',
            '苯氧乙醇': '苯氧乙醇',
            '三乙醇氨': '三乙醇胺'
        };

        Object.keys(corrections).forEach(wrong => {
            correctedText = correctedText.replace(new RegExp(wrong, 'g'), corrections[wrong]);
        });

        // 更新文本区域
        const textArea = document.getElementById('ingredients-text');
        textArea.value = correctedText;
        this.updateCharCount();
        
        this.showNotification('AI校对完成！已优化成分格式和常见错误', 'success');
    }

    clearText() {
        if (confirm('确定要清空所有文本吗？此操作不可撤销。')) {
            document.getElementById('ingredients-text').value = '';
            this.updateCharCount();
            this.showNotification('文本已清空', 'success');
        }
    }

    goBack() {
        if (confirm('确定要返回重新拍照吗？当前编辑的内容将会丢失。')) {
            // 清除存储的数据
            sessionStorage.removeItem('ocrImage');
            sessionStorage.removeItem('ocrText');
            // 返回分析页面
            window.location.href = 'analyze.html';
        }
    }

    confirmAndAnalyze() {
        const textArea = document.getElementById('ingredients-text');
        const ingredients = textArea.value.trim();
        
        if (!ingredients) {
            this.showNotification('请输入产品成分信息', 'warning');
            textArea.focus();
            return;
        }

        if (ingredients.length < 10) {
            this.showNotification('成分信息过短，请检查是否完整', 'warning');
            return;
        }

        // 保存校对后的成分信息
        sessionStorage.setItem('correctedIngredients', ingredients);
        
        this.showNotification('成分信息已确认，正在跳转到分析页面...', 'success');
        
        // 延迟跳转，让用户看到提示
        setTimeout(() => {
            window.location.href = 'analyze.html?from=ocr';
        }, 1500);
    }

    showLoading(show) {
        const loadingOverlay = document.getElementById('ai-loading');
        loadingOverlay.style.display = show ? 'flex' : 'none';
    }

    showNotification(message, type = 'info') {
        const notification = document.getElementById('notification');
        notification.textContent = message;
        notification.className = `notification ${type}`;
        notification.style.display = 'block';
        
        // 3秒后自动隐藏
        setTimeout(() => {
            notification.style.display = 'none';
        }, 3000);
    }

    // 公共方法：设置图片和文本（供其他页面调用）
    static setOCRData(imageData, recognizedText) {
        sessionStorage.setItem('ocrImage', imageData);
        sessionStorage.setItem('ocrText', recognizedText);
    }

    // 公共方法：获取校对后的成分
    static getCorrectedIngredients() {
        return sessionStorage.getItem('correctedIngredients');
    }

    // 公共方法：清除OCR数据
    static clearOCRData() {
        sessionStorage.removeItem('ocrImage');
        sessionStorage.removeItem('ocrText');
        sessionStorage.removeItem('correctedIngredients');
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    new OCRCorrection();
});

// 导出类供其他模块使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = OCRCorrection;
}