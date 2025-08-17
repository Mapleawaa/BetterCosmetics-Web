// 历史记录页面功能脚本

class HistoryManager {
    constructor() {
        this.currentView = 'grid';
        this.currentPage = 1;
        this.itemsPerPage = 12;
        this.allHistoryData = [];
        this.filteredData = [];
        this.filters = {
            search: '',
            category: 'all',
            score: 'all',
            date: 'all'
        };
        this.sortBy = 'date-desc';
        
        this.init();
    }
    
    init() {
        this.generateMockData();
        this.bindEvents();
        this.updateStats();
        this.applyFilters();
        this.renderHistoryList();
    }
    
    generateMockData() {
        // 生成模拟的历史数据
        const categories = ['cleanser', 'toner', 'serum', 'moisturizer', 'sunscreen', 'mask'];
        const brands = ['兰蔻', '雅诗兰黛', '资生堂', '欧莱雅', 'SK-II', '海蓝之谜', '科颜氏', '倩碧'];
        const products = {
            cleanser: ['洁面乳', '洁面泡沫', '卸妆油', '洁面凝胶'],
            toner: ['爽肤水', '精华水', '保湿水', '收敛水'],
            serum: ['精华液', '精华素', '安瓶精华', '修复精华'],
            moisturizer: ['面霜', '乳液', '保湿霜', '晚霜'],
            sunscreen: ['防晒霜', '防晒乳', '防晒喷雾', '隔离霜'],
            mask: ['面膜', '睡眠面膜', '清洁面膜', '补水面膜']
        };
        
        this.allHistoryData = [];
        
        for (let i = 0; i < 24; i++) {
            const category = categories[Math.floor(Math.random() * categories.length)];
            const brand = brands[Math.floor(Math.random() * brands.length)];
            const productType = products[category][Math.floor(Math.random() * products[category].length)];
            const score = Math.floor(Math.random() * 40) + 60; // 60-100分
            const date = new Date();
            date.setDate(date.getDate() - Math.floor(Math.random() * 365));
            
            const item = {
                id: `item_${i + 1}`,
                title: `${brand} ${productType}`,
                brand: brand,
                category: category,
                score: score,
                date: date,
                ingredients: this.generateMockIngredients(),
                concerns: this.generateMockConcerns(score),
                recommendations: this.generateMockRecommendations(),
                skinMatch: Math.floor(Math.random() * 30) + 70,
                analysisTime: Math.floor(Math.random() * 5) + 1 // 1-5分钟
            };
            
            this.allHistoryData.push(item);
        }
        
        // 按日期排序
        this.allHistoryData.sort((a, b) => b.date - a.date);
    }
    
    generateMockIngredients() {
        const allIngredients = [
            '水', '甘油', '透明质酸钠', '烟酰胺', '维生素E', '角鲨烷',
            '神经酰胺', '泛醇', '尿囊素', '甘草酸二钾', '水杨酸', '果酸',
            '视黄醇', '维生素C', '胶原蛋白', '弹性蛋白', '咖啡因', '绿茶提取物'
        ];
        
        const count = Math.floor(Math.random() * 8) + 5;
        const selected = [];
        
        for (let i = 0; i < count; i++) {
            const ingredient = allIngredients[Math.floor(Math.random() * allIngredients.length)];
            if (!selected.includes(ingredient)) {
                selected.push(ingredient);
            }
        }
        
        return selected;
    }
    
    generateMockConcerns(score) {
        if (score >= 85) return [];
        
        const concerns = [
            { ingredient: '香精', issue: '可能引起敏感', severity: '轻微' },
            { ingredient: '酒精', issue: '可能导致干燥', severity: '中等' },
            { ingredient: '防腐剂', issue: '长期使用需注意', severity: '轻微' },
            { ingredient: '人工色素', issue: '敏感肌需谨慎', severity: '轻微' }
        ];
        
        const count = score < 70 ? 2 : 1;
        return concerns.slice(0, count);
    }
    
    generateMockRecommendations() {
        const recommendations = [
            '建议在使用前进行皮肤测试',
            '适合晚间使用，白天需要防晒',
            '与维生素C产品间隔使用',
            '建议从低浓度开始使用',
            '使用期间加强保湿',
            '避免与其他酸性产品同时使用'
        ];
        
        const count = Math.floor(Math.random() * 3) + 2;
        return recommendations.slice(0, count);
    }
    
    bindEvents() {
        // 搜索功能
        const searchInput = document.getElementById('search-input');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.filters.search = e.target.value.toLowerCase();
                this.applyFilters();
                this.renderHistoryList();
            });
        }
        
        // 筛选器
        const categoryFilter = document.getElementById('category-filter');
        if (categoryFilter) {
            categoryFilter.addEventListener('change', (e) => {
                this.filters.category = e.target.value;
                this.applyFilters();
                this.renderHistoryList();
            });
        }
        
        const scoreFilter = document.getElementById('score-filter');
        if (scoreFilter) {
            scoreFilter.addEventListener('change', (e) => {
                this.filters.score = e.target.value;
                this.applyFilters();
                this.renderHistoryList();
            });
        }
        
        const dateFilter = document.getElementById('date-filter');
        if (dateFilter) {
            dateFilter.addEventListener('change', (e) => {
                this.filters.date = e.target.value;
                this.applyFilters();
                this.renderHistoryList();
            });
        }
        
        // 排序
        const sortSelect = document.getElementById('sort-select');
        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => {
                this.sortBy = e.target.value;
                this.applyFilters();
                this.renderHistoryList();
            });
        }
        
        // 视图切换
        document.addEventListener('click', (e) => {
            if (e.target.matches('.view-btn')) {
                this.switchView(e.target.dataset.view);
            }
        });
        
        // 加载更多
        const loadMoreBtn = document.getElementById('load-more-btn');
        if (loadMoreBtn) {
            loadMoreBtn.addEventListener('click', () => {
                this.loadMore();
            });
        }
        
        // 历史项点击
        document.addEventListener('click', (e) => {
            if (e.target.closest('.history-item')) {
                const itemId = e.target.closest('.history-item').dataset.id;
                this.showItemDetail(itemId);
            }
        });
        
        // 模态框
        document.addEventListener('click', (e) => {
            if (e.target.matches('.modal-close')) {
                this.closeModal();
            }
            if (e.target.matches('#reanalyze-btn')) {
                this.reanalyzeItem();
            }
        });
        
        // 点击模态框外部关闭
        document.addEventListener('click', (e) => {
            if (e.target.matches('.modal')) {
                this.closeModal();
            }
        });
    }
    
    applyFilters() {
        this.filteredData = this.allHistoryData.filter(item => {
            // 搜索过滤
            if (this.filters.search && 
                !item.title.toLowerCase().includes(this.filters.search) &&
                !item.brand.toLowerCase().includes(this.filters.search)) {
                return false;
            }
            
            // 分类过滤
            if (this.filters.category !== 'all' && item.category !== this.filters.category) {
                return false;
            }
            
            // 评分过滤
            if (this.filters.score !== 'all') {
                const score = item.score;
                switch (this.filters.score) {
                    case 'excellent':
                        if (score < 90) return false;
                        break;
                    case 'good':
                        if (score < 80 || score >= 90) return false;
                        break;
                    case 'fair':
                        if (score < 70 || score >= 80) return false;
                        break;
                    case 'poor':
                        if (score >= 70) return false;
                        break;
                }
            }
            
            // 日期过滤
            if (this.filters.date !== 'all') {
                const now = new Date();
                const itemDate = item.date;
                const daysDiff = Math.floor((now - itemDate) / (1000 * 60 * 60 * 24));
                
                switch (this.filters.date) {
                    case 'week':
                        if (daysDiff > 7) return false;
                        break;
                    case 'month':
                        if (daysDiff > 30) return false;
                        break;
                    case 'quarter':
                        if (daysDiff > 90) return false;
                        break;
                    case 'year':
                        if (daysDiff > 365) return false;
                        break;
                }
            }
            
            return true;
        });
        
        // 排序
        this.filteredData.sort((a, b) => {
            switch (this.sortBy) {
                case 'date-desc':
                    return b.date - a.date;
                case 'date-asc':
                    return a.date - b.date;
                case 'score-desc':
                    return b.score - a.score;
                case 'score-asc':
                    return a.score - b.score;
                default:
                    return b.date - a.date;
            }
        });
        
        this.currentPage = 1;
    }
    
    switchView(view) {
        this.currentView = view;
        
        // 更新按钮状态
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-view="${view}"]`).classList.add('active');
        
        // 更新列表样式
        const historyList = document.getElementById('history-list');
        if (view === 'list') {
            historyList.classList.add('list-view');
        } else {
            historyList.classList.remove('list-view');
        }
        
        this.renderHistoryList();
    }
    
    renderHistoryList() {
        const historyList = document.getElementById('history-list');
        const emptyState = document.getElementById('empty-state');
        const loadMoreBtn = document.getElementById('load-more-btn');
        
        if (this.filteredData.length === 0) {
            historyList.innerHTML = '';
            emptyState.style.display = 'block';
            loadMoreBtn.style.display = 'none';
            return;
        }
        
        emptyState.style.display = 'none';
        
        const itemsToShow = this.filteredData.slice(0, this.currentPage * this.itemsPerPage);
        
        historyList.innerHTML = itemsToShow.map(item => this.renderHistoryItem(item)).join('');
        
        // 更新加载更多按钮
        if (itemsToShow.length < this.filteredData.length) {
            loadMoreBtn.style.display = 'block';
        } else {
            loadMoreBtn.style.display = 'none';
        }
    }
    
    renderHistoryItem(item) {
        const scoreClass = this.getScoreClass(item.score);
        const categoryName = this.getCategoryName(item.category);
        const formattedDate = this.formatDate(item.date);
        
        return `
            <div class="history-item" data-id="${item.id}">
                <div class="item-header">
                    <div>
                        <div class="item-title">${item.title}</div>
                        <div class="item-brand">${item.brand}</div>
                    </div>
                    <div class="item-score ${scoreClass}">
                        <span>⭐</span>
                        <span>${item.score}</span>
                    </div>
                </div>
                
                <div class="item-meta">
                    <div class="item-category">${categoryName}</div>
                    <div class="item-date">${formattedDate}</div>
                </div>
                
                <div class="item-summary">
                    <div class="summary-tags">
                        ${item.ingredients.slice(0, 3).map(ing => 
                            `<span class="summary-tag">${ing}</span>`
                        ).join('')}
                        ${item.concerns.map(concern => 
                            `<span class="summary-tag concern">${concern.ingredient}</span>`
                        ).join('')}
                    </div>
                </div>
                
                <div class="item-actions">
                    <button class="action-btn secondary">查看详情</button>
                    <button class="action-btn primary">重新分析</button>
                </div>
            </div>
        `;
    }
    
    getScoreClass(score) {
        if (score >= 90) return 'excellent';
        if (score >= 80) return 'good';
        if (score >= 70) return 'fair';
        return 'poor';
    }
    
    getCategoryName(category) {
        const names = {
            cleanser: '洁面',
            toner: '爽肤水',
            serum: '精华',
            moisturizer: '面霜',
            sunscreen: '防晒',
            mask: '面膜'
        };
        return names[category] || category;
    }
    
    formatDate(date) {
        const now = new Date();
        const diff = now - date;
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        
        if (days === 0) return '今天';
        if (days === 1) return '昨天';
        if (days < 7) return `${days}天前`;
        if (days < 30) return `${Math.floor(days / 7)}周前`;
        if (days < 365) return `${Math.floor(days / 30)}个月前`;
        return `${Math.floor(days / 365)}年前`;
    }
    
    loadMore() {
        this.currentPage++;
        this.renderHistoryList();
    }
    
    showItemDetail(itemId) {
        const item = this.allHistoryData.find(i => i.id === itemId);
        if (!item) return;
        
        const modal = document.getElementById('detail-modal');
        const modalTitle = document.getElementById('modal-title');
        const modalBody = document.getElementById('modal-body');
        
        modalTitle.textContent = `${item.title} - 分析详情`;
        
        modalBody.innerHTML = `
            <div class="detail-content">
                <div class="detail-header">
                    <div class="detail-score">
                        <div class="score-circle">
                            <span class="score-number">${item.score}</span>
                            <span class="score-label">综合评分</span>
                        </div>
                    </div>
                    <div class="detail-info">
                        <div class="info-item">
                            <span class="label">品牌:</span>
                            <span class="value">${item.brand}</span>
                        </div>
                        <div class="info-item">
                            <span class="label">分类:</span>
                            <span class="value">${this.getCategoryName(item.category)}</span>
                        </div>
                        <div class="info-item">
                            <span class="label">分析时间:</span>
                            <span class="value">${this.formatDate(item.date)}</span>
                        </div>
                        <div class="info-item">
                            <span class="label">肌肤匹配度:</span>
                            <span class="value">${item.skinMatch}%</span>
                        </div>
                    </div>
                </div>
                
                <div class="detail-sections">
                    <div class="detail-section">
                        <h4>🧪 成分列表</h4>
                        <div class="ingredients-grid">
                            ${item.ingredients.map(ing => 
                                `<span class="ingredient-tag">${ing}</span>`
                            ).join('')}
                        </div>
                    </div>
                    
                    ${item.concerns.length > 0 ? `
                        <div class="detail-section">
                            <h4>⚠️ 注意事项</h4>
                            <div class="concerns-list">
                                ${item.concerns.map(concern => `
                                    <div class="concern-item">
                                        <span class="concern-name">${concern.ingredient}</span>
                                        <span class="concern-desc">${concern.issue}</span>
                                        <span class="concern-level ${concern.severity}">${concern.severity}</span>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    ` : ''}
                    
                    <div class="detail-section">
                        <h4>💡 使用建议</h4>
                        <ul class="recommendations">
                            ${item.recommendations.map(rec => `<li>${rec}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            </div>
        `;
        
        modal.classList.add('show');
        
        // 添加详情页面样式
        this.addDetailStyles();
    }
    
    addDetailStyles() {
        if (document.getElementById('detail-styles')) return;
        
        const style = document.createElement('style');
        style.id = 'detail-styles';
        style.textContent = `
            .detail-content {
                color: white;
            }
            
            .detail-header {
                display: flex;
                gap: 30px;
                margin-bottom: 30px;
                align-items: center;
            }
            
            .detail-score .score-circle {
                width: 100px;
                height: 100px;
                border-radius: 50%;
                background: linear-gradient(45deg, #667eea, #764ba2);
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
            }
            
            .detail-score .score-number {
                font-size: 2rem;
                font-weight: 700;
                color: white;
            }
            
            .detail-score .score-label {
                font-size: 0.8rem;
                color: rgba(255, 255, 255, 0.9);
            }
            
            .detail-info {
                flex: 1;
            }
            
            .info-item {
                display: flex;
                justify-content: space-between;
                margin-bottom: 10px;
                padding: 8px 0;
                border-bottom: 1px solid rgba(255, 255, 255, 0.1);
            }
            
            .info-item .label {
                color: rgba(255, 255, 255, 0.7);
            }
            
            .info-item .value {
                font-weight: 500;
            }
            
            .detail-section {
                margin-bottom: 25px;
            }
            
            .detail-section h4 {
                font-size: 1.2rem;
                margin-bottom: 15px;
                color: white;
            }
            
            .ingredients-grid {
                display: flex;
                flex-wrap: wrap;
                gap: 10px;
            }
            
            .ingredient-tag {
                padding: 8px 15px;
                background: rgba(102, 126, 234, 0.2);
                color: #667eea;
                border-radius: 20px;
                font-size: 0.9rem;
            }
            
            .concerns-list {
                display: flex;
                flex-direction: column;
                gap: 10px;
            }
            
            .concern-item {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 12px 15px;
                background: rgba(244, 67, 54, 0.1);
                border-radius: 10px;
                border-left: 4px solid #F44336;
            }
            
            .concern-name {
                font-weight: 600;
            }
            
            .concern-desc {
                flex: 1;
                margin: 0 15px;
                color: rgba(255, 255, 255, 0.8);
            }
            
            .concern-level {
                padding: 4px 10px;
                border-radius: 12px;
                font-size: 0.8rem;
                font-weight: 500;
            }
            
            .concern-level.轻微 {
                background: rgba(255, 193, 7, 0.2);
                color: #FFC107;
            }
            
            .concern-level.中等 {
                background: rgba(255, 152, 0, 0.2);
                color: #FF9800;
            }
            
            .recommendations {
                list-style: none;
                padding: 0;
            }
            
            .recommendations li {
                padding: 10px 0;
                padding-left: 25px;
                position: relative;
                color: rgba(255, 255, 255, 0.8);
                border-bottom: 1px solid rgba(255, 255, 255, 0.1);
            }
            
            .recommendations li::before {
                content: '💡';
                position: absolute;
                left: 0;
            }
            
            @media (max-width: 768px) {
                .detail-header {
                    flex-direction: column;
                    text-align: center;
                }
                
                .concern-item {
                    flex-direction: column;
                    gap: 8px;
                    text-align: center;
                }
                
                .concern-desc {
                    margin: 0;
                }
            }
        `;
        
        document.head.appendChild(style);
    }
    
    closeModal() {
        const modal = document.getElementById('detail-modal');
        modal.classList.remove('show');
    }
    
    reanalyzeItem() {
        // 跳转到分析页面
        navigateToPage('analyze.html');
    }
    
    updateStats() {
        const totalAnalyses = this.allHistoryData.length;
        const avgScore = (this.allHistoryData.reduce((sum, item) => sum + item.score, 0) / totalAnalyses).toFixed(1);
        const excellentCount = this.allHistoryData.filter(item => item.score >= 90).length;
        const concernCount = this.allHistoryData.filter(item => item.concerns.length > 0).length;
        
        document.getElementById('total-analyses').textContent = totalAnalyses;
        document.getElementById('avg-score').textContent = avgScore;
        document.getElementById('excellent-count').textContent = excellentCount;
        document.getElementById('concern-count').textContent = concernCount;
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    new HistoryManager();
});

// 导出类供其他脚本使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = HistoryManager;
}