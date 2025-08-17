// 个人中心页面功能

// 页面初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeProfile();
    initializeTabs();
    initializeSkinProfile();
    initializeFavorites();
    initializeAchievements();
    initializeSettings();
});

// 初始化个人中心
function initializeProfile() {
    // 模拟用户数据
    const userData = {
        name: '小美',
        subtitle: '护肤达人 · 已使用 180 天',
        avatar: 'XM',
        stats: {
            analyses: 42,
            favorites: 18,
            achievements: 8
        }
    };
    
    // 更新用户信息
    updateUserInfo(userData);
    
    // 绑定头像编辑事件
    const avatarEditBtn = document.querySelector('.avatar-edit-btn');
    if (avatarEditBtn) {
        avatarEditBtn.addEventListener('click', handleAvatarEdit);
    }
}

// 更新用户信息
function updateUserInfo(userData) {
    const nameElement = document.querySelector('.profile-name');
    const subtitleElement = document.querySelector('.profile-subtitle');
    const avatarElement = document.querySelector('.avatar-circle');
    
    if (nameElement) nameElement.textContent = userData.name;
    if (subtitleElement) subtitleElement.textContent = userData.subtitle;
    if (avatarElement) avatarElement.textContent = userData.avatar;
    
    // 更新统计数据
    const statNumbers = document.querySelectorAll('.stat-number');
    if (statNumbers.length >= 3) {
        statNumbers[0].textContent = userData.stats.analyses;
        statNumbers[1].textContent = userData.stats.favorites;
        statNumbers[2].textContent = userData.stats.achievements;
    }
}

// 头像编辑处理
function handleAvatarEdit() {
    // 创建文件输入
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*';
    fileInput.style.display = 'none';
    
    fileInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                const avatarCircle = document.querySelector('.avatar-circle');
                if (avatarCircle) {
                    avatarCircle.style.backgroundImage = `url(${e.target.result})`;
                    avatarCircle.style.backgroundSize = 'cover';
                    avatarCircle.style.backgroundPosition = 'center';
                    avatarCircle.textContent = '';
                }
                showNotification('头像更新成功！', 'success');
            };
            reader.readAsDataURL(file);
        }
    });
    
    document.body.appendChild(fileInput);
    fileInput.click();
    document.body.removeChild(fileInput);
}

// 初始化标签页
function initializeTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');
    
    tabBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            // 移除所有活动状态
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanels.forEach(p => p.classList.remove('active'));
            
            // 添加活动状态
            btn.classList.add('active');
            if (tabPanels[index]) {
                tabPanels[index].classList.add('active');
            }
            
            // 根据标签页加载相应内容
            loadTabContent(btn.dataset.tab || btn.textContent.toLowerCase());
        });
    });
    
    // 默认加载第一个标签页
    if (tabBtns.length > 0) {
        tabBtns[0].click();
    }
}

// 加载标签页内容
function loadTabContent(tabName) {
    switch(tabName) {
        case '概览':
        case 'overview':
            loadOverviewContent();
            break;
        case '肌肤档案':
        case 'skin-profile':
            loadSkinProfileContent();
            break;
        case '收藏夹':
        case 'favorites':
            loadFavoritesContent();
            break;
        case '成就':
        case 'achievements':
            loadAchievementsContent();
            break;
        case '设置':
        case 'settings':
            loadSettingsContent();
            break;
    }
}

// 加载概览内容
function loadOverviewContent() {
    // 模拟最近分析数据
    const recentAnalyses = [
        { title: '兰蔻小黑瓶精华', score: 92, date: '2024-01-15' },
        { title: 'SK-II神仙水', score: 88, date: '2024-01-12' },
        { title: '雅诗兰黛小棕瓶', score: 85, date: '2024-01-10' }
    ];
    
    const recentContainer = document.querySelector('.recent-analyses');
    if (recentContainer) {
        recentContainer.innerHTML = recentAnalyses.map(item => `
            <div class="recent-item" onclick="viewAnalysisDetail('${item.title}')">
                <div class="recent-score">${item.score}</div>
                <div class="recent-info">
                    <div class="recent-title">${item.title}</div>
                    <div class="recent-date">${item.date}</div>
                </div>
            </div>
        `).join('');
    }
    
    // 模拟肌肤状态数据
    const skinStatus = {
        type: '混合性',
        sensitivity: '低敏感',
        hydration: '良好',
        oiliness: '中等',
        lastUpdate: '2024-01-15'
    };
    
    const statusContainer = document.querySelector('.skin-status');
    if (statusContainer) {
        statusContainer.innerHTML = `
            <div class="status-item">
                <span class="status-label">肌肤类型</span>
                <span class="status-value">${skinStatus.type}</span>
            </div>
            <div class="status-item">
                <span class="status-label">敏感度</span>
                <span class="status-value sensitive-low">${skinStatus.sensitivity}</span>
            </div>
            <div class="status-item">
                <span class="status-label">水分状态</span>
                <span class="status-value">${skinStatus.hydration}</span>
            </div>
            <div class="status-item">
                <span class="status-label">出油状态</span>
                <span class="status-value">${skinStatus.oiliness}</span>
            </div>
            <div class="status-item">
                <span class="status-label">最后更新</span>
                <span class="status-value">${skinStatus.lastUpdate}</span>
            </div>
        `;
    }
    
    // 模拟推荐产品
    const recommendations = [
        { icon: '🧴', title: '温和洁面乳', desc: '适合混合性肌肤', score: '95%' },
        { icon: '💧', title: '保湿精华', desc: '提升肌肤水分', score: '92%' },
        { icon: '🌙', title: '夜间修护霜', desc: '夜间深层滋养', score: '89%' }
    ];
    
    const recommendationsContainer = document.querySelector('.recommendations-grid');
    if (recommendationsContainer) {
        recommendationsContainer.innerHTML = recommendations.map(item => `
            <div class="recommendation-item" onclick="viewProductDetail('${item.title}')">
                <span class="recommendation-icon">${item.icon}</span>
                <div class="recommendation-title">${item.title}</div>
                <div class="recommendation-desc">${item.desc}</div>
                <span class="recommendation-score">匹配度 ${item.score}</span>
            </div>
        `).join('');
    }
}

// 初始化肌肤档案
function initializeSkinProfile() {
    // 肌肤类型选择
    const skinTypeOptions = document.querySelectorAll('.skin-type-option');
    skinTypeOptions.forEach(option => {
        option.addEventListener('click', function() {
            skinTypeOptions.forEach(opt => opt.classList.remove('selected'));
            this.classList.add('selected');
        });
    });
    
    // 肌肤问题标签选择
    const concernTags = document.querySelectorAll('.concern-tag');
    concernTags.forEach(tag => {
        tag.addEventListener('click', function() {
            this.classList.toggle('selected');
        });
    });
    
    // 护肤目标标签选择
    const goalTags = document.querySelectorAll('.goal-tag');
    goalTags.forEach(tag => {
        tag.addEventListener('click', function() {
            this.classList.toggle('selected');
        });
    });
    
    // 保存按钮事件
    const saveBtn = document.querySelector('.btn-primary');
    if (saveBtn) {
        saveBtn.addEventListener('click', saveSkinProfile);
    }
}

// 保存肌肤档案
function saveSkinProfile() {
    const selectedSkinType = document.querySelector('.skin-type-option.selected');
    const selectedConcerns = document.querySelectorAll('.concern-tag.selected');
    const selectedGoals = document.querySelectorAll('.goal-tag.selected');
    
    const profileData = {
        skinType: selectedSkinType ? selectedSkinType.querySelector('.type-name').textContent : null,
        concerns: Array.from(selectedConcerns).map(tag => tag.textContent),
        goals: Array.from(selectedGoals).map(tag => tag.textContent),
        age: document.querySelector('select[name="age"]')?.value,
        gender: document.querySelector('select[name="gender"]')?.value,
        climate: document.querySelector('select[name="climate"]')?.value,
        lifestyle: document.querySelector('select[name="lifestyle"]')?.value
    };
    
    // 模拟保存过程
    showLoading('正在保存肌肤档案...');
    
    setTimeout(() => {
        hideLoading();
        showNotification('肌肤档案保存成功！', 'success');
        console.log('保存的肌肤档案数据:', profileData);
    }, 1500);
}

// 初始化收藏夹
function initializeFavorites() {
    // 筛选器事件
    const filterSelect = document.querySelector('.favorites-filter select');
    if (filterSelect) {
        filterSelect.addEventListener('change', function() {
            filterFavorites(this.value);
        });
    }
}

// 加载收藏夹内容
function loadFavoritesContent() {
    const favorites = [
        {
            title: '兰蔻小黑瓶精华',
            brand: 'Lancôme',
            category: '精华',
            score: 92,
            date: '2024-01-15',
            type: 'product'
        },
        {
            title: 'SK-II神仙水',
            brand: 'SK-II',
            category: '爽肤水',
            score: 88,
            date: '2024-01-12',
            type: 'product'
        },
        {
            title: '混合性肌肤护理方案',
            brand: 'BetterCosmetics',
            category: '护理方案',
            score: 95,
            date: '2024-01-10',
            type: 'routine'
        }
    ];
    
    const favoritesGrid = document.querySelector('.favorites-grid');
    if (favoritesGrid) {
        favoritesGrid.innerHTML = favorites.map(item => `
            <div class="favorite-item" data-type="${item.type}">
                <div class="favorite-header">
                    <div>
                        <div class="favorite-title">${item.title}</div>
                        <div class="favorite-brand">${item.brand}</div>
                    </div>
                    <div class="favorite-score">${item.score}分</div>
                </div>
                <div class="favorite-meta">
                    <span class="favorite-category">${item.category}</span>
                    <span class="favorite-date">${item.date}</span>
                </div>
                <div class="favorite-actions">
                    <button class="favorite-btn primary" onclick="viewFavoriteDetail('${item.title}')">查看详情</button>
                    <button class="favorite-btn secondary" onclick="removeFavorite('${item.title}')">移除收藏</button>
                </div>
            </div>
        `).join('');
    }
}

// 筛选收藏夹
function filterFavorites(filterType) {
    const favoriteItems = document.querySelectorAll('.favorite-item');
    
    favoriteItems.forEach(item => {
        if (filterType === 'all' || item.dataset.type === filterType) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

// 初始化成就系统
function initializeAchievements() {
    // 成就数据会在loadAchievementsContent中处理
}

// 加载成就内容
function loadAchievementsContent() {
    const achievements = [
        {
            id: 'first_analysis',
            title: '初次体验',
            desc: '完成第一次成分分析',
            icon: '🎯',
            unlocked: true,
            progress: 100,
            maxProgress: 1
        },
        {
            id: 'analysis_master',
            title: '分析达人',
            desc: '完成50次成分分析',
            icon: '🔬',
            unlocked: false,
            progress: 42,
            maxProgress: 50
        },
        {
            id: 'skin_expert',
            title: '护肤专家',
            desc: '建立完整的肌肤档案',
            icon: '👩‍⚕️',
            unlocked: true,
            progress: 100,
            maxProgress: 1
        },
        {
            id: 'collector',
            title: '收藏家',
            desc: '收藏20个产品或方案',
            icon: '💎',
            unlocked: false,
            progress: 18,
            maxProgress: 20
        },
        {
            id: 'consistent_user',
            title: '坚持不懈',
            desc: '连续使用30天',
            icon: '📅',
            unlocked: false,
            progress: 25,
            maxProgress: 30
        },
        {
            id: 'sharer',
            title: '分享达人',
            desc: '分享5次分析结果',
            icon: '📤',
            unlocked: false,
            progress: 2,
            maxProgress: 5
        }
    ];
    
    const achievementsGrid = document.querySelector('.achievements-grid');
    if (achievementsGrid) {
        achievementsGrid.innerHTML = achievements.map(achievement => {
            const progressPercent = (achievement.progress / achievement.maxProgress) * 100;
            const statusText = achievement.unlocked ? '已解锁' : `${achievement.progress}/${achievement.maxProgress}`;
            
            return `
                <div class="achievement-item ${achievement.unlocked ? 'unlocked' : ''}">
                    <div class="achievement-badge">${achievement.icon}</div>
                    <div class="achievement-title">${achievement.title}</div>
                    <div class="achievement-desc">${achievement.desc}</div>
                    <div class="achievement-progress">
                        <div class="progress-fill" style="width: ${progressPercent}%"></div>
                    </div>
                    <div class="achievement-status">${statusText}</div>
                </div>
            `;
        }).join('');
    }
}

// 初始化设置
function initializeSettings() {
    // 开关按钮事件
    const switches = document.querySelectorAll('.switch input');
    switches.forEach(switchInput => {
        switchInput.addEventListener('change', function() {
            const settingName = this.closest('.setting-item').querySelector('.setting-title').textContent;
            console.log(`${settingName}: ${this.checked ? '开启' : '关闭'}`);
            
            // 这里可以添加具体的设置保存逻辑
            showNotification(`${settingName}已${this.checked ? '开启' : '关闭'}`, 'info');
        });
    });
    
    // 账户操作按钮
    const changePasswordBtn = document.querySelector('.btn-secondary');
    if (changePasswordBtn && changePasswordBtn.textContent.includes('修改密码')) {
        changePasswordBtn.addEventListener('click', handleChangePassword);
    }
    
    const deleteAccountBtn = document.querySelector('.btn-danger');
    if (deleteAccountBtn) {
        deleteAccountBtn.addEventListener('click', handleDeleteAccount);
    }
}

// 处理修改密码
function handleChangePassword() {
    // 这里可以打开修改密码的模态框
    showNotification('修改密码功能开发中...', 'info');
}

// 处理删除账户
function handleDeleteAccount() {
    if (confirm('确定要删除账户吗？此操作不可恢复！')) {
        showNotification('账户删除功能开发中...', 'warning');
    }
}

// 查看分析详情
function viewAnalysisDetail(title) {
    showNotification(`正在查看 ${title} 的分析详情...`, 'info');
    // 这里可以跳转到分析详情页面或打开模态框
}

// 查看产品详情
function viewProductDetail(title) {
    showNotification(`正在查看 ${title} 的产品详情...`, 'info');
    // 这里可以跳转到产品详情页面
}

// 查看收藏详情
function viewFavoriteDetail(title) {
    showNotification(`正在查看 ${title} 的详细信息...`, 'info');
    // 这里可以打开详情模态框
}

// 移除收藏
function removeFavorite(title) {
    if (confirm(`确定要移除收藏 ${title} 吗？`)) {
        // 找到对应的收藏项并移除
        const favoriteItems = document.querySelectorAll('.favorite-item');
        favoriteItems.forEach(item => {
            const itemTitle = item.querySelector('.favorite-title').textContent;
            if (itemTitle === title) {
                item.style.animation = 'fadeOut 0.3s ease';
                setTimeout(() => {
                    item.remove();
                    showNotification(`已移除收藏 ${title}`, 'success');
                }, 300);
            }
        });
    }
}

// 工具函数
function showLoading(message = '加载中...') {
    // 显示加载状态
    const loadingDiv = document.createElement('div');
    loadingDiv.id = 'profile-loading';
    loadingDiv.innerHTML = `
        <div style="
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            backdrop-filter: blur(5px);
        ">
            <div style="
                background: rgba(255, 255, 255, 0.1);
                padding: 30px;
                border-radius: 20px;
                text-align: center;
                color: white;
                backdrop-filter: blur(20px);
                border: 1px solid rgba(255, 255, 255, 0.2);
            ">
                <div style="
                    width: 40px;
                    height: 40px;
                    border: 3px solid rgba(255, 255, 255, 0.3);
                    border-top: 3px solid white;
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                    margin: 0 auto 15px;
                "></div>
                <div>${message}</div>
            </div>
        </div>
    `;
    document.body.appendChild(loadingDiv);
}

function hideLoading() {
    const loadingDiv = document.getElementById('profile-loading');
    if (loadingDiv) {
        loadingDiv.remove();
    }
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background: rgba(255, 255, 255, 0.1);
        color: white;
        border-radius: 10px;
        backdrop-filter: blur(20px);
        border: 1px solid rgba(255, 255, 255, 0.2);
        z-index: 10001;
        animation: slideInRight 0.3s ease;
        max-width: 300px;
        word-wrap: break-word;
    `;
    
    // 根据类型设置不同的颜色
    switch(type) {
        case 'success':
            notification.style.borderColor = 'rgba(76, 175, 80, 0.5)';
            notification.style.background = 'rgba(76, 175, 80, 0.1)';
            break;
        case 'warning':
            notification.style.borderColor = 'rgba(255, 193, 7, 0.5)';
            notification.style.background = 'rgba(255, 193, 7, 0.1)';
            break;
        case 'error':
            notification.style.borderColor = 'rgba(244, 67, 54, 0.5)';
            notification.style.background = 'rgba(244, 67, 54, 0.1)';
            break;
    }
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// 添加必要的CSS动画
const profileStyles = document.createElement('style');
profileStyles.textContent = `
    @keyframes fadeOut {
        from { opacity: 1; transform: translateY(0); }
        to { opacity: 0; transform: translateY(-20px); }
    }
    
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
`;
document.head.appendChild(profileStyles);

// 导出函数供其他脚本使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeProfile,
        updateUserInfo,
        loadTabContent,
        saveSkinProfile,
        filterFavorites,
        viewAnalysisDetail,
        viewProductDetail,
        viewFavoriteDetail,
        removeFavorite
    };
}