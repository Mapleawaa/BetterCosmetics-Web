// 分析页面功能脚本

class AnalyzeWizard {
    constructor() {
        this.currentStep = 1;
        this.totalSteps = 3;
        this.selectedInputMethod = null;
        this.selectedSkinType = null;
        this.selectedGoals = [];
        this.ingredientData = '';
        this.needsData = {};
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.updateStepDisplay();
        this.initInputMethods();
        this.initSkinTypes();
        this.initGoals();
        this.checkOCRReturn();
    }
    
    checkOCRReturn() {
        // 检查是否从OCR纠错界面返回
        const urlParams = new URLSearchParams(window.location.search);
        const correctedIngredients = sessionStorage.getItem('correctedIngredients');
        
        if (urlParams.get('from') === 'ocr' && correctedIngredients) {
            // 自动填充校对后的成分
            const ingredientInput = document.getElementById('ingredient-input');
            if (ingredientInput) {
                ingredientInput.value = correctedIngredients;
                this.ingredientData = correctedIngredients;
            }
            
            // 选择手动输入方法
            const manualMethod = document.querySelector('[data-method="manual"]');
            if (manualMethod) {
                this.selectInputMethod(manualMethod);
            }
            
            // 更新按钮状态
            this.updateNextButton();
            
            // 显示提示
            this.showNotification('已自动填充校对后的成分信息', 'success');
            
            // 清除OCR数据
            sessionStorage.removeItem('correctedIngredients');
            sessionStorage.removeItem('ocrImage');
            sessionStorage.removeItem('ocrText');
            
            // 清除URL参数
            window.history.replaceState({}, document.title, window.location.pathname);
        }
    }
    
    bindEvents() {
        // 步骤导航按钮
        document.addEventListener('click', (e) => {
            if (e.target.matches('.btn-next')) {
                this.nextStep();
            } else if (e.target.matches('.btn-prev')) {
                this.prevStep();
            } else if (e.target.matches('.btn-analyze')) {
                this.startAnalysis();
            }
        });
        
        // 输入方式选择
        document.addEventListener('click', (e) => {
            if (e.target.closest('.input-method')) {
                this.selectInputMethod(e.target.closest('.input-method'));
            }
        });
        
        // 肤质选择
        document.addEventListener('click', (e) => {
            if (e.target.closest('.skin-type')) {
                this.selectSkinType(e.target.closest('.skin-type'));
            }
        });
        
        // 护肤目标选择
        document.addEventListener('click', (e) => {
            if (e.target.closest('.goal-tag')) {
                this.toggleGoal(e.target.closest('.goal-tag'));
            }
        });
        
        // 文件上传
        const fileInput = document.getElementById('photo-input');
        if (fileInput) {
            fileInput.addEventListener('change', (e) => {
                this.handleFileUpload(e.target.files[0]);
            });
        }
        
        // 拖拽上传
        const uploadArea = document.querySelector('.photo-upload-area');
        if (uploadArea) {
            uploadArea.addEventListener('dragover', (e) => {
                e.preventDefault();
                uploadArea.style.borderColor = 'rgba(255, 255, 255, 0.6)';
            });
            
            uploadArea.addEventListener('dragleave', (e) => {
                e.preventDefault();
                uploadArea.style.borderColor = 'rgba(255, 255, 255, 0.3)';
            });
            
            uploadArea.addEventListener('drop', (e) => {
                e.preventDefault();
                uploadArea.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                const file = e.dataTransfer.files[0];
                if (file && file.type.startsWith('image/')) {
                    this.handleFileUpload(file);
                }
            });
        }
        
        // 输入框变化监听
        const manualInput = document.getElementById('manual-ingredient-input');
        if (manualInput) {
            manualInput.addEventListener('input', (e) => {
                this.ingredientData = e.target.value;
                this.updateNextButton();
            });
        }
        
        const pasteInput = document.getElementById('ingredient-input');
        if (pasteInput) {
            pasteInput.addEventListener('input', (e) => {
                this.ingredientData = e.target.value;
                this.updateNextButton();
            });
        }
        
        const needsInput = document.querySelector('.needs-description');
        if (needsInput) {
            needsInput.addEventListener('input', (e) => {
                this.needsData.description = e.target.value;
                this.updateAnalyzeButton();
            });
        }
        
        // 上传按钮点击事件
        const uploadBtn = document.querySelector('.upload-btn');
        if (uploadBtn) {
            uploadBtn.addEventListener('click', () => {
                document.getElementById('photo-input').click();
            });
        }
    }
    
    selectInputMethod(element) {
        // 移除其他选中状态
        document.querySelectorAll('.input-method').forEach(method => {
            method.classList.remove('active');
        });
        
        // 添加选中状态
        element.classList.add('active');
        this.selectedInputMethod = element.dataset.method;
        
        // 显示对应的输入面板
        document.querySelectorAll('.input-panel').forEach(panel => {
            panel.classList.remove('active');
        });
        
        const targetPanel = document.getElementById(`${this.selectedInputMethod}-panel`);
        if (targetPanel) {
            targetPanel.classList.add('active');
        }
        
        this.updateNextButton();
    }
    
    selectSkinType(element) {
        // 移除其他选中状态
        document.querySelectorAll('.skin-type').forEach(type => {
            type.classList.remove('selected');
        });
        
        // 添加选中状态
        element.classList.add('selected');
        this.selectedSkinType = element.dataset.type;
        this.needsData.skinType = this.selectedSkinType;
        
        this.updateAnalyzeButton();
    }
    
    toggleGoal(element) {
        const goal = element.dataset.goal;
        
        if (element.classList.contains('selected')) {
            element.classList.remove('selected');
            this.selectedGoals = this.selectedGoals.filter(g => g !== goal);
        } else {
            element.classList.add('selected');
            this.selectedGoals.push(goal);
        }
        
        this.needsData.goals = this.selectedGoals;
        this.updateAnalyzeButton();
    }
    
    handleFileUpload(file) {
        if (!file || !file.type.startsWith('image/')) {
            this.showNotification('请选择有效的图片文件', 'error');
            return;
        }
        
        const reader = new FileReader();
        reader.onload = (e) => {
            // 模拟OCR识别过程
            this.showNotification('正在识别图片中的成分信息...', 'info');
            
            setTimeout(() => {
                // 模拟OCR识别结果（包含一些常见错误）
                const mockOCRText = `水、甘油、透明质酸纳、烟酸胺、维他命E、
角鲨烷、神经酰氨、泛醇、尿囊素、甘草酸二钾、
苯氧乙醇、香精、CI 77891、聚二甲基硅氧烷`;
                
                // 保存图片和识别文本到sessionStorage
                sessionStorage.setItem('ocrImage', e.target.result);
                sessionStorage.setItem('ocrText', mockOCRText);
                
                this.showNotification('成分识别完成！正在跳转到校对界面...', 'success');
                
                // 跳转到OCR纠错界面
                setTimeout(() => {
                    window.location.href = 'ocr-correction.html';
                }, 1500);
            }, 2000);
        };
        
        reader.readAsDataURL(file);
    }
    
    initInputMethods() {
        // 默认选择手动输入
        const manualMethod = document.querySelector('[data-method="manual"]');
        if (manualMethod) {
            this.selectInputMethod(manualMethod);
        }
    }
    
    initSkinTypes() {
        // 可以在这里添加肤质选择的初始化逻辑
    }
    
    initGoals() {
        // 可以在这里添加护肤目标的初始化逻辑
    }
    
    nextStep() {
        if (!this.canProceedToNext()) {
            return;
        }
        
        if (this.currentStep < this.totalSteps) {
            this.currentStep++;
            this.updateStepDisplay();
            this.scrollToTop();
        }
    }
    
    prevStep() {
        if (this.currentStep > 1) {
            this.currentStep--;
            this.updateStepDisplay();
            this.scrollToTop();
        }
    }
    
    canProceedToNext() {
        switch (this.currentStep) {
            case 1:
                if (!this.selectedInputMethod) {
                    this.showNotification('请选择输入方式', 'warning');
                    return false;
                }
                if (!this.ingredientData.trim()) {
                    this.showNotification('请输入成分信息', 'warning');
                    return false;
                }
                return true;
            case 2:
                if (!this.selectedSkinType) {
                    this.showNotification('请选择您的肤质类型', 'warning');
                    return false;
                }
                if (this.selectedGoals.length === 0) {
                    this.showNotification('请至少选择一个护肤目标', 'warning');
                    return false;
                }
                return true;
            default:
                return true;
        }
    }
    
    updateStepDisplay() {
        // 更新步骤指示器
        document.querySelectorAll('.step-item').forEach((item, index) => {
            const stepNumber = index + 1;
            item.classList.remove('active', 'completed');
            
            if (stepNumber === this.currentStep) {
                item.classList.add('active');
            } else if (stepNumber < this.currentStep) {
                item.classList.add('completed');
            }
        });
        
        // 显示当前步骤内容
        document.querySelectorAll('.step-content').forEach((content, index) => {
            const stepNumber = index + 1;
            content.classList.remove('active');
            
            if (stepNumber === this.currentStep) {
                content.classList.add('active');
            }
        });
        
        // 更新按钮状态
        this.updateButtons();
    }
    
    updateButtons() {
        const prevBtn = document.querySelector('.btn-prev');
        const nextBtn = document.querySelector('.btn-next');
        const analyzeBtn = document.querySelector('.btn-analyze');
        
        // 上一步按钮：第一步隐藏，其他步骤显示
        if (prevBtn) {
            prevBtn.style.display = this.currentStep === 1 ? 'none' : 'block';
        }
        
        // 下一步按钮：第一步和第二步显示，第三步隐藏
        if (nextBtn) {
            if (this.currentStep === 1) {
                nextBtn.style.display = 'block';
                nextBtn.textContent = '下一步';
            } else if (this.currentStep === 2) {
                nextBtn.style.display = 'block';
                nextBtn.textContent = '下一步';
            } else {
                nextBtn.style.display = 'none';
            }
        }
        
        // 分析按钮：第二步显示，其他步骤隐藏
        if (analyzeBtn) {
            analyzeBtn.style.display = this.currentStep === 2 ? 'block' : 'none';
        }
        
        this.updateNextButton();
        this.updateAnalyzeButton();
    }
    
    updateNextButton() {
        const nextBtn = document.querySelector('.btn-next');
        if (!nextBtn) return;
        
        const canProceed = this.canProceedToNext();
        nextBtn.disabled = !canProceed;
    }
    
    updateAnalyzeButton() {
        const analyzeBtn = document.querySelector('.btn-analyze');
        if (!analyzeBtn) return;
        
        const canAnalyze = this.selectedSkinType && 
                          this.selectedGoals.length > 0 && 
                          this.ingredientData.trim();
        
        analyzeBtn.disabled = !canAnalyze;
    }
    
    startAnalysis() {
        if (!this.canProceedToNext()) {
            return;
        }
        
        // 收集所有数据
        const analysisData = {
            ingredients: this.ingredientData,
            inputMethod: this.selectedInputMethod,
            skinType: this.selectedSkinType,
            goals: this.selectedGoals,
            description: this.needsData.description || ''
        };
        
        console.log('分析数据:', analysisData);
        
        // 显示加载状态
        this.showAnalysisLoading();
        
        // 模拟分析过程
        setTimeout(() => {
            this.showAnalysisResult(this.generateMockResult(analysisData));
        }, 3000);
    }
    
    showAnalysisLoading() {
        const wizard = document.querySelector('.analyze-wizard');
        if (!wizard) return;
        
        wizard.innerHTML = `
            <div class="analysis-loading">
                <div class="loading-animation">
                    <div class="loading-circle"></div>
                    <div class="loading-circle"></div>
                    <div class="loading-circle"></div>
                </div>
                <h3>正在分析您的护肤品</h3>
                <p>AI正在深度分析成分配方，为您生成专业报告...</p>
                <div class="loading-progress">
                    <div class="progress-bar"></div>
                </div>
            </div>
        `;
    }
    
    generateMockResult(data) {
        // 随机生成分析结果
        const scores = [72, 78, 82, 85, 88, 91, 94];
        const safetyLevels = ['安全', '较安全', '需注意'];
        const suitabilities = ['非常适合', '比较适合', '一般适合', '需谨慎使用'];
        
        const ingredientPool = [
            { name: '透明质酸钠', effect: '深层保湿', safety: '安全' },
            { name: '烟酰胺', effect: '美白淡斑', safety: '安全' },
            { name: '维生素E', effect: '抗氧化', safety: '安全' },
            { name: '神经酰胺', effect: '修护屏障', safety: '安全' },
            { name: '水杨酸', effect: '去角质', safety: '较安全' },
            { name: '视黄醇', effect: '抗衰老', safety: '需注意' },
            { name: '胶原蛋白', effect: '紧致肌肤', safety: '安全' },
            { name: '维生素C', effect: '抗氧化美白', safety: '安全' }
        ];
        
        const concernPool = [
            { ingredient: '香精', issue: '可能引起敏感', severity: '轻微' },
            { ingredient: '防腐剂', issue: '长期使用需注意', severity: '轻微' },
            { ingredient: '酒精', issue: '可能导致干燥', severity: '中等' },
            { ingredient: '人工色素', issue: '敏感肌需谨慎', severity: '轻微' }
        ];
        
        const recommendationPool = [
            '建议在使用前进行皮肤测试',
            '适合晚间使用，白天需要防晒',
            '与维生素C产品间隔使用',
            '建议从低浓度开始使用',
            '使用期间加强保湿',
            '避免与酸性产品同时使用',
            '孕期哺乳期请咨询医生'
        ];
        
        // 随机选择结果
        const overallScore = scores[Math.floor(Math.random() * scores.length)];
        const safetyLevel = safetyLevels[Math.floor(Math.random() * safetyLevels.length)];
        const suitability = suitabilities[Math.floor(Math.random() * suitabilities.length)];
        
        // 随机选择3-5个核心成分
        const shuffledIngredients = [...ingredientPool].sort(() => 0.5 - Math.random());
        const keyIngredients = shuffledIngredients.slice(0, 3 + Math.floor(Math.random() * 3));
        
        // 随机选择0-2个关注点
        const shuffledConcerns = [...concernPool].sort(() => 0.5 - Math.random());
        const concerns = shuffledConcerns.slice(0, Math.floor(Math.random() * 3));
        
        // 随机选择2-4个建议
        const shuffledRecommendations = [...recommendationPool].sort(() => 0.5 - Math.random());
        const recommendations = shuffledRecommendations.slice(0, 2 + Math.floor(Math.random() * 3));
        
        return {
            overall_score: overallScore,
            safety_level: safetyLevel,
            suitability: suitability,
            key_ingredients: keyIngredients,
            concerns: concerns,
            recommendations: recommendations,
            skin_match: {
                score: Math.max(60, overallScore - 5 + Math.floor(Math.random() * 10)),
                reasons: ['成分分析完成', '基于您的肌肤类型', '个性化推荐']
            }
        };
    }
    
    showAnalysisResult(result) {
        const wizard = document.querySelector('.analyze-wizard');
        if (!wizard) return;
        
        wizard.innerHTML = `
            <div class="analysis-result">
                <div class="result-header">
                    <h2>分析报告</h2>
                    <div class="overall-score">
                        <div class="score-circle">
                            <span class="score-number">${result.overall_score}</span>
                            <span class="score-label">综合评分</span>
                        </div>
                    </div>
                </div>
                
                <div class="result-summary">
                    <div class="summary-item">
                        <span class="label">安全等级:</span>
                        <span class="value safe">${result.safety_level}</span>
                    </div>
                    <div class="summary-item">
                        <span class="label">适合程度:</span>
                        <span class="value suitable">${result.suitability}</span>
                    </div>
                </div>
                
                <div class="result-sections">
                    <div class="result-section">
                        <h3>🌟 核心成分分析</h3>
                        <div class="ingredients-list">
                            ${result.key_ingredients.map(ing => `
                                <div class="ingredient-item">
                                    <div class="ingredient-name">${ing.name}</div>
                                    <div class="ingredient-effect">${ing.effect}</div>
                                    <div class="ingredient-safety ${ing.safety === '安全' ? 'safe' : 'warning'}">${ing.safety}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    
                    ${result.concerns.length > 0 ? `
                        <div class="result-section">
                            <h3>⚠️ 注意事项</h3>
                            <div class="concerns-list">
                                ${result.concerns.map(concern => `
                                    <div class="concern-item">
                                        <span class="concern-ingredient">${concern.ingredient}</span>
                                        <span class="concern-issue">${concern.issue}</span>
                                        <span class="concern-severity ${concern.severity}">${concern.severity}</span>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    ` : ''}
                    
                    <div class="result-section">
                        <h3>💡 使用建议</h3>
                        <ul class="recommendations-list">
                            ${result.recommendations.map(rec => `<li>${rec}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="result-section">
                        <h3>🎯 肌肤匹配度</h3>
                        <div class="skin-match">
                            <div class="match-score">${result.skin_match.score}%</div>
                            <div class="match-reasons">
                                ${result.skin_match.reasons.map(reason => `<span class="reason-tag">${reason}</span>`).join('')}
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="result-actions">
                    <button class="btn-primary" onclick="window.print()">保存报告</button>
                    <button class="btn-secondary" onclick="location.reload()">重新分析</button>
                    <button class="btn-secondary" onclick="navigateToPage('history.html')">查看历史</button>
                </div>
            </div>
        `;
        
        // 添加结果页面的样式
        this.addResultStyles();
    }
    
    addResultStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .analysis-result {
                max-width: 900px;
                margin: 0 auto;
                padding: 40px 20px;
            }
            
            .result-header {
                text-align: center;
                margin-bottom: 40px;
            }
            
            .result-header h2 {
                color: white;
                font-size: 2.5rem;
                margin-bottom: 30px;
                font-weight: 700;
            }
            
            .overall-score {
                display: flex;
                justify-content: center;
            }
            
            .score-circle {
                width: 120px;
                height: 120px;
                border-radius: 50%;
                background: linear-gradient(45deg, #667eea, #764ba2);
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
            }
            
            .score-number {
                font-size: 2.5rem;
                font-weight: 700;
                color: white;
            }
            
            .score-label {
                font-size: 0.9rem;
                color: rgba(255, 255, 255, 0.9);
            }
            
            .result-summary {
                display: flex;
                justify-content: center;
                gap: 40px;
                margin-bottom: 50px;
                flex-wrap: wrap;
            }
            
            .summary-item {
                text-align: center;
            }
            
            .summary-item .label {
                display: block;
                color: rgba(255, 255, 255, 0.7);
                font-size: 0.9rem;
                margin-bottom: 5px;
            }
            
            .summary-item .value {
                display: block;
                color: white;
                font-size: 1.2rem;
                font-weight: 600;
            }
            
            .value.safe {
                color: #4CAF50;
            }
            
            .value.suitable {
                color: #2196F3;
            }
            
            .result-sections {
                margin-bottom: 40px;
            }
            
            .result-section {
                background: rgba(255, 255, 255, 0.05);
                border-radius: 20px;
                padding: 30px;
                margin-bottom: 30px;
                backdrop-filter: blur(10px);
                -webkit-backdrop-filter: blur(10px);
                border: 1px solid rgba(255, 255, 255, 0.1);
            }
            
            .result-section h3 {
                color: white;
                font-size: 1.3rem;
                margin-bottom: 20px;
                font-weight: 600;
            }
            
            .ingredients-list {
                display: grid;
                gap: 15px;
            }
            
            .ingredient-item {
                display: grid;
                grid-template-columns: 1fr 2fr auto;
                gap: 15px;
                align-items: center;
                padding: 15px;
                background: rgba(255, 255, 255, 0.05);
                border-radius: 10px;
            }
            
            .ingredient-name {
                color: white;
                font-weight: 600;
            }
            
            .ingredient-effect {
                color: rgba(255, 255, 255, 0.8);
            }
            
            .ingredient-safety {
                padding: 5px 12px;
                border-radius: 15px;
                font-size: 0.8rem;
                font-weight: 500;
            }
            
            .ingredient-safety.safe {
                background: rgba(76, 175, 80, 0.2);
                color: #4CAF50;
            }
            
            .ingredient-safety.warning {
                background: rgba(255, 193, 7, 0.2);
                color: #FFC107;
            }
            
            .recommendations-list {
                list-style: none;
                padding: 0;
            }
            
            .recommendations-list li {
                color: rgba(255, 255, 255, 0.8);
                margin-bottom: 10px;
                padding-left: 20px;
                position: relative;
            }
            
            .recommendations-list li::before {
                content: '💡';
                position: absolute;
                left: 0;
            }
            
            .skin-match {
                display: flex;
                align-items: center;
                gap: 20px;
                flex-wrap: wrap;
            }
            
            .match-score {
                font-size: 2rem;
                font-weight: 700;
                color: #4CAF50;
            }
            
            .match-reasons {
                display: flex;
                gap: 10px;
                flex-wrap: wrap;
            }
            
            .reason-tag {
                padding: 8px 15px;
                background: rgba(76, 175, 80, 0.2);
                color: #4CAF50;
                border-radius: 20px;
                font-size: 0.9rem;
                font-weight: 500;
            }
            
            .result-actions {
                display: flex;
                justify-content: center;
                gap: 20px;
                flex-wrap: wrap;
            }
            
            @media (max-width: 768px) {
                .ingredient-item {
                    grid-template-columns: 1fr;
                    text-align: center;
                }
                
                .result-summary {
                    gap: 20px;
                }
                
                .skin-match {
                    flex-direction: column;
                    text-align: center;
                }
                
                .result-actions {
                    flex-direction: column;
                }
            }
        `;
        
        document.head.appendChild(style);
    }
    
    scrollToTop() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    showNotification(message, type = 'info') {
        // 移除现有的通知
        const existingNotification = document.querySelector('.top-notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // 创建顶部弹出通知
        const notification = document.createElement('div');
        notification.className = 'top-notification';
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-message">${message}</span>
                <button class="notification-close" onclick="this.parentElement.parentElement.remove()">&times;</button>
            </div>
        `;
        
        // 根据类型设置样式
        let bgColor, textColor;
        switch(type) {
            case 'error':
                bgColor = '#ff4757';
                textColor = 'white';
                break;
            case 'warning':
                bgColor = '#ffa502';
                textColor = 'white';
                break;
            case 'success':
                bgColor = '#2ed573';
                textColor = 'white';
                break;
            default:
                bgColor = 'white';
                textColor = '#2c3e50';
        }
        
        notification.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            background: ${bgColor};
            color: ${textColor};
            z-index: 10000;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            transform: translateY(-100%);
            transition: transform 0.3s ease;
        `;
        
        const content = notification.querySelector('.notification-content');
        content.style.cssText = `
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 15px 20px;
            max-width: 1200px;
            margin: 0 auto;
        `;
        
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.style.cssText = `
            background: none;
            border: none;
            color: ${textColor};
            font-size: 20px;
            cursor: pointer;
            padding: 0;
            margin-left: 15px;
            opacity: 0.7;
        `;
        
        document.body.appendChild(notification);
        
        // 动画显示
        setTimeout(() => {
            notification.style.transform = 'translateY(0)';
        }, 10);
        
        // 3秒后自动隐藏
        setTimeout(() => {
            if (notification.parentElement) {
                notification.style.transform = 'translateY(-100%)';
                setTimeout(() => notification.remove(), 300);
            }
        }, 3000);
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    new AnalyzeWizard();
});

// 导出类供其他脚本使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AnalyzeWizard;
}