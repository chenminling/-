// gallery.js - 办公环境画廊专用脚本
document.addEventListener('DOMContentLoaded', function() {
    console.log('画廊脚本加载');
    initOfficeGallery();
});

function initOfficeGallery() {
    // 获取DOM元素
    const gallery = document.getElementById('officeGallery');
    const mainImage = document.getElementById('mainOfficeImage');
    const imageCaption = document.getElementById('imageCaption');
    const prevBtn = document.getElementById('prevGalleryBtn');
    const nextBtn = document.getElementById('nextGalleryBtn');
    const thumbnails = document.querySelectorAll('.thumbnail');
    
    console.log('找到元素:', {
        gallery: !!gallery,
        mainImage: !!mainImage,
        imageCaption: !!imageCaption,
        prevBtn: !!prevBtn,
        nextBtn: !!nextBtn,
        thumbnails: thumbnails.length
    });
    
    if (!mainImage || !thumbnails.length) {
        console.error('缺少必要元素');
        return;
    }
    
    let currentIndex = 0;
    let autoSlideTimer = null;
    
    // 显示图片函数
    function showImage(index) {
        console.log('显示图片索引:', index);
        
        if (index < 0 || index >= thumbnails.length) {
            console.error('无效的索引:', index);
            return;
        }
        
        const thumbnail = thumbnails[index];
        const imageSrc = thumbnail.getAttribute('data-src');
        const caption = thumbnail.getAttribute('data-caption');
        
        console.log('图片信息:', { imageSrc, caption });
        
        if (!imageSrc) {
            console.error('没有图片路径');
            return;
        }
        
        // 更新活动缩略图
        thumbnails.forEach(thumb => thumb.classList.remove('active'));
        thumbnail.classList.add('active');
        
        // 淡出当前图片
        mainImage.style.transition = 'opacity 0.3s ease';
        mainImage.style.opacity = '0';
        
        // 延迟后更新图片
        setTimeout(() => {
            mainImage.src = imageSrc;
            mainImage.alt = caption || '办公环境图片';
            if (imageCaption) {
                imageCaption.textContent = caption || '';
            }
            
            // 淡入新图片
            mainImage.style.opacity = '0';
            setTimeout(() => {
                mainImage.style.opacity = '1';
            }, 50);
            
            currentIndex = index;
            console.log('图片更新完成');
        }, 300);
    }
    
    // 显示上一张图片
    function showPrevImage() {
        let newIndex = currentIndex - 1;
        if (newIndex < 0) newIndex = thumbnails.length - 1;
        showImage(newIndex);
        resetAutoSlide();
    }
    
    // 显示下一张图片
    function showNextImage() {
        let newIndex = currentIndex + 1;
        if (newIndex >= thumbnails.length) newIndex = 0;
        showImage(newIndex);
        resetAutoSlide();
    }
    
    // 绑定缩略图点击事件
    thumbnails.forEach((thumbnail, index) => {
        thumbnail.style.cursor = 'pointer';
        thumbnail.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('缩略图点击:', index);
            showImage(index);
            resetAutoSlide();
        });
        
        // 添加键盘支持
        thumbnail.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                showImage(index);
                resetAutoSlide();
            }
        });
        
        // 设置tabindex以便键盘导航
        thumbnail.setAttribute('tabindex', '0');
    });
    
    // 绑定导航按钮事件
    if (prevBtn) {
        prevBtn.addEventListener('click', showPrevImage);
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', showNextImage);
    }
    
    // 键盘导航
    document.addEventListener('keydown', function(e) {
        if (!gallery) return;
        
        // 检查画廊是否在视图中
        const rect = gallery.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isVisible) {
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                showPrevImage();
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                showNextImage();
            }
        }
    });
    
    // 自动轮播功能
    function startAutoSlide() {
        if (autoSlideTimer) clearInterval(autoSlideTimer);
        autoSlideTimer = setInterval(showNextImage, 5000);
    }
    
    function stopAutoSlide() {
        if (autoSlideTimer) {
            clearInterval(autoSlideTimer);
            autoSlideTimer = null;
        }
    }
    
    function resetAutoSlide() {
        stopAutoSlide();
        startAutoSlide();
    }
    
    // 鼠标悬停暂停自动轮播
    if (gallery) {
        gallery.addEventListener('mouseenter', stopAutoSlide);
        gallery.addEventListener('mouseleave', startAutoSlide);
    }
    
    // 触摸滑动支持
    let touchStartX = 0;
    let touchEndX = 0;
    
    if (gallery) {
        gallery.addEventListener('touchstart', function(e) {
            touchStartX = e.changedTouches[0].screenX;
        });
        
        gallery.addEventListener('touchend', function(e) {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        });
    }
    
    function handleSwipe() {
        const minSwipeDistance = 50;
        const distance = touchStartX - touchEndX;
        
        if (Math.abs(distance) > minSwipeDistance) {
            if (distance > 0) {
                showNextImage(); // 向左滑动
            } else {
                showPrevImage(); // 向右滑动
            }
        }
    }
    
    // 初始化
    console.log('画廊初始化完成');
    console.log('缩略图数量:', thumbnails.length);
    console.log('初始图片:', mainImage.src);
    
    // 验证所有图片都能加载
    thumbnails.forEach((thumbnail, index) => {
        const img = thumbnail.querySelector('img');
        if (img) {
            img.onload = () => console.log(`缩略图 ${index} 加载成功:`, img.src);
            img.onerror = () => console.error(`缩略图 ${index} 加载失败:`, img.src);
        }
    });
    
    mainImage.onload = () => console.log('主图加载成功:', mainImage.src);
    mainImage.onerror = () => console.error('主图加载失败:', mainImage.src);
    
    // 开始自动轮播
    startAutoSlide();
    
    // 添加调试样式
    addDebugStyles();
}

// 添加调试样式（可选的）
function addDebugStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .thumbnail {
            transition: transform 0.3s ease, opacity 0.3s ease;
        }
        .thumbnail:hover {
            transform: scale(1.05);
        }
        .thumbnail.active {
            border-color: #1a237e;
            box-shadow: 0 0 0 3px rgba(26, 35, 126, 0.2);
        }
        .main-image-container img {
            transition: opacity 0.3s ease !important;
        }
    `;
    document.head.appendChild(style);
}

// 导出函数供调试使用
window.OfficeGallery = {
    showImage: function(index) {
        initOfficeGallery();
        const thumbnails = document.querySelectorAll('.thumbnail');
        if (thumbnails[index]) {
            thumbnails[index].click();
        }
    },
    prevImage: function() {
        document.getElementById('prevGalleryBtn')?.click();
    },
    nextImage: function() {
        document.getElementById('nextGalleryBtn')?.click();
    }
};