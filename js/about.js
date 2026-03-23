// about.js - 关于我们页面交互脚本
// 版本: 1.0.0
// 作者: 智云科技前端团队
// 功能: 页面动画、交互效果、数据统计

(function() {
    'use strict';
    
    // ===================== 全局配置 =====================
    const CONFIG = {
        counterSpeed: 100,       // 数字滚动速度（值越小越快）
        animationDelay: 300,     // 动画延迟（毫秒）
        autoSlideInterval: 5000, // 自动轮播间隔
        observerThreshold: 0.3,  // Intersection Observer阈值
        resizeDebounce: 250      // 窗口resize防抖延迟
    };
    
    // ===================== 状态管理 =====================
    const State = {
        isInitialized: false,
        currentTeamFilter: 'all',
        currentGalleryIndex: 0,
        galleryAutoSlide: null,
        observers: [],
        resizeTimer: null
    };
    
    // ===================== DOM 元素缓存 =====================
    const DOM = {};
    
    // ===================== 工具函数 =====================
    const Utils = {
        /**
         * 防抖函数
         * @param {Function} func - 要执行的函数
         * @param {number} wait - 等待时间
         * @returns {Function} 防抖后的函数
         */
        debounce(func, wait) {
            return function executedFunction(...args) {
                const later = () => {
                    clearTimeout(State.resizeTimer);
                    func(...args);
                };
                clearTimeout(State.resizeTimer);
                State.resizeTimer = setTimeout(later, wait);
            };
        },
        
        /**
         * 生成随机验证码
         * @returns {string} 4位随机验证码
         */
        generateCaptcha() {
            const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
            let captcha = '';
            for (let i = 0; i < 4; i++) {
                captcha += chars.charAt(Math.floor(Math.random() * chars.length));
            }
            return captcha;
        },
        
        /**
         * 格式化数字，添加千分位
         * @param {number} num - 要格式化的数字
         * @returns {string} 格式化后的字符串
         */
        formatNumber(num) {
            return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        },
        
        /**
         * 检测元素是否在视口中
         * @param {HTMLElement} el - 要检测的元素
         * @returns {boolean} 是否在视口中
         */
        isInViewport(el) {
            const rect = el.getBoundingClientRect();
            return (
                rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.8 &&
                rect.bottom >= 0
            );
        },
        
        /**
         * 平滑滚动到指定位置
         * @param {number} to - 目标位置
         * @param {number} duration - 持续时间
         */
        smoothScrollTo(to, duration = 500) {
            const start = window.pageYOffset;
            const change = to - start;
            const startTime = performance.now();
            
            function animateScroll(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const easeInOutCubic = progress < 0.5 
                    ? 4 * progress * progress * progress 
                    : 1 - Math.pow(-2 * progress + 2, 3) / 2;
                
                window.scrollTo(0, start + change * easeInOutCubic);
                
                if (progress < 1) {
                    requestAnimationFrame(animateScroll);
                }
            }
            
            requestAnimationFrame(animateScroll);
        },
        
        /**
         * 创建Canvas验证码
         * @param {string} text - 验证码文本
         * @param {HTMLElement} container - 容器元素
         */
        createCaptchaCanvas(text, container) {
            const canvas = document.createElement('canvas');
            canvas.width = 120;
            canvas.height = 40;
            canvas.style.cursor = 'pointer';
            canvas.title = '点击刷新验证码';
            
            const ctx = canvas.getContext('2d');
            
            // 清空画布
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // 随机背景色
            ctx.fillStyle = this.getRandomLightColor();
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            // 添加干扰线
            for (let i = 0; i < 5; i++) {
                ctx.strokeStyle = this.getRandomDarkColor();
                ctx.beginPath();
                ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
                ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
                ctx.stroke();
            }
            
            // 添加干扰点
            for (let i = 0; i < 50; i++) {
                ctx.fillStyle = this.getRandomDarkColor();
                ctx.beginPath();
                ctx.arc(
                    Math.random() * canvas.width,
                    Math.random() * canvas.height,
                    Math.random() * 2,
                    0,
                    2 * Math.PI
                );
                ctx.fill();
            }
            
            // 绘制验证码文字
            const chars = text.split('');
            const charWidth = canvas.width / (chars.length + 1);
            
            chars.forEach((char, index) => {
                ctx.save();
                
                // 随机颜色
                ctx.fillStyle = this.getRandomDarkColor();
                
                // 随机旋转
                const rotation = (Math.random() - 0.5) * 0.5;
                ctx.translate(charWidth * (index + 1), canvas.height / 2);
                ctx.rotate(rotation);
                
                // 随机字体大小
                const fontSize = 20 + Math.random() * 10;
                ctx.font = `bold ${fontSize}px Arial`;
                
                // 绘制文字
                ctx.fillText(char, -ctx.measureText(char).width / 2, 5);
                
                ctx.restore();
            });
            
            // 清空容器并添加canvas
            container.innerHTML = '';
            container.appendChild(canvas);
            
            // 点击刷新功能
            canvas.addEventListener('click', () => {
                const newCaptcha = this.generateCaptcha();
                this.createCaptchaCanvas(newCaptcha, container);
                // 更新表单中的验证码值
                const captchaInput = document.getElementById('captcha');
                if (captchaInput) {
                    captchaInput.dataset.expected = newCaptcha;
                }
            });
            
            return canvas;
        },
        
        /**
         * 获取随机浅色
         * @returns {string} RGB颜色值
         */
        getRandomLightColor() {
            const r = 200 + Math.floor(Math.random() * 55);
            const g = 200 + Math.floor(Math.random() * 55);
            const b = 200 + Math.floor(Math.random() * 55);
            return `rgb(${r}, ${g}, ${b})`;
        },
        
        /**
         * 获取随机深色
         * @returns {string} RGB颜色值
         */
        getRandomDarkColor() {
            const r = Math.floor(Math.random() * 128);
            const g = Math.floor(Math.random() * 128);
            const b = Math.floor(Math.random() * 128);
            return `rgb(${r}, ${g}, ${b})`;
        }
    };
    
    // ===================== 核心功能模块 =====================
    const Modules = {
        /**
         * 数字滚动动画模块
         */
        CounterAnimation: {
            init() {
                const counters = document.querySelectorAll('.stat-number[data-target]');
                if (!counters.length) return;
                
                counters.forEach(counter => {
                    const observer = new IntersectionObserver((entries) => {
                        entries.forEach(entry => {
                            if (entry.isIntersecting) {
                                this.animateCounter(counter);
                                observer.unobserve(entry.target);
                            }
                        });
                    }, { threshold: CONFIG.observerThreshold });
                    
                    observer.observe(counter);
                });
            },
            
            animateCounter(counter) {
                const target = parseInt(counter.getAttribute('data-target'));
                const suffix = counter.textContent.includes('%') ? '%' : '';
                const duration = CONFIG.counterSpeed;
                const frameDuration = 1000 / 60; // 60fps
                const totalFrames = Math.round(duration / frameDuration);
                let frame = 0;
                
                const easeOutQuart = t => 1 - Math.pow(1 - t, 4);
                
                const updateCounter = () => {
                    frame++;
                    const progress = frame / totalFrames;
                    const currentValue = Math.round(easeOutQuart(progress) * target);
                    
                    counter.textContent = Utils.formatNumber(currentValue) + suffix;
                    
                    if (frame < totalFrames) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = Utils.formatNumber(target) + suffix;
                    }
                };
                
                requestAnimationFrame(updateCounter);
            }
        },
        
        /**
         * 时间线动画模块
         */
        TimelineAnimation: {
            init() {
                const timelineItems = document.querySelectorAll('.timeline-item');
                if (!timelineItems.length) return;
                
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach((entry, index) => {
                        if (entry.isIntersecting) {
                            this.animateItem(entry.target, index);
                            observer.unobserve(entry.target);
                        }
                    });
                }, {
                    threshold: CONFIG.observerThreshold,
                    rootMargin: '-50px 0px'
                });
                
                timelineItems.forEach((item, index) => {
                    item.style.opacity = '0';
                    item.style.transform = this.getInitialTransform(item);
                    item.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ' + (index * 0.15) + 's';
                    observer.observe(item);
                    
                    State.observers.push(observer);
                });
            },
            
            getInitialTransform(item) {
                const isLeft = item.classList.contains('left');
                return isLeft 
                    ? 'translateX(-30px) translateY(20px)' 
                    : 'translateX(30px) translateY(20px)';
            },
            
            animateItem(item, index) {
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateX(0) translateY(0)';
                    
                    // 添加微妙的震动效果
                    setTimeout(() => {
                        item.style.transform = 'translateX(0) translateY(-5px)';
                        setTimeout(() => {
                            item.style.transform = 'translateX(0) translateY(0)';
                        }, 100);
                    }, 600);
                }, index * 100);
            }
        },
        
        /**
         * 团队筛选模块
         */
        TeamFilter: {
            init() {
                const filterButtons = document.querySelectorAll('.filter-btn');
                const teamCards = document.querySelectorAll('.team-card');
                
                if (!filterButtons.length || !teamCards.length) return;
                
                // 保存初始团队卡片状态
                teamCards.forEach(card => {
                    card.dataset.originalDisplay = 'block';
                });
                
                // 绑定筛选按钮事件
                filterButtons.forEach(button => {
                    button.addEventListener('click', (e) => {
                        this.handleFilterClick(e.target, filterButtons, teamCards);
                    });
                    
                    // 添加键盘支持
                    button.addEventListener('keydown', (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            this.handleFilterClick(e.target, filterButtons, teamCards);
                        }
                    });
                });
            },
            
            handleFilterClick(button, allButtons, allCards) {
                // 更新按钮状态
                allButtons.forEach(btn => {
                    btn.classList.remove('active');
                    btn.setAttribute('aria-pressed', 'false');
                });
                
                button.classList.add('active');
                button.setAttribute('aria-pressed', 'true');
                State.currentTeamFilter = button.getAttribute('data-team');
                
                // 筛选卡片
                this.filterCards(allCards, State.currentTeamFilter);
            },
            
            filterCards(cards, filter) {
                cards.forEach(card => {
                    const cardType = card.getAttribute('data-team');
                    const shouldShow = filter === 'all' || cardType === filter;
                    
                    if (shouldShow) {
                        this.showCard(card);
                    } else {
                        this.hideCard(card);
                    }
                });
            },
            
            showCard(card) {
                card.style.display = 'block';
                
                // 强制重排以触发动画
                card.offsetHeight;
                
                card.style.opacity = '1';
                card.style.transform = 'scale(1) translateY(0)';
                card.style.transition = 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
                
                // 添加悬停效果监听
                this.addCardHoverEffect(card);
            },
            
            hideCard(card) {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8) translateY(20px)';
                card.style.transition = 'all 0.3s ease';
                
                setTimeout(() => {
                    if (card.style.opacity === '0') {
                        card.style.display = 'none';
                    }
                }, 300);
            },
            
            addCardHoverEffect(card) {
                const image = card.querySelector('.team-image img');
                const social = card.querySelector('.team-social');
                
                if (image && social) {
                    card.addEventListener('mouseenter', () => {
                        image.style.transform = 'scale(1.05)';
                        social.style.bottom = '0';
                    });
                    
                    card.addEventListener('mouseleave', () => {
                        image.style.transform = 'scale(1)';
                        social.style.bottom = '-50px';
                    });
                }
            }
        },
        
        /**
         * 办公环境画廊模块
         */
        OfficeGallery: {
            init() {
                this.cacheElements();
                if (!this.isValid()) return;
                
                this.bindEvents();
                this.startAutoSlide();
                this.updateGalleryInfo();
            },
            
            cacheElements() {
                DOM.gallery = {
                    thumbnails: document.querySelectorAll('.thumbnail'),
                    mainImage: document.getElementById('mainOfficeImage'),
                    imageCaption: document.getElementById('imageCaption'),
                    prevBtn: document.querySelector('.gallery-btn.prev-btn'),
                    nextBtn: document.querySelector('.gallery-btn.next-btn'),
                    galleryContainer: document.querySelector('.office-gallery')
                };
            },
            
            isValid() {
                return DOM.gallery.thumbnails && 
                       DOM.gallery.thumbnails.length > 0 &&
                       DOM.gallery.mainImage &&
                       DOM.gallery.imageCaption;
            },
            
            bindEvents() {
                // 缩略图点击事件
                DOM.gallery.thumbnails.forEach((thumbnail, index) => {
                    thumbnail.addEventListener('click', () => {
                        this.showImage(index);
                    });
                    
                    thumbnail.addEventListener('keydown', (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            this.showImage(index);
                        }
                    });
                });
                
                // 导航按钮事件
                DOM.gallery.prevBtn?.addEventListener('click', () => {
                    this.showPrevImage();
                });
                
                DOM.gallery.nextBtn?.addEventListener('click', () => {
                    this.showNextImage();
                });
                
                // 键盘导航
                document.addEventListener('keydown', (e) => {
                    if (!DOM.gallery.galleryContainer) return;
                    
                    const galleryRect = DOM.gallery.galleryContainer.getBoundingClientRect();
                    const isGalleryInView = galleryRect.top < window.innerHeight && 
                                          galleryRect.bottom > 0;
                    
                    if (isGalleryInView) {
                        if (e.key === 'ArrowLeft') {
                            e.preventDefault();
                            this.showPrevImage();
                        } else if (e.key === 'ArrowRight') {
                            e.preventDefault();
                            this.showNextImage();
                        }
                    }
                });
                
                // 鼠标悬停暂停自动轮播
                DOM.gallery.galleryContainer?.addEventListener('mouseenter', () => {
                    this.pauseAutoSlide();
                });
                
                DOM.gallery.galleryContainer?.addEventListener('mouseleave', () => {
                    this.resumeAutoSlide();
                });
                
                // 触摸滑动支持
                let touchStartX = 0;
                let touchEndX = 0;
                
                DOM.gallery.galleryContainer?.addEventListener('touchstart', (e) => {
                    touchStartX = e.changedTouches[0].screenX;
                });
                
                DOM.gallery.galleryContainer?.addEventListener('touchend', (e) => {
                    touchEndX = e.changedTouches[0].screenX;
                    this.handleSwipe(touchStartX, touchEndX);
                });
            },
            
            showImage(index) {
                const thumbnail = DOM.gallery.thumbnails[index];
                if (!thumbnail) return;
                
                // 更新活动状态
                DOM.gallery.thumbnails.forEach(thumb => {
                    thumb.classList.remove('active');
                    thumb.setAttribute('aria-selected', 'false');
                });
                
                thumbnail.classList.add('active');
                thumbnail.setAttribute('aria-selected', 'true');
                
                // 获取图片信息
                const imageSrc = thumbnail.getAttribute('data-image');
                const caption = thumbnail.getAttribute('data-caption');
                const altText = thumbnail.querySelector('img')?.alt || caption;
                
                // 淡出当前图片
                DOM.gallery.mainImage.style.opacity = '0';
                
                setTimeout(() => {
                    // 更新图片
                    DOM.gallery.mainImage.src = `images/${imageSrc}`;
                    DOM.gallery.mainImage.alt = altText;
                    
                    // 更新标题
                    DOM.gallery.imageCaption.textContent = caption;
                    
                    // 淡入新图片
                    DOM.gallery.mainImage.style.opacity = '1';
                    
                    // 更新当前索引
                    State.currentGalleryIndex = index;
                    
                    // 更新画廊信息（供屏幕阅读器使用）
                    this.updateGalleryInfo();
                }, 200);
            },
            
            showPrevImage() {
                const newIndex = (State.currentGalleryIndex - 1 + DOM.gallery.thumbnails.length) % 
                                DOM.gallery.thumbnails.length;
                this.showImage(newIndex);
            },
            
            showNextImage() {
                const newIndex = (State.currentGalleryIndex + 1) % DOM.gallery.thumbnails.length;
                this.showImage(newIndex);
            },
            
            startAutoSlide() {
                this.pauseAutoSlide(); // 先清除之前的定时器
                
                State.galleryAutoSlide = setInterval(() => {
                    this.showNextImage();
                }, CONFIG.autoSlideInterval);
            },
            
            pauseAutoSlide() {
                if (State.galleryAutoSlide) {
                    clearInterval(State.galleryAutoSlide);
                    State.galleryAutoSlide = null;
                }
            },
            
            resumeAutoSlide() {
                if (!State.galleryAutoSlide) {
                    this.startAutoSlide();
                }
            },
            
            handleSwipe(startX, endX) {
                const swipeThreshold = 50;
                const diff = startX - endX;
                
                if (Math.abs(diff) > swipeThreshold) {
                    if (diff > 0) {
                        this.showNextImage(); // 向左滑动
                    } else {
                        this.showPrevImage(); // 向右滑动
                    }
                }
            },
            
            updateGalleryInfo() {
                const total = DOM.gallery.thumbnails.length;
                const current = State.currentGalleryIndex + 1;
                
                // 为屏幕阅读器更新状态
                DOM.gallery.galleryContainer?.setAttribute(
                    'aria-label', 
                    `办公环境画廊，第${current}张，共${total}张`
                );
            }
        },
        
        /**
         * 卡片悬停效果增强模块
         */
        CardHoverEffects: {
            init() {
                this.enhanceCultureCards();
                this.enhanceHonorCards();
                this.enhanceFeatureCards();
            },
            
            enhanceCultureCards() {
                const cards = document.querySelectorAll('.culture-card, .honor-card, .team-card');
                
                cards.forEach((card, index) => {
                    // 设置z-index层级
                    card.style.zIndex = '1';
                    
                    // 添加鼠标悬停效果
                    card.addEventListener('mouseenter', () => {
                        this.activateCard(card, index);
                    });
                    
                    card.addEventListener('mouseleave', () => {
                        this.deactivateCard(card);
                    });
                    
                    // 添加焦点效果（无障碍支持）
                    card.addEventListener('focusin', () => {
                        this.activateCard(card, index);
                    });
                    
                    card.addEventListener('focusout', () => {
                        this.deactivateCard(card);
                    });
                    
                    // 添加触摸设备支持
                    card.addEventListener('touchstart', () => {
                        this.toggleCardTouch(card, index);
                    });
                });
            },
            
            enhanceHonorCards() {
                const honorCards = document.querySelectorAll('.honor-card');
                
                honorCards.forEach(card => {
                    const icon = card.querySelector('.honor-icon');
                    if (icon) {
                        card.addEventListener('mouseenter', () => {
                            icon.style.transform = 'rotate(10deg) scale(1.1)';
                            icon.style.transition = 'transform 0.3s ease';
                        });
                        
                        card.addEventListener('mouseleave', () => {
                            icon.style.transform = 'rotate(0deg) scale(1)';
                        });
                    }
                });
            },
            
            enhanceFeatureCards() {
                const featureItems = document.querySelectorAll('.feature-item, .office-features .feature-item');
                
                featureItems.forEach(item => {
                    item.addEventListener('mouseenter', () => {
                        const icon = item.querySelector('.feature-icon, .office-features .feature-icon');
                        if (icon) {
                            icon.style.transform = 'translateY(-5px)';
                            icon.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
                        }
                    });
                    
                    item.addEventListener('mouseleave', () => {
                        const icon = item.querySelector('.feature-icon, .office-features .feature-icon');
                        if (icon) {
                            icon.style.transform = 'translateY(0)';
                            icon.style.boxShadow = 'none';
                        }
                    });
                });
            },
            
            activateCard(card, index) {
                // 提升当前卡片层级
                card.style.zIndex = '10';
                
                // 添加浮动效果
                card.style.transform = 'translateY(-10px)';
                card.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
                
                // 如果有阴影，增强阴影
                const currentBoxShadow = window.getComputedStyle(card).boxShadow;
                if (currentBoxShadow !== 'none') {
                    card.style.boxShadow = currentBoxShadow + ', 0 20px 40px rgba(0,0,0,0.1)';
                }
            },
            
            deactivateCard(card) {
                // 恢复层级
                card.style.zIndex = '1';
                
                // 移除浮动效果
                card.style.transform = 'translateY(0)';
                card.style.boxShadow = '';
            },
            
            toggleCardTouch(card, index) {
                const isActive = card.style.zIndex === '10';
                
                if (isActive) {
                    this.deactivateCard(card);
                } else {
                    this.activateCard(card, index);
                    
                    // 3秒后自动取消激活
                    setTimeout(() => {
                        if (card.style.zIndex === '10') {
                            this.deactivateCard(card);
                        }
                    }, 3000);
                }
            }
        },
        
        /**
         * 页面初始化模块
         */
        PageInitializer: {
            init() {
                if (State.isInitialized) return;
                
                // 设置页面加载样式
                this.setLoadingStyles();
                
                // 等待DOM完全加载
                if (document.readyState === 'loading') {
                    document.addEventListener('DOMContentLoaded', () => {
                        this.initializeAfterDOM();
                    });
                } else {
                    this.initializeAfterDOM();
                }
            },
            
            setLoadingStyles() {
                // 设置初始透明度
                document.body.style.opacity = '0';
                document.body.style.transition = 'opacity 0.5s ease';
                
                // 页面加载完成后显示
                window.addEventListener('load', () => {
                    setTimeout(() => {
                        document.body.style.opacity = '1';
                        this.removeLoadingStyles();
                    }, 100);
                });
            },
            
            removeLoadingStyles() {
                document.body.style.opacity = '';
                document.body.style.transition = '';
            },
            
            initializeAfterDOM() {
                try {
                    // 初始化所有模块
                    Modules.CounterAnimation.init();
                    Modules.TimelineAnimation.init();
                    Modules.TeamFilter.init();
                    Modules.OfficeGallery.init();
                    Modules.CardHoverEffects.init();
                    
                    // 初始化辅助功能
                    this.initAccessibility();
                    this.initSmoothScroll();
                    this.initImageLoading();
                    this.initErrorHandling();
                    
                    // 标记为已初始化
                    State.isInitialized = true;
                    
                    // 触发自定义事件
                    this.dispatchInitializedEvent();
                    
                } catch (error) {
                    console.error('页面初始化失败:', error);
                    this.handleInitializationError(error);
                }
            },
            
            initAccessibility() {
                // 为交互元素添加适当的ARIA属性
                this.addAriaAttributes();
                
                // 设置键盘导航焦点样式
                this.setupFocusStyles();
                
                // 添加跳过导航链接
                this.addSkipNavigationLink();
            },
            
            addAriaAttributes() {
                // 团队筛选按钮
                document.querySelectorAll('.filter-btn').forEach((btn, index) => {
                    const isActive = btn.classList.contains('active');
                    btn.setAttribute('aria-pressed', isActive);
                    btn.setAttribute('role', 'button');
                    btn.setAttribute('tabindex', '0');
                    
                    if (index === 0) {
                        btn.setAttribute('aria-label', '筛选团队：全部');
                    }
                });
                
                // 画廊缩略图
                document.querySelectorAll('.thumbnail').forEach((thumb, index) => {
                    const isActive = thumb.classList.contains('active');
                    thumb.setAttribute('aria-selected', isActive);
                    thumb.setAttribute('role', 'tab');
                    thumb.setAttribute('tabindex', isActive ? '0' : '-1');
                    thumb.setAttribute('aria-label', `查看图片 ${index + 1}`);
                });
                
                // 画廊导航按钮
                const prevBtn = document.querySelector('.gallery-btn.prev-btn');
                const nextBtn = document.querySelector('.gallery-btn.next-btn');
                
                if (prevBtn) {
                    prevBtn.setAttribute('aria-label', '上一张图片');
                    prevBtn.setAttribute('tabindex', '0');
                }
                
                if (nextBtn) {
                    nextBtn.setAttribute('aria-label', '下一张图片');
                    nextBtn.setAttribute('tabindex', '0');
                }
            },
            
            setupFocusStyles() {
                // 为所有可聚焦元素添加焦点样式
                const style = document.createElement('style');
                style.textContent = `
                    *:focus {
                        outline: 2px solid var(--primary-color);
                        outline-offset: 2px;
                    }
                    
                    *:focus:not(:focus-visible) {
                        outline: none;
                    }
                    
                    *:focus-visible {
                        outline: 2px solid var(--primary-color);
                        outline-offset: 2px;
                    }
                `;
                document.head.appendChild(style);
            },
            
            addSkipNavigationLink() {
                const skipLink = document.createElement('a');
                skipLink.href = '#main-content';
                skipLink.className = 'skip-to-main';
                skipLink.textContent = '跳转到主要内容';
                skipLink.style.cssText = `
                    position: absolute;
                    top: -40px;
                    left: 0;
                    background: var(--primary-color);
                    color: white;
                    padding: 8px;
                    z-index: 10000;
                    text-decoration: none;
                `;
                
                skipLink.addEventListener('focus', function() {
                    this.style.top = '0';
                });
                
                skipLink.addEventListener('blur', function() {
                    this.style.top = '-40px';
                });
                
                const mainContent = document.querySelector('main');
                if (mainContent) {
                    mainContent.id = 'main-content';
                    document.body.insertBefore(skipLink, document.body.firstChild);
                }
            },
            
            initSmoothScroll() {
                // 内部锚点链接平滑滚动
                document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(anchor => {
                    anchor.addEventListener('click', function(e) {
                        const href = this.getAttribute('href');
                        if (href === '#') return;
                        
                        const targetElement = document.querySelector(href);
                        if (targetElement) {
                            e.preventDefault();
                            
                            // 计算偏移量（考虑固定头部）
                            const headerHeight = document.querySelector('.site-header')?.offsetHeight || 80;
                            const targetPosition = targetElement.offsetTop - headerHeight;
                            
                            Utils.smoothScrollTo(targetPosition, 600);
                            
                            // 更新URL（不刷新页面）
                            history.pushState(null, null, href);
                        }
                    });
                });
            },
            
            initImageLoading() {
                // 图片懒加载
                if ('IntersectionObserver' in window) {
                    const imageObserver = new IntersectionObserver((entries) => {
                        entries.forEach(entry => {
                            if (entry.isIntersecting) {
                                const img = entry.target;
                                
                                // 处理data-src
                                if (img.dataset.src) {
                                    img.src = img.dataset.src;
                                    img.removeAttribute('data-src');
                                }
                                
                                // 处理data-srcset
                                if (img.dataset.srcset) {
                                    img.srcset = img.dataset.srcset;
                                    img.removeAttribute('data-srcset');
                                }
                                
                                // 添加加载完成类
                                img.addEventListener('load', () => {
                                    img.classList.add('loaded');
                                });
                                
                                imageObserver.unobserve(img);
                            }
                        });
                    }, { rootMargin: '50px 0px' });
                    
                    // 观察所有需要懒加载的图片
                    document.querySelectorAll('img[data-src], img[data-srcset]').forEach(img => {
                        imageObserver.observe(img);
                    });
                    
                    State.observers.push(imageObserver);
                }
            },
            
            initErrorHandling() {
                // 全局错误处理
                window.addEventListener('error', (event) => {
                    console.error('JavaScript错误:', event.error);
                    // 这里可以添加错误上报逻辑
                });
                
                // 图片加载失败处理
                document.addEventListener('error', (event) => {
                    if (event.target.tagName === 'IMG') {
                        const img = event.target;
                        img.alt = img.alt || '图片加载失败';
                        img.classList.add('image-error');
                        
                        // 可以设置一个占位图片
                        // img.src = 'images/placeholder.jpg';
                    }
                }, true);
            },
            
            handleInitializationError(error) {
                // 显示用户友好的错误信息
                const errorDiv = document.createElement('div');
                errorDiv.className = 'page-error';
                errorDiv.style.cssText = `
                    background: #fee;
                    border: 2px solid #f99;
                    border-radius: 8px;
                    padding: 20px;
                    margin: 20px;
                    color: #900;
                    text-align: center;
                `;
                errorDiv.innerHTML = `
                    <h3>页面加载遇到问题</h3>
                    <p>部分功能可能无法正常使用，请刷新页面重试。</p>
                    <button onclick="location.reload()" style="
                        background: var(--primary-color);
                        color: white;
                        border: none;
                        padding: 10px 20px;
                        border-radius: 4px;
                        cursor: pointer;
                        margin-top: 10px;
                    ">刷新页面</button>
                `;
                
                const main = document.querySelector('main');
                if (main) {
                    main.insertBefore(errorDiv, main.firstChild);
                }
            },
            
            dispatchInitializedEvent() {
                // 派发自定义事件，供其他脚本监听
                const event = new CustomEvent('page:initialized', {
                    detail: {
                        timestamp: Date.now(),
                        page: 'about',
                        modules: Object.keys(Modules)
                    }
                });
                document.dispatchEvent(event);
            }
        },
        
        /**
         * 响应式处理模块
         */
        ResponsiveHandler: {
            init() {
                this.handleResize();
                this.setupResizeListener();
                this.checkInitialViewport();
            },
            
            handleResize() {
                // 根据窗口大小调整布局
                const width = window.innerWidth;
                
                // 在移动设备上调整时间线布局
                if (width < 768) {
                    this.adjustTimelineForMobile();
                } else {
                    this.resetTimelineLayout();
                }
                
                // 调整团队网格布局
                this.adjustTeamGrid();
                
                // 调整画廊布局
                this.adjustGalleryLayout();
            },
            
            adjustTimelineForMobile() {
                const timelineItems = document.querySelectorAll('.timeline-item');
                timelineItems.forEach(item => {
                    // 在移动端添加特定的类或样式
                    item.classList.add('mobile-view');
                });
            },
            
            resetTimelineLayout() {
                const timelineItems = document.querySelectorAll('.timeline-item');
                timelineItems.forEach(item => {
                    item.classList.remove('mobile-view');
                });
            },
            
            adjustTeamGrid() {
                const teamGrid = document.querySelector('.team-grid');
                if (!teamGrid) return;
                
                const width = window.innerWidth;
                let columns;
                
                if (width < 576) {
                    columns = 1;
                } else if (width < 992) {
                    columns = 2;
                } else {
                    columns = 4;
                }
                
                teamGrid.style.gridTemplateColumns = `repeat(${columns}, 1fr)`;
            },
            
            adjustGalleryLayout() {
                const thumbnails = document.querySelectorAll('.thumbnail');
                if (!thumbnails.length) return;
                
                const width = window.innerWidth;
                let columns;
                
                if (width < 576) {
                    columns = 2;
                } else if (width < 768) {
                    columns = 3;
                } else {
                    columns = 4;
                }
                
                const container = thumbnails[0].parentNode;
                if (container) {
                    container.style.gridTemplateColumns = `repeat(${columns}, 1fr)`;
                }
            },
            
            setupResizeListener() {
                const debouncedResize = Utils.debounce(() => {
                    this.handleResize();
                }, CONFIG.resizeDebounce);
                
                window.addEventListener('resize', debouncedResize);
                
                // 保存引用以便清理
                State.resizeHandler = debouncedResize;
            },
            
            checkInitialViewport() {
                // 初始加载时立即检查一次
                this.handleResize();
            }
        }
    };
    
    // ===================== 公共API（如果需要） =====================
    window.AboutPage = {
        /**
         * 手动初始化页面
         * @public
         */
        initialize() {
            Modules.PageInitializer.init();
        },
        
        /**
         * 重新启动画廊自动轮播
         * @public
         */
        restartGalleryAutoSlide() {
            if (Modules.OfficeGallery.resumeAutoSlide) {
                Modules.OfficeGallery.resumeAutoSlide();
            }
        },
        
        /**
         * 暂停画廊自动轮播
         * @public
         */
        pauseGalleryAutoSlide() {
            if (Modules.OfficeGallery.pauseAutoSlide) {
                Modules.OfficeGallery.pauseAutoSlide();
            }
        },
        
        /**
         * 显示指定索引的图片
         * @param {number} index - 图片索引
         * @public
         */
        showGalleryImage(index) {
            if (Modules.OfficeGallery.showImage) {
                Modules.OfficeGallery.showImage(index);
            }
        },
        
        /**
         * 筛选团队
         * @param {string} filter - 筛选条件
         * @public
         */
        filterTeam(filter) {
            State.currentTeamFilter = filter;
            
            // 更新按钮状态
            document.querySelectorAll('.filter-btn').forEach(btn => {
                const matches = btn.getAttribute('data-team') === filter;
                btn.classList.toggle('active', matches);
                btn.setAttribute('aria-pressed', matches);
            });
            
            // 筛选卡片
            const teamCards = document.querySelectorAll('.team-card');
            if (Modules.TeamFilter.filterCards) {
                Modules.TeamFilter.filterCards(teamCards, filter);
            }
        },
        
        /**
         * 手动触发数字滚动动画
         * @public
         */
        triggerCounterAnimation() {
            Modules.CounterAnimation.init();
        },
        
        /**
         * 获取当前状态
         * @returns {Object} 当前页面状态
         * @public
         */
        getState() {
            return {
                ...State,
                windowSize: {
                    width: window.innerWidth,
                    height: window.innerHeight
                }
            };
        },
        
        /**
         * 清理资源
         * @public
         */
        destroy() {
            // 清除定时器
            if (State.galleryAutoSlide) {
                clearInterval(State.galleryAutoSlide);
            }
            
            if (State.resizeTimer) {
                clearTimeout(State.resizeTimer);
            }
            
            // 断开所有观察器
            State.observers.forEach(observer => {
                observer.disconnect();
            });
            
            // 移除事件监听器
            if (State.resizeHandler) {
                window.removeEventListener('resize', State.resizeHandler);
            }
            
            // 重置状态
            State.isInitialized = false;
            State.observers = [];
            
            console.log('About page resources cleaned up');
        }
    };
    
    // ===================== 初始化执行 =====================
    // 自动初始化
    Modules.PageInitializer.init();
    
    // 响应式处理
    Modules.ResponsiveHandler.init();
    
    // ===================== 错误边界 =====================
    window.addEventListener('unhandledrejection', function(event) {
        console.error('未处理的Promise拒绝:', event.reason);
        event.preventDefault();
    });
    
})();