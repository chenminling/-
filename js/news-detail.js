// news-detail.js - 新闻详情页面交互

document.addEventListener('DOMContentLoaded', function() {
    initNewsDetailPage();
});

function initNewsDetailPage() {
    // 模拟新闻数据
    const newsData = {
        '1': {
            title: '智云科技荣获"年度技术创新奖"',
            category: '荣誉奖项',
            date: '2025年12月10日',
            author: '发布人：张伟',
            views: 1528,
            comments: 12,
            cover: 'images/new1.png',
            caption: '2025中国云计算技术创新峰会颁奖现场',
            content: `
                <p>在刚刚结束的"2025中国云计算技术创新峰会"上，智云科技凭借其在企业级云安全解决方案方面的创新突破，荣获"年度技术创新奖"。这是对公司技术研发实力的高度认可，也是对我们持续创新的最好肯定。</p>
                
                <h2>技术创新引领行业发展</h2>
                <p>智云科技自成立以来，始终将技术创新作为企业发展的核心动力。公司每年将超过30%的营收投入研发，建立了由150余名技术专家组成的研发团队。此次获奖的云安全解决方案，采用了创新的零信任架构和AI驱动的威胁检测技术，为企业数据安全提供了全方位的保护。</p>
                
                <blockquote>
                    <p>"这个奖项是对我们技术团队辛勤工作的最好回报，也是对智云科技技术实力的认可。我们将继续坚持技术创新，为客户提供更安全、更可靠的云服务。"</p>
                    <footer>—— 张伟，智云科技创始人兼CEO</footer>
                </blockquote>
            `,
            keywords: ['云计算', '技术创新', '行业奖项', '数据安全', '企业服务']
        },
        '2': {
            title: '新一代云安全解决方案正式发布',
            category: '产品发布',
            date: '2025年11月25日',
            author: '发布人：李静',
            views: 2037,
            comments: 8,
            cover: 'images/new2.png',
            caption: 'CloudGuard Pro产品发布会现场',
            content: `
                <p>智云科技正式发布新一代云安全解决方案"CloudGuard Pro"，该方案采用先进的零信任安全架构，支持AI驱动的威胁检测与响应，可为客户提供全方位的数据保护。相比上一代产品，性能提升40%，误报率降低60%。</p>
                
                <h2>产品特性</h2>
                <ul>
                    <li>基于零信任架构的动态访问控制</li>
                    <li>AI智能威胁检测与响应</li>
                    <li>统一的安全管理平台</li>
                    <li>支持多云环境部署</li>
                    <li>完整的合规性支持</li>
                </ul>
            `,
            keywords: ['数据安全', '产品发布', 'AI防护', '零信任', '云计算']
        },
        '3': {
            title: '与清华大学共建AI联合实验室',
            category: '战略合作',
            date: '2025年10月30日',
            author: '发布人：王明',
            views: 1856,
            comments: 15,
            cover: 'images/new3.png',
            caption: '签约仪式现场',
            content: `
                <p>智云科技与清华大学计算机学院正式签署战略合作协议，共同建立"人工智能与云计算联合实验室"。实验室将聚焦于机器学习、自然语言处理等前沿技术研究，加速AI技术在企业级场景的落地应用。</p>
                
                <h2>合作目标</h2>
                <p>双方将在AI算法研究、人才培养、技术转化等方面展开深度合作，共同推动人工智能与云计算技术的融合发展。</p>
            `,
            keywords: ['AI研究', '产学研合作', '技术创新', '人才培养', '云计算']
        }
    };

    // 获取URL参数
    function getUrlParam(name) {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get(name);
    }

    // 加载新闻数据
    function loadNewsData() {
        const newsId = getUrlParam('id') || '1';
        const news = newsData[newsId];
        
        if (!news) {
            // 如果找不到新闻，跳转到列表页
            window.location.href = 'news.html';
            return;
        }
        
        // 更新页面内容
        document.getElementById('currentCategory').textContent = news.category;
        document.getElementById('newsCategory').textContent = news.category;
        document.getElementById('newsTitle').textContent = news.title;
        document.getElementById('newsDate').textContent = news.date;
        document.getElementById('newsAuthor').textContent = news.author;
        document.getElementById('newsViews').textContent = news.views;
        document.getElementById('newsComments').textContent = news.comments;
        document.getElementById('commentCount').textContent = `(${news.comments})`;
        
        // 更新图片和内容
        const coverImg = document.getElementById('newsCover');
        if (coverImg) {
            coverImg.src = news.cover;
            coverImg.alt = news.title;
        }
        
        document.getElementById('coverCaption').textContent = news.caption;
        document.getElementById('newsContent').querySelector('.content-wrapper').innerHTML = news.content;
        
        // 更新关键词
        const keywordsContainer = document.querySelector('.news-keywords');
        if (keywordsContainer) {
            const keywordsHTML = news.keywords.map(keyword => 
                `<span class="keyword">${keyword}</span>`
            ).join('');
            keywordsContainer.innerHTML = `<strong>关键词：</strong> ${keywordsHTML}`;
        }
        
        // 更新页面标题
        document.title = `${news.title} - 智云科技`;
    }

    // 分享功能
    function initShareButtons() {
        const shareButtons = document.querySelectorAll('.share-btn');
        
        shareButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                const type = this.classList[1];
                const currentUrl = window.location.href;
                const title = document.getElementById('newsTitle').textContent;
                
                switch(type) {
                    case 'wechat':
                        // 微信分享（实际项目中需要集成微信JS-SDK）
                        alert('请使用微信扫描分享二维码');
                        break;
                    case 'weibo':
                        window.open(`http://service.weibo.com/share/share.php?url=${encodeURIComponent(currentUrl)}&title=${encodeURIComponent(title)}`, '_blank');
                        break;
                    case 'qq':
                        window.open(`http://connect.qq.com/widget/shareqq/index.html?url=${encodeURIComponent(currentUrl)}&title=${encodeURIComponent(title)}`, '_blank');
                        break;
                    case 'link':
                        navigator.clipboard.writeText(currentUrl).then(() => {
                            alert('链接已复制到剪贴板');
                        });
                        break;
                }
            });
        });
    }

    // 评论功能
    function initCommentSystem() {
        const commentForm = document.querySelector('.comment-form');
        const commentTextarea = commentForm?.querySelector('textarea');
        const submitBtn = commentForm?.querySelector('.submit-comment');
        
        if (!commentForm || !commentTextarea || !submitBtn) return;
        
        commentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const commentText = commentTextarea.value.trim();
            if (!commentText) {
                alert('请输入评论内容');
                return;
            }
            
            // 模拟提交评论
            console.log('提交评论:', commentText);
            
            // 清空输入框
            commentTextarea.value = '';
            
            // 显示成功消息
            alert('评论提交成功！审核通过后将会显示。');
        });
        
        // 点赞功能
        const likeButtons = document.querySelectorAll('.comment-like');
        likeButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                const currentCount = parseInt(this.textContent.match(/\d+/)[0]);
                const newCount = currentCount + 1;
                this.innerHTML = `<i class="far fa-thumbs-up"></i> ${newCount}`;
                
                // 添加动画效果
                this.style.transform = 'scale(1.2)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 200);
            });
        });
    }

    // 阅读量统计
    function updateViewCount() {
        const viewsElement = document.getElementById('newsViews');
        if (viewsElement) {
            const currentViews = parseInt(viewsElement.textContent);
            viewsElement.textContent = currentViews + 1;
            
            // 可以在这里添加后端API调用以更新实际阅读量
        }
    }

    // 返回顶部功能
    function initBackToTop() {
        const backToTopBtn = document.querySelector('.back-to-top-btn');
        if (!backToTopBtn) return;
        
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopBtn.style.display = 'flex';
            } else {
                backToTopBtn.style.display = 'none';
            }
        });
        
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 图片懒加载
    function initLazyLoadImages() {
        const images = document.querySelectorAll('img[data-src]');
        if (!images.length) return;
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }

    // 初始化所有功能
    loadNewsData();
    initShareButtons();
    initCommentSystem();
    updateViewCount();
    initBackToTop();
    initLazyLoadImages();
    
    // 添加键盘快捷键
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            // ESC键返回新闻列表
            window.location.href = 'news.html';
        }
    });
}