// main.js - 完整修复版
// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM加载完成，开始初始化...');
    
    // 1. 当前页面导航项高亮
    function highlightCurrentPage() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            
            // 获取链接指向的页面
            const linkHref = link.getAttribute('href');
            
            // 如果是首页
            if (currentPage === 'index.html' || currentPage === '') {
                if (linkHref === 'index.html' || linkHref === './') {
                    link.classList.add('active');
                }
            }
            // 如果是其他页面
            else if (linkHref.includes(currentPage)) {
                link.classList.add('active');
            }
        });
    }
    
    highlightCurrentPage();
    
    // 2. 滚动时头部效果
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.site-header');
        if (!header) return;
        
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // 添加滚动阴影效果
        if (scrollTop > 10) {
            header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = '0 2px 15px rgba(0, 0, 0, 0.08)';
        }
    });
    
    // 3. Logo点击返回首页
    const logoArea = document.querySelector('.logo-area');
    if (logoArea) {
        logoArea.addEventListener('click', function() {
            window.location.href = 'index.html';
        });
    }
    
    // 4. 初始化轮播图（只在首页初始化）
    if (document.querySelector('.banner-slider')) {
        initSlider();
    }
    
    // 5. 初始化数字计数器
    initStatsCounter();
    
    // 6. 初始化案例轮播
    if (document.querySelector('.case-carousel')) {
        initCaseCarousel();
    }
    
    // 7. 初始化合作伙伴Logo动画
    if (document.querySelector('.partner-logo')) {
        initPartnerLogos();
    }
    
    // 8. 初始化卡片悬停效果
    if (document.querySelector('.service-card')) {
        enhanceCardHover();
    }
    
    // 9. 初始化新闻卡片效果
    if (document.querySelector('.news-card')) {
        initNewsCards();
    }
    
    // 10. 初始化时间线动画
    if (document.querySelector('.news-timeline')) {
        initTimelineAnimation();
    }
    
    // 11. 初始化新闻订阅表单
    if (document.getElementById('newsletterForm')) {
        initNewsletterForm();
    }
    
    // 12. 初始化回到顶部
    if (document.getElementById('backToTop')) {
        initBackToTop();
    }
    
    // 13. 初始化页脚效果
    if (document.querySelector('.site-footer')) {
        initFooterEffects();
    }
    
    console.log('所有功能初始化完成！');
});

// 轮播图功能
function initSlider() {
    console.log('初始化轮播图...');
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const progressBar = document.getElementById('progressBar');
    
    if (!slides.length) {
        console.log('未找到轮播图元素');
        return;
    }
    
    console.log('找到轮播图数量:', slides.length);
    
    let currentSlide = 0;
    let slideInterval;
    const slideDuration = 5000; // 5秒切换
    
    // 显示指定幻灯片
    function showSlide(n) {
        console.log('切换到幻灯片:', n);
        // 移除当前活动状态
        slides[currentSlide].classList.remove('active');
        if (dots[currentSlide]) {
            dots[currentSlide].classList.remove('active');
        }
        
        // 更新当前索引
        currentSlide = (n + slides.length) % slides.length;
        
        // 添加新活动状态
        slides[currentSlide].classList.add('active');
        if (dots[currentSlide]) {
            dots[currentSlide].classList.add('active');
        }
        
        // 更新进度条
        updateProgressBar();
    }
    
    // 更新进度条
    function updateProgressBar() {
        if (progressBar) {
            progressBar.style.transition = 'width 0.1s linear';
            progressBar.style.width = '0%';
            setTimeout(() => {
                progressBar.style.width = '100%';
            }, 10);
        }
    }
    
    // 下一张幻灯片
    function nextSlide() {
        showSlide(currentSlide + 1);
    }
    
    // 上一张幻灯片
    function prevSlide() {
        showSlide(currentSlide - 1);
    }
    
    // 开始自动轮播
    function startAutoPlay() {
        if (slideInterval) {
            clearInterval(slideInterval);
        }
        slideInterval = setInterval(nextSlide, slideDuration);
        console.log('轮播图自动播放已启动');
    }
    
    // 停止自动轮播
    function stopAutoPlay() {
        if (slideInterval) {
            clearInterval(slideInterval);
            slideInterval = null;
        }
    }
    
    // 点击指示点切换
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            console.log('点击指示点:', index);
            showSlide(index);
            stopAutoPlay();
            startAutoPlay();
        });
    });
    
    // 导航按钮事件
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            console.log('点击上一张');
            prevSlide();
            stopAutoPlay();
            startAutoPlay();
        });
        
        nextBtn.addEventListener('click', () => {
            console.log('点击下一张');
            nextSlide();
            stopAutoPlay();
            startAutoPlay();
        });
        
        // 鼠标悬停暂停
        [prevBtn, nextBtn].forEach(element => {
            element.addEventListener('mouseenter', stopAutoPlay);
            element.addEventListener('mouseleave', startAutoPlay);
        });
        
        // 指示点悬停暂停
        dots.forEach(dot => {
            dot.addEventListener('mouseenter', stopAutoPlay);
            dot.addEventListener('mouseleave', startAutoPlay);
        });
    }
    
    // 轮播图区域悬停暂停
    const sliderContainer = document.querySelector('.banner-slider');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', stopAutoPlay);
        sliderContainer.addEventListener('mouseleave', startAutoPlay);
    }
    
    // 窗口失焦时暂停
    window.addEventListener('blur', stopAutoPlay);
    window.addEventListener('focus', startAutoPlay);
    
    // 初始化
    showSlide(0);
    startAutoPlay();
    console.log('轮播图初始化完成');
}

// 数字滚动动画
function initStatsCounter() {
    console.log('初始化数字计数器...');
    const statNumbers = document.querySelectorAll('.stat-number');
    
    if (!statNumbers.length) {
        console.log('未找到统计数字元素');
        return;
    }
    
    console.log('找到统计数字数量:', statNumbers.length);
    
    // 观察统计容器
    const statsContainer = document.querySelector('.stats-container');
    if (!statsContainer) {
        console.log('未找到统计容器，直接开始动画');
        // 直接开始动画
        statNumbers.forEach((stat, index) => {
            const target = parseInt(stat.getAttribute('data-target'));
            console.log(`统计数字 ${index}: 目标值 = ${target}`);
            
            if (!isNaN(target) && target > 0) {
                animateCounter(stat, target);
            } else {
                console.warn(`统计数字 ${index} 的 data-target 属性无效:`, stat.getAttribute('data-target'));
            }
        });
        return;
    }
    
    // 滚动到该区域时触发
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                statNumbers.forEach((stat, index) => {
                    const target = parseInt(stat.getAttribute('data-target'));
                    console.log(`统计数字 ${index}: 目标值 = ${target}`);
                    
                    if (!isNaN(target) && target > 0) {
                        animateCounter(stat, target);
                    } else {
                        console.warn(`统计数字 ${index} 的 data-target 属性无效:`, stat.getAttribute('data-target'));
                    }
                });
                observer.disconnect();
            }
        });
    }, { threshold: 0.3 });
    
    observer.observe(statsContainer);
}

// 数字动画函数
function animateCounter(element, target) {
    console.log(`开始动画: ${target}`);
    
    const duration = 2000; // 动画持续时间
    const steps = 60; // 总步数
    const increment = target / steps;
    let current = 0;
    let step = 0;
    
    const timer = setInterval(() => {
        current += increment;
        step++;
        
        if (step >= steps) {
            current = target;
            clearInterval(timer);
            element.textContent = target.toLocaleString();
            console.log(`动画完成: ${target}`);
        } else {
            // 格式化数字
            if (target >= 1000) {
                element.textContent = Math.floor(current).toLocaleString();
            } else {
                element.textContent = Math.floor(current);
            }
        }
    }, duration / steps);
}

// 卡片悬停动画增强
function enhanceCardHover() {
    const cards = document.querySelectorAll('.service-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            // 为当前卡片添加活跃状态
            this.classList.add('active');
            
            // 为其他卡片添加模糊效果
            cards.forEach(otherCard => {
                if (otherCard !== this) {
                    otherCard.style.filter = 'blur(2px) opacity(0.8)';
                    otherCard.style.transform = 'scale(0.98)';
                }
            });
        });
        
        card.addEventListener('mouseleave', function() {
            // 移除所有卡片的效果
            cards.forEach(otherCard => {
                otherCard.style.filter = '';
                otherCard.style.transform = '';
                otherCard.classList.remove('active');
            });
        });
    });
}

// 案例轮播功能
function initCaseCarousel() {
    console.log('初始化案例轮播...');
    const caseSlides = document.querySelectorAll('.case-slide');
    const caseDots = document.querySelectorAll('.case-dot');
    const prevCaseBtn = document.querySelector('.prev-case-btn');
    const nextCaseBtn = document.querySelector('.next-case-btn');
    
    if (!caseSlides.length) {
        console.log('未找到案例轮播元素');
        return;
    }
    
    console.log('找到案例轮播数量:', caseSlides.length);
    
    let currentCase = 0;
    let caseInterval;
    const caseDuration = 6000; // 6秒切换案例
    
    // 显示指定案例
    function showCase(n) {
        // 移除当前活动状态
        caseSlides[currentCase].classList.remove('active');
        if (caseDots[currentCase]) {
            caseDots[currentCase].classList.remove('active');
        }
        
        // 更新当前索引
        currentCase = (n + caseSlides.length) % caseSlides.length;
        
        // 添加新活动状态
        caseSlides[currentCase].classList.add('active');
        if (caseDots[currentCase]) {
            caseDots[currentCase].classList.add('active');
        }
    }
    
    // 下一案例
    function nextCase() {
        showCase(currentCase + 1);
    }
    
    // 上一案例
    function prevCase() {
        showCase(currentCase - 1);
    }
    
    // 开始自动轮播
    function startCaseAutoPlay() {
        if (caseInterval) {
            clearInterval(caseInterval);
        }
        caseInterval = setInterval(nextCase, caseDuration);
    }
    
    // 停止自动轮播
    function stopCaseAutoPlay() {
        if (caseInterval) {
            clearInterval(caseInterval);
            caseInterval = null;
        }
    }
    
    // 点击指示点切换
    caseDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showCase(index);
            stopCaseAutoPlay();
            startCaseAutoPlay();
        });
    });
    
    // 导航按钮事件
    if (prevCaseBtn && nextCaseBtn) {
        prevCaseBtn.addEventListener('click', () => {
            prevCase();
            stopCaseAutoPlay();
            startCaseAutoPlay();
        });
        
        nextCaseBtn.addEventListener('click', () => {
            nextCase();
            stopCaseAutoPlay();
            startCaseAutoPlay();
        });
        
        // 鼠标悬停暂停
        [prevCaseBtn, nextCaseBtn].forEach(element => {
            element.addEventListener('mouseenter', stopCaseAutoPlay);
            element.addEventListener('mouseleave', startCaseAutoPlay);
        });
    }
    
    // 案例卡片区域悬停暂停
    const caseCarousel = document.querySelector('.case-carousel');
    if (caseCarousel) {
        caseCarousel.addEventListener('mouseenter', stopCaseAutoPlay);
        caseCarousel.addEventListener('mouseleave', startCaseAutoPlay);
    }
    
    // 初始化
    showCase(0);
    startCaseAutoPlay();
    console.log('案例轮播初始化完成');
}

// 合作伙伴Logo动画
function initPartnerLogos() {
    const partnerLogos = document.querySelectorAll('.partner-logo');
    
    partnerLogos.forEach(logo => {
        logo.addEventListener('mouseenter', function() {
            // 添加悬浮动画
            this.style.transform = 'translateY(-15px) scale(1.05)';
            
            // 随机旋转图标
            const icon = this.querySelector('i');
            if (icon) {
                icon.style.transform = 'rotate(10deg) scale(1.2)';
            }
        });
        
        logo.addEventListener('mouseleave', function() {
            // 恢复原状
            this.style.transform = '';
            
            const icon = this.querySelector('i');
            if (icon) {
                icon.style.transform = '';
            }
        });
    });
}

// 案例卡片细节展开
function initCaseDetails() {
    const caseCards = document.querySelectorAll('.case-card');
    
    caseCards.forEach(card => {
        card.addEventListener('click', function(e) {
            // 如果不是点击链接，则切换详情
            if (!e.target.closest('a')) {
                this.classList.toggle('expanded');
                
                const desc = this.querySelector('.case-desc');
                if (desc && this.classList.contains('expanded')) {
                    desc.style.maxHeight = '1000px';
                    desc.style.overflow = 'visible';
                } else if (desc) {
                    desc.style.maxHeight = '120px';
                    desc.style.overflow = 'hidden';
                }
            }
        });
    });
}

// 新闻订阅表单验证
function initNewsletterForm() {
    const newsletterForm = document.getElementById('newsletterForm');
    
    if (!newsletterForm) return;
    
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const emailInput = this.querySelector('.form-input');
        const submitBtn = this.querySelector('.form-submit');
        const originalText = submitBtn.innerHTML;
        
        // 简单的邮箱验证
        const email = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!emailRegex.test(email)) {
            showFormMessage('请输入有效的邮箱地址', 'error');
            emailInput.focus();
            return;
        }
        
        // 显示加载状态
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 订阅中...';
        submitBtn.disabled = true;
        
        // 模拟API请求
        setTimeout(() => {
            // 成功状态
            showFormMessage('订阅成功！感谢您的关注', 'success');
            
            // 重置表单
            emailInput.value = '';
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // 添加成功动画
            const formGroup = this.querySelector('.form-group');
            formGroup.style.animation = 'bounce 0.5s ease';
            
            setTimeout(() => {
                formGroup.style.animation = '';
            }, 500);
            
        }, 1500);
    });
    
    // 显示表单消息
    function showFormMessage(message, type) {
        // 移除旧的消息
        const oldMessage = document.querySelector('.form-message');
        if (oldMessage) oldMessage.remove();
        
        // 创建新消息
        const messageEl = document.createElement('div');
        messageEl.className = `form-message form-message-${type}`;
        messageEl.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            ${message}
        `;
        
        // 添加到表单后
        newsletterForm.appendChild(messageEl);
        
        // 3秒后自动移除
        setTimeout(() => {
            if (messageEl.parentNode) {
                messageEl.style.opacity = '0';
                messageEl.style.transform = 'translateY(-10px)';
                
                setTimeout(() => {
                    if (messageEl.parentNode) {
                        messageEl.remove();
                    }
                }, 300);
            }
        }, 3000);
    }
}

// 新闻卡片点击效果
function initNewsCards() {
    const newsCards = document.querySelectorAll('.news-card');
    
    newsCards.forEach(card => {
        // 添加点击波纹效果
        card.addEventListener('click', function(e) {
            // 如果不是点击链接
            if (!e.target.closest('.news-link')) {
                // 创建波纹效果
                const ripple = document.createElement('div');
                ripple.className = 'ripple-effect';
                
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.width = ripple.style.height = size + 'px';
                ripple.style.left = x + 'px';
                ripple.style.top = y + 'px';
                
                this.appendChild(ripple);
                
                // 移除波纹
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            }
        });
        
        // 图片懒加载（如果使用真实图片）
        const img = card.querySelector('img');
        if (img && img.dataset.src) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        img.src = img.dataset.src;
                        observer.unobserve(img);
                    }
                });
            });
            
            observer.observe(img);
        }
    });
}

// 时间线动画
function initTimelineAnimation() {
    const timelineItems = document.querySelectorAll('.news-item');
    
    if (!timelineItems.length) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const item = entry.target;
                
                // 添加入场动画
                item.style.animation = 'slideIn 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards';
                item.style.opacity = '0';
                
                // 设置动画延迟（交错效果）
                const index = Array.from(timelineItems).indexOf(item);
                item.style.animationDelay = `${index * 0.2}s`;
                
                observer.unobserve(item);
            }
        });
    }, { threshold: 0.2 });
    
    // 观察所有时间线项目
    timelineItems.forEach(item => {
        observer.observe(item);
    });
}

// 回到顶部功能
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    if (!backToTopBtn) return;
    
    // 显示/隐藏按钮
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 500) {
            backToTopBtn.style.opacity = '1';
            backToTopBtn.style.visibility = 'visible';
            backToTopBtn.style.transform = 'translateY(0)';
        } else {
            backToTopBtn.style.opacity = '0';
            backToTopBtn.style.visibility = 'hidden';
            backToTopBtn.style.transform = 'translateY(20px)';
        }
    });
    
    // 点击回到顶部
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
        
        // 添加点击反馈
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 200);
    });
}

// 初始化所有页脚效果
function initFooterEffects() {
    // 页脚链接动画
    const footerLinks = document.querySelectorAll('.footer-links a');
    footerLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.paddingLeft = '15px';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.paddingLeft = '0';
        });
    });
    
    // 联系信息卡片效果
    const contactItems = document.querySelectorAll('.contact-item');
    contactItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const icon = this.querySelector('i');
            if (icon) {
                icon.style.transform = 'rotate(15deg) scale(1.2)';
                icon.style.color = '#ff6b6b';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            const icon = this.querySelector('i');
            if (icon) {
                icon.style.transform = '';
                icon.style.color = '#2196f3';
            }
        });
    });
    
    // 社交媒体图标动画
    const socialIcons = document.querySelectorAll('.social-icon');
    socialIcons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            const platform = this.querySelector('i').className;
            let color = '#2196f3';
            
            if (platform.includes('fa-weibo')) color = '#e6162d';
            else if (platform.includes('fa-weixin')) color = '#07c160';
            else if (platform.includes('fa-linkedin')) color = '#0077b5';
            else if (platform.includes('fa-github')) color = '#333';
            else if (platform.includes('fa-twitter')) color = '#1da1f2';
            
            this.style.backgroundColor = color;
            
            const iconEl = this.querySelector('i');
            iconEl.style.transform = 'translateY(-3px)';
        });
        
        icon.addEventListener('mouseleave', function() {
            this.style.backgroundColor = '';
            const iconEl = this.querySelector('i');
            iconEl.style.transform = '';
        });
    });
    
    // 安全标识提示
    const securityBadges = document.querySelectorAll('.security-badge');
    securityBadges.forEach(badge => {
        const title = badge.getAttribute('title');
        
        badge.addEventListener('click', function() {
            // 创建提示框
            const tooltip = document.createElement('div');
            tooltip.className = 'security-tooltip';
            tooltip.textContent = title;
            
            // 设置位置
            const rect = this.getBoundingClientRect();
            tooltip.style.position = 'fixed';
            tooltip.style.left = rect.left + 'px';
            tooltip.style.top = (rect.top - 40) + 'px';
            tooltip.style.zIndex = '10000';
            
            document.body.appendChild(tooltip);
            
            // 2秒后移除
            setTimeout(() => {
                if (tooltip.parentNode) {
                    tooltip.remove();
                }
            }, 2000);
        });
    });
    
    // 页脚滚动视差效果
    const footer = document.querySelector('.site-footer');
    if (footer) {
        window.addEventListener('scroll', function() {
            const scrollPosition = window.pageYOffset;
            const footerOffset = footer.offsetTop;
            const windowHeight = window.innerHeight;
            
            if (scrollPosition + windowHeight > footerOffset) {
                const scrolled = scrollPosition + windowHeight - footerOffset;
                const parallaxValue = scrolled * 0.1;
                
                footer.style.setProperty('--parallax-offset', `${parallaxValue}px`);
            }
        });
    }
}

// 添加CSS动画（通过JS注入）
(function addGlobalStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
        }
        
        .ripple-effect {
            position: absolute;
            border-radius: 50%;
            background: rgba(26, 35, 126, 0.1);
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        }
        
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .form-message {
            margin-top: 20px;
            padding: 15px 20px;
            border-radius: 10px;
            font-weight: 500;
            display: flex;
            align-items: center;
            gap: 10px;
            animation: slideDown 0.3s ease;
        }
        
        @keyframes slideDown {
            from {
                opacity: 0;
                transform: translateY(-10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .form-message-success {
            background: rgba(0, 184, 148, 0.1);
            color: #00b894;
            border: 1px solid rgba(0, 184, 148, 0.2);
        }
        
        .form-message-error {
            background: rgba(255, 107, 107, 0.1);
            color: #ff6b6b;
            border: 1px solid rgba(255, 107, 107, 0.2);
        }
        
        .security-tooltip {
            background: rgba(0, 0, 0, 0.8);
            color: white;
            padding: 10px 15px;
            border-radius: 8px;
            font-size: 0.9rem;
            animation: fadeInUp 0.3s ease;
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
})();

// 添加CSS变量
document.documentElement.style.setProperty('--parallax-offset', '0px');