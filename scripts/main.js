// 主要JavaScript功能

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initScrollEffects();
    initMobileMenu();
    showDemoNotice();
});

// 显示Demo演示说明
function showDemoNotice() {
    // 只在首页显示
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    if (currentPage !== 'index.html' && currentPage !== '') return;
    
    // 检查是否已经显示过（使用localStorage记录）
    const hasShownNotice = localStorage.getItem('demoNoticeShown');
    if (hasShownNotice) return;
    
    // 延迟显示，让页面先加载完成
    setTimeout(() => {
        showDemoModal();
    }, 1000);
}

// 显示Demo说明模态框
function showDemoModal() {
    const modal = document.createElement('div');
    modal.className = 'demo-modal-overlay';
    modal.innerHTML = `
        <div class="demo-modal">
            <div class="demo-modal-header">
                <h2>🚀 欢迎体验 BetterCosmetics Demo</h2>
                <button class="demo-modal-close" onclick="closeDemoModal()">&times;</button>
            </div>
            <div class="demo-modal-body">
                <div class="demo-info">
                    <div class="demo-section">
                        <h3>📱 当前版本：Demo演示阶段</h3>
                        <p>您正在体验的是 BetterCosmetics 的演示版本，主要用于功能展示和用户体验测试。</p>
                    </div>
                    
                    <div class="demo-section">
                        <h3>✨ Demo版本功能</h3>
                        <ul>
                            <li>🔍 智能成分分析（模拟数据）</li>
                            <li>📸 OCR成分识别与纠错</li>
                            <li>📊 个性化分析报告</li>
                            <li>📱 响应式界面设计</li>
                            <li>🌙 深色模式自适应</li>
                        </ul>
                    </div>
                    
                    <div class="demo-section">
                        <h3>🎯 完整版本规划</h3>
                        <ul>
                            <li>🤖 真实AI成分分析引擎</li>
                            <li>🔬 专业化妆品数据库</li>
                            <li>👤 用户账户与历史记录</li>
                            <li>🏥 皮肤科医生合作内容</li>
                            <li>🛒 产品推荐与购买链接</li>
                        </ul>
                    </div>
                    
                    <div class="demo-notice">
                        <p><strong>⏰ 正式版上线时间：</strong>开发中，具体时间待定</p>
                        <p><strong>💡 提示：</strong>Demo版本的分析结果仅供参考，不构成专业建议</p>
                    </div>
                </div>
            </div>
            <div class="demo-modal-footer">
                <button class="btn btn-outline" onclick="closeDemoModal()">我知道了</button>
                <button class="btn btn-primary" onclick="closeDemoModal(); startDemo()">开始体验</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // 添加样式
    if (!document.getElementById('demo-modal-styles')) {
        const styles = document.createElement('style');
        styles.id = 'demo-modal-styles';
        styles.textContent = `
            .demo-modal-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 2000;
                animation: fadeIn 0.3s ease;
            }
            
            .demo-modal {
                background: white;
                border-radius: 16px;
                max-width: 600px;
                width: 90vw;
                max-height: 80vh;
                overflow-y: auto;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
                animation: slideUp 0.3s ease;
            }
            
            .demo-modal-header {
                padding: 2rem 2rem 1rem;
                border-bottom: 1px solid #e9ecef;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            
            .demo-modal-header h2 {
                margin: 0;
                color: #2c3e50;
                font-size: 1.5rem;
            }
            
            .demo-modal-close {
                background: none;
                border: none;
                font-size: 2rem;
                color: #6c757d;
                cursor: pointer;
                padding: 0;
                width: 40px;
                height: 40px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                transition: all 0.3s ease;
            }
            
            .demo-modal-close:hover {
                background: #f8f9fa;
                color: #495057;
            }
            
            .demo-modal-body {
                padding: 1.5rem 2rem;
            }
            
            .demo-section {
                margin-bottom: 1.5rem;
            }
            
            .demo-section h3 {
                color: #495057;
                font-size: 1.1rem;
                margin-bottom: 0.5rem;
            }
            
            .demo-section p {
                color: #6c757d;
                line-height: 1.6;
                margin-bottom: 0.5rem;
            }
            
            .demo-section ul {
                color: #6c757d;
                line-height: 1.6;
                padding-left: 1.2rem;
            }
            
            .demo-section li {
                margin-bottom: 0.3rem;
            }
            
            .demo-notice {
                background: #f8f9fa;
                padding: 1rem;
                border-radius: 8px;
                border-left: 4px solid #ffc107;
            }
            
            .demo-notice p {
                margin-bottom: 0.5rem;
                color: #495057;
            }
            
            .demo-modal-footer {
                padding: 1rem 2rem 2rem;
                display: flex;
                gap: 1rem;
                justify-content: flex-end;
            }
            
            @keyframes fadeIn {
                 from { opacity: 0; }
                 to { opacity: 1; }
             }
             
             @keyframes fadeOut {
                 from { opacity: 1; }
                 to { opacity: 0; }
             }
             
             @keyframes slideUp {
                 from {
                     opacity: 0;
                     transform: translateY(30px);
                 }
                 to {
                     opacity: 1;
                     transform: translateY(0);
                 }
             }
            
            @media (max-width: 768px) {
                .demo-modal {
                    width: 95vw;
                    max-height: 90vh;
                }
                
                .demo-modal-header,
                .demo-modal-body {
                    padding-left: 1.5rem;
                    padding-right: 1.5rem;
                }
                
                .demo-modal-footer {
                    flex-direction: column;
                    padding: 1rem 1.5rem 1.5rem;
                }
                
                .demo-modal-footer .btn {
                    width: 100%;
                }
            }
            
            @media (prefers-color-scheme: dark) {
                .demo-modal {
                    background: #2c3e50;
                    color: #ecf0f1;
                }
                
                .demo-modal-header {
                    border-bottom-color: #34495e;
                }
                
                .demo-modal-header h2 {
                    color: #ecf0f1;
                }
                
                .demo-section h3 {
                    color: #bdc3c7;
                }
                
                .demo-section p,
                .demo-section ul {
                    color: #95a5a6;
                }
                
                .demo-notice {
                    background: #34495e;
                    border-left-color: #f39c12;
                }
                
                .demo-notice p {
                    color: #bdc3c7;
                }
                
                .demo-modal-close:hover {
                    background: #34495e;
                    color: #ecf0f1;
                }
            }
        `;
        document.head.appendChild(styles);
    }
}

// 关闭Demo说明模态框
function closeDemoModal() {
    const modal = document.querySelector('.demo-modal-overlay');
    if (modal) {
        modal.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
    
    // 记录已显示过
    localStorage.setItem('demoNoticeShown', 'true');
}

// 开始Demo体验
function startDemo() {
    // 可以添加引导用户到分析页面的逻辑
    showNotification('欢迎体验 BetterCosmetics！点击"智能分析"开始使用', 'success');
}

// 导航功能
function initNavigation() {
    // 高亮当前页面的导航链接
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    // 平滑滚动到锚点
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// 滚动效果
function initScrollEffects() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        
        // 导航栏背景变化
        if (scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.15)';
            navbar.style.borderBottom = '1px solid rgba(255, 255, 255, 0.2)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.1)';
            navbar.style.borderBottom = '1px solid rgba(255, 255, 255, 0.1)';
        }
        
        // 视差效果
        const heroElements = document.querySelectorAll('.floating');
        heroElements.forEach(element => {
            const speed = 0.5;
            const yPos = -(scrollY * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// 移动端菜单
function initMobileMenu() {
    // 创建移动端菜单按钮
    const navbar = document.querySelector('.navbar');
    const navContent = document.querySelector('.nav-content');
    const navLinks = document.querySelector('.nav-links');
    
    // 检查是否是移动端
    if (window.innerWidth <= 768) {
        createMobileMenuButton();
    }
    
    // 窗口大小改变时重新检查
    window.addEventListener('resize', () => {
        if (window.innerWidth <= 768) {
            createMobileMenuButton();
        } else {
            removeMobileMenuButton();
        }
    });
}

function createMobileMenuButton() {
    const navContent = document.querySelector('.nav-content');
    const navLinks = document.querySelector('.nav-links');
    
    // 检查是否已经存在菜单按钮
    if (document.querySelector('.mobile-menu-btn')) return;
    
    const menuBtn = document.createElement('button');
    menuBtn.className = 'mobile-menu-btn';
    menuBtn.innerHTML = '☰';
    menuBtn.style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 5px;
        border-radius: 5px;
        transition: all 0.3s ease;
    `;
    
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('mobile-active');
        menuBtn.innerHTML = navLinks.classList.contains('mobile-active') ? '✕' : '☰';
    });
    
    navContent.appendChild(menuBtn);
    
    // 添加移动端导航样式
    navLinks.style.cssText = `
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: rgba(255, 255, 255, 0.15);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        flex-direction: column;
        padding: 20px;
        transform: translateY(-100%);
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
    `;
    
    // 添加激活状态样式
    const style = document.createElement('style');
    style.textContent = `
        .nav-links.mobile-active {
            transform: translateY(0) !important;
            opacity: 1 !important;
            visibility: visible !important;
        }
    `;
    document.head.appendChild(style);
}

function removeMobileMenuButton() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuBtn) {
        menuBtn.remove();
    }
    
    if (navLinks) {
        navLinks.style.cssText = '';
        navLinks.classList.remove('mobile-active');
    }
}

// 工具函数
function showLoading(element, text = '加载中...') {
    const originalText = element.textContent;
    element.textContent = text;
    element.disabled = true;
    element.style.opacity = '0.7';
    
    return () => {
        element.textContent = originalText;
        element.disabled = false;
        element.style.opacity = '1';
    };
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 10px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        transform: translateX(100%);
        transition: all 0.3s ease;
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
    `;
    
    // 根据类型设置背景色
    switch(type) {
        case 'success':
            notification.style.background = 'rgba(76, 175, 80, 0.9)';
            break;
        case 'error':
            notification.style.background = 'rgba(244, 67, 54, 0.9)';
            break;
        case 'warning':
            notification.style.background = 'rgba(255, 152, 0, 0.9)';
            break;
        default:
            notification.style.background = 'rgba(33, 150, 243, 0.9)';
    }
    
    document.body.appendChild(notification);
    
    // 显示动画
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // 自动隐藏
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// 页面切换动画
function navigateToPage(url) {
    // 添加页面退出动画
    document.body.style.opacity = '0';
    document.body.style.transform = 'translateY(-20px)';
    
    setTimeout(() => {
        window.location.href = url;
    }, 300);
}

// 导出函数供其他脚本使用
window.BetterCosmetics = {
    showLoading,
    showNotification,
    navigateToPage
};