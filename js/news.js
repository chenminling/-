// news.js - 新闻列表页面交互

document.addEventListener('DOMContentLoaded', function() {
    initNewsPage();
});

function initNewsPage() {
    // 新闻数据
    const newsData = [
        {
            id: 1,
            title: '智云科技荣获"年度技术创新奖"',
            excerpt: '在刚刚结束的"2025中国云计算技术创新峰会"上，智云科技凭借其在企业级云安全解决方案方面的创新突破，荣获"年度技术创新奖"...',
            category: 'award',
            date: '2025-12-10',
            author: '张伟',
            views: 1528,
            tags: ['云计算', '技术创新', '行业奖项'],
            image: 'images/new1.png'
        },
        {
            id: 2,
            title: '新一代云安全解决方案正式发布',
            excerpt: '智云科技正式发布新一代云安全解决方案"CloudGuard Pro"，该方案采用先进的零信任安全架构，支持AI驱动的威胁检测与响应...',
            category: 'product',
            date: '2025-11-25',
            author: '李静',
            views: 2037,
            tags: ['数据安全', '产品发布', 'AI防护'],
            image: 'images/new2.png'
        },
        {
            id: 3,
            title: '与清华大学共建AI联合实验室',
            excerpt: '智云科技与清华大学计算机学院正式签署战略合作协议，共同建立"人工智能与云计算联合实验室"...',
            category: 'cooperation',
            date: '2025-10-30',
            author: '王明',
            views: 1856,
            tags: ['AI研究', '产学研合作', '技术创新'],
            image: 'images/new3.png'
        },
        // 可以添加更多新闻数据
    ];

    // 获取DOM元素
    const filterTabs = document.querySelectorAll('.filter-tab');
    const searchInput = document.querySelector('.search-input');
    const searchBtn = document.querySelector('.search-btn');
    const newsGrid = document.getElementById('newsGrid');
    const newsCount = document.getElementById('newsCount');

    // 初始化新闻列表
    function renderNewsList(newsList) {
        newsGrid.innerHTML = '';
        
        if (newsList.length === 0) {
            newsGrid.innerHTML = `
                <div class="no-news">
                    <i class="fas fa-newspaper"></i>
                    <h3>暂无相关新闻</h3>
                    <p>请尝试其他筛选条件或搜索关键词</p>
                </div>
            `;
            return;
        }
        
        newsList.forEach(news => {
            const newsCard = createNewsCard(news);
            newsGrid.appendChild(newsCard);
        });
        
        // 更新新闻数量
        if (newsCount) {
            newsCount.textContent = newsList.length;
        }
    }

    // 创建新闻卡片
    function createNewsCard(news) {
        const card = document.createElement('div');
        card.className = 'news-card';
        card.setAttribute('data-category', news.category);
        
        // 分类标签文本
        const categoryText = {
            'award': '荣誉奖项',
            'product': '产品发布',
            'cooperation': '战略合作',
            'technology': '技术动态',
            'industry': '行业资讯'
        }[news.category] || '新闻';
        
        card.innerHTML = `
            <div class="news-image">
                <img src="${news.image}" alt="${news.title}">
                <div class="news-tag">${categoryText}</div>
            </div>
            <div class="news-body">
                <h3 class="news-title">${news.title}</h3>
                <div class="news-meta">
                    <span class="meta-item">
                        <i class="far fa-calendar"></i>
                        ${news.date}
                    </span>
                    <span class="meta-item">
                        <i class="far fa-user"></i>
                        发布人：${news.author}
                    </span>
                    <span class="meta-item">
                        <i class="far fa-eye"></i>
                        浏览：${news.views}
                    </span>
                </div>
                <p class="news-excerpt">${news.excerpt}</p>
                <div class="news-keywords">
                    ${news.tags.map(tag => `<span class="keyword">${tag}</span>`).join('')}
                </div>
                <a href="news-detail.html?id=${news.id}" class="news-link">
                    阅读全文
                    <i class="fas fa-arrow-right"></i>
                </a>
            </div>
        `;
        
        return card;
    }

    // 筛选功能
    function filterNews(category = 'all', searchTerm = '') {
        let filteredNews = [...newsData];
        
        // 按分类筛选
        if (category !== 'all') {
            filteredNews = filteredNews.filter(news => news.category === category);
        }
        
        // 按搜索词筛选
        if (searchTerm.trim()) {
            const term = searchTerm.toLowerCase();
            filteredNews = filteredNews.filter(news => 
                news.title.toLowerCase().includes(term) ||
                news.excerpt.toLowerCase().includes(term) ||
                news.tags.some(tag => tag.toLowerCase().includes(term)) ||
                news.author.toLowerCase().includes(term)
            );
        }
        
        renderNewsList(filteredNews);
    }

    // 绑定筛选标签事件
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // 更新活动标签
            filterTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // 筛选新闻
            const category = this.getAttribute('data-category');
            const searchTerm = searchInput.value;
            filterNews(category, searchTerm);
        });
    });

    // 搜索功能
    function performSearch() {
        const category = document.querySelector('.filter-tab.active').getAttribute('data-category');
        const searchTerm = searchInput.value;
        filterNews(category, searchTerm);
    }

    // 绑定搜索事件
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    // 分页功能
    const pageNumbers = document.querySelectorAll('.page-number');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    pageNumbers.forEach(btn => {
        btn.addEventListener('click', function() {
            pageNumbers.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            // 这里可以添加加载对应页数的逻辑
        });
    });
    
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            // 上一页逻辑
            const currentPage = document.querySelector('.page-number.active');
            const prevPage = currentPage.previousElementSibling;
            if (prevPage && prevPage.classList.contains('page-number')) {
                currentPage.classList.remove('active');
                prevPage.classList.add('active');
            }
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            // 下一页逻辑
            const currentPage = document.querySelector('.page-number.active');
            const nextPage = currentPage.nextElementSibling;
            if (nextPage && nextPage.classList.contains('page-number')) {
                currentPage.classList.remove('active');
                nextPage.classList.add('active');
            }
        });
    }

    // 初始化显示所有新闻
    renderNewsList(newsData);
}