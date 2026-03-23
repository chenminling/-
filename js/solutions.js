// solutions.js - 解决方案页面交互逻辑

// 行业数据
const industries = [
    { id: 'all', name: '全部', count: 0, color: '#1a237e', icon: 'fas fa-th-large' },
    { id: 'finance', name: '金融', count: 12, color: '#1a237e', icon: 'fas fa-university' },
    { id: 'education', name: '教育', count: 8, color: '#2196f3', icon: 'fas fa-graduation-cap' },
    { id: 'medical', name: '医疗', count: 15, color: '#00b894', icon: 'fas fa-hospital' },
    { id: 'manufacturing', name: '制造', count: 10, color: '#ff9800', icon: 'fas fa-industry' },
    { id: 'government', name: '政务', count: 6, color: '#9c27b0', icon: 'fas fa-landmark' },
    { id: 'retail', name: '零售', count: 9, color: '#ff6b6b', icon: 'fas fa-shopping-cart' }
];

// 解决方案数据
const solutionsData = [
    {
        id: 1,
        title: '智慧银行数据安全解决方案',
        description: '为银行机构提供全方位的数字化转型方案，包括核心系统安全加固、交易数据加密防护、合规审计等，满足金融行业最高级别的安全要求。',
        industry: 'finance',
        type: 'security',
        deployment: 'private',
        scale: 'enterprise',
        icon: 'fas fa-shield-alt',
        features: ['军用级加密防护', '实时威胁检测', '合规审计报告', '7×24小时监控'],
        clients: '已服务5家银行机构',
        fullDescription: '本方案专为银行机构设计，提供从网络边界到核心系统的全方位安全防护...',
        architecture: '采用分层安全架构，包括网络防护层、应用安全层、数据加密层...',
        implementation: '分析 → 设计 → 部署 → 验收四阶段，标准实施周期为3-6个月...'
    },
    {
        id: 2,
        title: '在线教育云平台',
        description: '支持大规模并发在线的教学平台，提供高清视频直播、互动白板、智能作业系统等功能，助力教育机构实现数字化转型。',
        industry: 'education',
        type: 'cloud',
        deployment: 'public',
        scale: 'medium',
        icon: 'fas fa-chalkboard-teacher',
        features: ['万人在线支持', '低延迟直播', '智能互动', '学习分析'],
        clients: '已服务20+教育机构',
        fullDescription: '基于云原生架构的在线教育平台，支持弹性扩展...'
    },
    {
        id: 3,
        title: '智慧医院云平台',
        description: '整合医院各业务系统的统一云平台，支持电子病历、影像云、远程会诊等应用，提升医疗服务效率和质量。',
        industry: 'medical',
        type: 'cloud',
        deployment: 'hybrid',
        scale: 'enterprise',
        icon: 'fas fa-heartbeat',
        features: ['电子病历管理', '医学影像云', '远程诊疗', '智能导诊'],
        clients: '已服务10+三甲医院',
        fullDescription: '面向医疗行业的综合云解决方案...'
    },
    {
        id: 4,
        title: '智能制造云平台',
        description: '基于工业互联网的制造云平台，实现生产数据实时采集、设备远程监控、智能排产优化等功能。',
        industry: 'manufacturing',
        type: 'ai',
        deployment: 'hybrid',
        scale: 'medium',
        icon: 'fas fa-robot',
        features: ['设备物联网', '智能排产', '质量预测', '能效优化'],
        clients: '已服务15+制造企业',
        fullDescription: '结合AI技术的智能制造解决方案...'
    },
    {
        id: 5,
        title: '政务云服务平台',
        description: '为政府部门提供安全可靠的云服务平台，支持政务服务一体化、数据共享交换、智慧城市应用等。',
        industry: 'government',
        type: 'cloud',
        deployment: 'private',
        scale: 'enterprise',
        icon: 'fas fa-city',
        features: ['数据安全隔离', '服务一体化', '跨部门协同', '智能审批'],
        clients: '已服务8+省级单位',
        fullDescription: '满足政务特殊需求的云服务平台...'
    },
    {
        id: 6,
        title: '智慧零售解决方案',
        description: '基于大数据和AI的零售云平台，实现精准营销、智能补货、无人收银等创新零售场景。',
        industry: 'retail',
        type: 'ai',
        deployment: 'public',
        scale: 'small',
        icon: 'fas fa-store',
        features: ['用户画像分析', '智能推荐', '库存优化', '无人收银'],
        clients: '已服务50+零售门店',
        fullDescription: '面向新零售时代的智能化解决方案...'
    },
    {
        id: 7,
        title: '银行核心系统上云',
        description: '将银行传统核心系统迁移至云端，实现弹性扩展、成本优化和业务创新。',
        industry: 'finance',
        type: 'cloud',
        deployment: 'hybrid',
        scale: 'enterprise',
        icon: 'fas fa-server',
        features: ['核心系统迁移', '弹性扩容', '成本优化', '灾备恢复'],
        clients: '已服务3家大型银行',
        fullDescription: '银行核心系统云化迁移方案...'
    },
    {
        id: 8,
        title: '校园智慧管理平台',
        description: '整合校园教学、管理、生活服务的统一平台，提升校园管理效率和师生体验。',
        industry: 'education',
        type: 'hybrid',
        deployment: 'hybrid',
        scale: 'medium',
        icon: 'fas fa-school',
        features: ['一卡通管理', '智慧教室', '校园安防', '数据分析'],
        clients: '已服务30+高校',
        fullDescription: '智慧校园综合管理平台...'
    },
    {
        id: 9,
        title: '医疗影像AI分析',
        description: '基于深度学习的医学影像分析系统，辅助医生进行疾病诊断和治疗规划。',
        industry: 'medical',
        type: 'ai',
        deployment: 'private',
        scale: 'enterprise',
        icon: 'fas fa-x-ray',
        features: ['影像智能识别', '病灶标注', '3D重建', '辅助诊断'],
        clients: '已服务5家专科医院',
        fullDescription: '医疗影像AI辅助诊断系统...'
    }
];

// 成功案例数据（在HTML中没有对应的DOM元素，所以暂时注释掉）
/*
const caseStudies = [
    {
        id: 1,
        title: '某大型银行数据安全升级',
        industry: 'finance',
        result: '系统可用性提升至99.99%，安全事故减少90%',
        icon: 'fas fa-university'
    },
    {
        id: 2,
        title: '某高校智慧校园建设',
        industry: 'education',
        result: '教学管理效率提升40%，学生满意度提高35%',
        icon: 'fas fa-graduation-cap'
    },
    {
        id: 3,
        title: '三甲医院医疗云平台',
        industry: 'medical',
        result: '就诊等待时间减少50%，医疗资源利用率提高60%',
        icon: 'fas fa-hospital'
    },
    {
        id: 4,
        title: '制造企业数字化转型',
        industry: 'manufacturing',
        result: '生产效率提升30%，运营成本降低25%',
        icon: 'fas fa-industry'
    },
    {
        id: 5,
        title: '省级政务云平台',
        industry: 'government',
        result: '政务服务效率提升60%，跨部门协同时间减少70%',
        icon: 'fas fa-landmark'
    },
    {
        id: 6,
        title: '连锁零售智能升级',
        industry: 'retail',
        result: '销售额提升25%，库存周转率提高40%',
        icon: 'fas fa-shopping-cart'
    }
];
*/

// 资源数据
const resourcesData = [
    {
        id: 'whitepaper-finance',
        title: '金融行业数字化转型白皮书',
        type: 'whitepaper',
        industry: 'finance',
        icon: 'fas fa-file-pdf',
        description: '了解金融行业最新技术趋势和实施路径',
        downloads: 2345,
        format: 'PDF',
        size: '2.4MB'
    },
    {
        id: 'whitepaper-education',
        title: '智慧教育解决方案指南',
        type: 'whitepaper',
        industry: 'education',
        icon: 'fas fa-file-pdf',
        description: '教育机构数字化转型完整指南',
        downloads: 1876,
        format: 'PDF',
        size: '1.8MB'
    },
    {
        id: 'doc-security',
        title: '数据安全技术文档',
        type: 'documentation',
        industry: 'finance',
        icon: 'fas fa-book',
        description: '详细的技术架构和API文档',
        format: '在线文档'
    },
    {
        id: 'case-bank',
        title: '银行数据安全升级案例',
        type: 'casestudy',
        industry: 'finance',
        icon: 'fas fa-chart-bar',
        description: '系统可用性提升至99.99%的实践',
        format: '案例分析'
    },
    {
        id: 'tool-calculator',
        title: '云计算成本计算器',
        type: 'tool',
        industry: 'all',
        icon: 'fas fa-calculator',
        description: '估算您的云计算部署成本',
        format: '在线工具'
    },
    {
        id: 'checklist-migration',
        title: '云迁移检查清单',
        type: 'checklist',
        industry: 'all',
        icon: 'fas fa-clipboard-check',
        description: '确保云迁移顺利进行的完整清单',
        downloads: 3120,
        format: 'PDF'
    }
];

const generalResources = [
    {
        id: 'intro-cloud',
        title: '云计算入门指南',
        type: 'guide',
        industry: 'all',
        icon: 'fas fa-cloud',
        description: '云计算基础概念和实践指南',
        downloads: 4256,
        format: 'PDF'
    },
    {
        id: 'security-best-practice',
        title: '数据安全最佳实践',
        type: 'guide',
        industry: 'all',
        icon: 'fas fa-shield-alt',
        description: '企业数据安全防护的最佳实践',
        downloads: 3890,
        format: 'PDF'
    }
];

// 页面状态
let currentState = {
    activeIndustry: 'all',
    activeFilters: {
        type: ['cloud', 'security', 'ai', 'hybrid'],
        deployment: ['public', 'private', 'hybrid'],
        scale: ['small', 'medium', 'enterprise']
    },
    currentSolutions: [...solutionsData],
    // currentCaseStudies: [...caseStudies] // 暂时注释掉
};

// DOM元素
let domElements = {};

// 页面初始化
document.addEventListener('DOMContentLoaded', function() {
    initDOMReferences();
    initFilterTabs();
    renderSolutions();
    updateStats();
    initResources(); // 初始化资源
    initAdvantagesStats(); // 初始化优势区数字动画
    attachEventListeners();
    handleURLParams();
    
    // 更新行业计数
    updateIndustryCounts();
});

// 初始化DOM引用
function initDOMReferences() {
    domElements = {
        filterTabs: document.getElementById('filterTabs'),
        filterIndicator: document.getElementById('filterIndicator'),
        filterNav: document.getElementById('filterNav'),
        solutionsGrid: document.getElementById('solutionsGrid'),
        solutionCount: document.getElementById('solutionCount'),
        gridTitle: document.getElementById('gridTitle'),
        applyFilterBtn: document.getElementById('applyFilterBtn'),
        resetFilterBtn: document.getElementById('resetFilterBtn'),
        solutionModal: document.getElementById('solutionModal'),
        modalClose: document.getElementById('modalClose'),
        exploreBtn: document.getElementById('exploreBtn'),
        consultForm: document.getElementById('consultForm')
    };
}

// 更新行业计数
function updateIndustryCounts() {
    industries.forEach(industry => {
        if (industry.id !== 'all') {
            const count = solutionsData.filter(s => s.industry === industry.id).length;
            industry.count = count;
        }
    });
    
    // 更新全部行业的计数
    industries.find(i => i.id === 'all').count = solutionsData.length;
    
    // 更新标签显示
    document.querySelectorAll('.filter-tab .tab-count').forEach(tab => {
        const parentTab = tab.closest('.filter-tab');
        if (parentTab) {
            const industryId = parentTab.dataset.industry;
            const industry = industries.find(i => i.id === industryId);
            if (industry) {
                tab.textContent = `(${industry.count})`;
            }
        }
    });
}

// 初始化筛选标签
function initFilterTabs() {
    const tabsContainer = domElements.filterTabs;
    
    industries.forEach(industry => {
        const tab = document.createElement('div');
        tab.className = 'filter-tab';
        tab.dataset.industry = industry.id;
        tab.innerHTML = `
            <span class="tab-text">${industry.name}</span>
            <span class="tab-count">(${industry.count})</span>
        `;
        
        if (industry.id === 'all') {
            tab.classList.add('active');
        }
        
        tab.addEventListener('click', () => selectIndustry(industry.id));
        tabsContainer.appendChild(tab);
    });
    
    updateIndicator();
}

// 更新指示器位置
function updateIndicator() {
    const activeTab = document.querySelector('.filter-tab.active');
    if (!activeTab || !domElements.filterIndicator) return;
    
    const rect = activeTab.getBoundingClientRect();
    const containerRect = domElements.filterTabs.getBoundingClientRect();
    
    domElements.filterIndicator.style.width = `${rect.width}px`;
    domElements.filterIndicator.style.left = `${rect.left - containerRect.left}px`;
}

// 选择行业
function selectIndustry(industryId) {
    // 更新标签状态
    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.classList.toggle('active', tab.dataset.industry === industryId);
    });
    
    // 更新状态
    currentState.activeIndustry = industryId;
    
    // 更新指示器
    updateIndicator();
    
    // 更新URL
    updateURL();
    
    // 重新筛选
    filterSolutions();
    
    // 更新资源显示
    updateRelatedResources();
    
    // 滚动到顶部
    if (industryId !== 'all') {
        domElements.solutionsGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// 应用筛选
function applyFilters() {
    const filters = {
        type: [],
        deployment: [],
        scale: []
    };
    
    // 收集复选框状态
    document.querySelectorAll('input[name="type"]:checked').forEach(checkbox => {
        filters.type.push(checkbox.value);
    });
    
    document.querySelectorAll('input[name="deployment"]:checked').forEach(checkbox => {
        filters.deployment.push(checkbox.value);
    });
    
    document.querySelectorAll('input[name="scale"]:checked').forEach(checkbox => {
        filters.scale.push(checkbox.value);
    });
    
    currentState.activeFilters = filters;
    filterSolutions();
}

// 重置筛选
function resetFilters() {
    // 重置所有复选框
    document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
        checkbox.checked = true;
    });
    
    // 重置状态
    currentState.activeFilters = {
        type: ['cloud', 'security', 'ai', 'hybrid'],
        deployment: ['public', 'private', 'hybrid'],
        scale: ['small', 'medium', 'enterprise']
    };
    
    filterSolutions();
}

// 筛选解决方案
function filterSolutions() {
    const { activeIndustry, activeFilters } = currentState;
    
    let filtered = solutionsData.filter(solution => {
        // 行业筛选
        if (activeIndustry !== 'all' && solution.industry !== activeIndustry) {
            return false;
        }
        
        // 类型筛选
        if (!activeFilters.type.includes(solution.type)) {
            return false;
        }
        
        // 部署模式筛选
        if (!activeFilters.deployment.includes(solution.deployment)) {
            return false;
        }
        
        // 规模筛选
        if (!activeFilters.scale.includes(solution.scale)) {
            return false;
        }
        
        return true;
    });
    
    currentState.currentSolutions = filtered;
    renderSolutions();
    updateStats();
}

// 渲染解决方案网格
function renderSolutions() {
    const grid = domElements.solutionsGrid;
    const solutions = currentState.currentSolutions;
    
    if (solutions.length === 0) {
        grid.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">
                    <i class="fas fa-search"></i>
                </div>
                <h3 class="empty-title">未找到匹配的解决方案</h3>
                <p class="empty-desc">尝试调整筛选条件或联系我们的专家获取定制方案</p>
                <button class="btn-apply-filter" onclick="resetFilters()">
                    <i class="fas fa-redo"></i>
                    重置所有筛选
                </button>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = solutions.map(solution => `
        <div class="solution-card" 
             data-id="${solution.id}"
             style="--industry-color: ${getIndustryColor(solution.industry)};
                    --industry-color-light: ${getIndustryLightColor(solution.industry)}">
            <div class="solution-industry">${getIndustryName(solution.industry)}</div>
            <div class="solution-icon">
                <i class="${solution.icon}"></i>
            </div>
            <h3 class="solution-title">${solution.title}</h3>
            <p class="solution-desc">${solution.description}</p>
            <div class="solution-features">
                ${solution.features.slice(0, 3).map(feature => `
                    <div class="feature-item">
                        <i class="fas fa-check-circle"></i>
                        <span>${feature}</span>
                    </div>
                `).join('')}
            </div>
            <div class="solution-clients">
                <i class="fas fa-users"></i>
                ${solution.clients}
            </div>
            <div class="solution-cta">
                <span>查看详情</span>
                <i class="fas fa-arrow-right"></i>
            </div>
        </div>
    `).join('');
    
    // 添加卡片点击事件
    document.querySelectorAll('.solution-card').forEach(card => {
        card.addEventListener('click', function() {
            const solutionId = parseInt(this.dataset.id);
            showSolutionDetail(solutionId);
        });
    });
}

// 更新统计信息
function updateStats() {
    const count = currentState.currentSolutions.length;
    domElements.solutionCount.textContent = count;
    
    const activeIndustry = currentState.activeIndustry;
    if (activeIndustry === 'all') {
        domElements.gridTitle.textContent = '全部解决方案';
    } else {
        const industry = industries.find(i => i.id === activeIndustry);
        domElements.gridTitle.textContent = `${industry.name}行业解决方案`;
    }
}

// 显示方案详情
function showSolutionDetail(solutionId) {
    const solution = solutionsData.find(s => s.id === solutionId);
    if (!solution) return;
    
    const modal = domElements.solutionModal;
    const modalTitle = document.getElementById('modalTitle');
    const modalIcon = document.getElementById('modalIcon');
    const modalTags = document.getElementById('modalTags');
    const modalBody = document.getElementById('modalBody');
    
    // 设置标题和图标
    modalTitle.textContent = solution.title;
    modalIcon.innerHTML = `<i class="${solution.icon}"></i>`;
    
    // 设置标签
    modalTags.innerHTML = `
        <span class="modal-tag">${getIndustryName(solution.industry)}</span>
        <span class="modal-tag">${getTypeName(solution.type)}</span>
        <span class="modal-tag">${getScaleName(solution.scale)}</span>
    `;
    
    // 设置详细内容
    modalBody.innerHTML = `
        <div class="modal-section">
            <h3><i class="fas fa-info-circle"></i> 方案概述</h3>
            <p>${solution.fullDescription || solution.description}</p>
        </div>
        
        <div class="modal-section">
            <h3><i class="fas fa-star"></i> 核心功能</h3>
            <div class="feature-grid">
                ${solution.features.map(feature => `
                    <div class="feature-item">
                        <i class="fas fa-check"></i>
                        ${feature}
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div class="modal-section">
            <h3><i class="fas fa-sitemap"></i> 技术架构</h3>
            <div class="architecture-diagram">
                <div class="architecture-layer">
                    <div class="layer-title">应用层</div>
                    <div class="layer-content">业务应用系统</div>
                </div>
                <div class="architecture-arrow">↓</div>
                <div class="architecture-layer">
                    <div class="layer-title">平台层</div>
                    <div class="layer-content">云服务平台</div>
                </div>
                <div class="architecture-arrow">↓</div>
                <div class="architecture-layer">
                    <div class="layer-title">基础设施层</div>
                    <div class="layer-content">计算/存储/网络资源</div>
                </div>
            </div>
        </div>
        
        <div class="modal-section">
            <h3><i class="fas fa-calendar-alt"></i> 实施流程</h3>
            <div class="timeline">
                <div class="timeline-stage">
                    <div class="stage-number">1</div>
                    <div class="stage-content">
                        <h4>需求分析</h4>
                        <p>1-2周，深入了解业务需求</p>
                    </div>
                </div>
                <div class="timeline-stage">
                    <div class="stage-number">2</div>
                    <div class="stage-content">
                        <h4>方案设计</h4>
                        <p>2-3周，制定详细技术方案</p>
                    </div>
                </div>
                <div class="timeline-stage">
                    <div class="stage-number">3</div>
                    <div class="stage-content">
                        <h4>部署实施</h4>
                        <p>4-8周，系统部署与配置</p>
                    </div>
                </div>
                <div class="timeline-stage">
                    <div class="stage-number">4</div>
                    <div class="stage-content">
                        <h4>验收交付</h4>
                        <p>1-2周，测试验收与培训</p>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="modal-section">
            <h3><i class="fas fa-trophy"></i> 成功案例</h3>
            <p>${solution.clients}</p>
            <div class="success-stats">
                <div class="stat-item">
                    <div class="stat-value">99.9%</div>
                    <div class="stat-label">系统可用性</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value">40%</div>
                    <div class="stat-label">效率提升</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value">30%</div>
                    <div class="stat-label">成本降低</div>
                </div>
            </div>
        </div>
        
        <div class="modal-actions">
            <button class="btn-primary" onclick="showConsultForm('${solution.title}')">
                <i class="fas fa-comments"></i>
                咨询此方案
            </button>
            <button class="btn-secondary" onclick="closeModal()">
                关闭
            </button>
        </div>
    `;
    
    // 显示模态框
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// 关闭模态框
function closeModal() {
    domElements.solutionModal.classList.remove('active');
    document.body.style.overflow = '';
}

// 显示咨询表单
function showConsultForm(solutionTitle = '') {
    closeModal();
    
    // 注意：HTML中的咨询表单字段ID是 'consultIndustry' 而不是 'industry'
    const industrySelect = document.getElementById('consultIndustry');
    const descriptionTextarea = document.getElementById('description');
    
    if (solutionTitle) {
        descriptionTextarea.value = `我对"${solutionTitle}"方案感兴趣，希望了解更多详情。`;
        descriptionTextarea.focus();
    }
    
    // 滚动到咨询表单
    document.querySelector('.consult-section').scrollIntoView({ 
        behavior: 'smooth',
        block: 'center'
    });
}

// 更新URL参数
function updateURL() {
    const params = new URLSearchParams();
    if (currentState.activeIndustry !== 'all') {
        params.set('industry', currentState.activeIndustry);
    }
    
    const newURL = `${window.location.pathname}?${params.toString()}`;
    window.history.replaceState({}, '', newURL);
}

// 处理URL参数
function handleURLParams() {
    const params = new URLSearchParams(window.location.search);
    const industry = params.get('industry');
    
    if (industry && industries.some(i => i.id === industry)) {
        selectIndustry(industry);
    }
}

// 辅助函数：获取行业信息
function getIndustryName(industryId) {
    const industry = industries.find(i => i.id === industryId);
    return industry ? industry.name : '其他';
}

function getIndustryColor(industryId) {
    const industry = industries.find(i => i.id === industryId);
    return industry ? industry.color : '#666';
}

function getIndustryLightColor(industryId) {
    const colors = {
        finance: '#4a5dff',
        education: '#64b5f6',
        medical: '#4dd0e1',
        manufacturing: '#ffb74d',
        government: '#ba68c8',
        retail: '#ff8a80'
    };
    return colors[industryId] || '#888';
}

function getTypeName(typeId) {
    const types = {
        cloud: '云计算',
        security: '数据安全',
        ai: 'AI平台',
        hybrid: '混合云'
    };
    return types[typeId] || typeId;
}

function getScaleName(scaleId) {
    const scales = {
        small: '中小型企业',
        medium: '大型企业',
        enterprise: '集团企业'
    };
    return scales[scaleId] || scaleId;
}

// ============ 资源相关功能 ============

// 初始化资源
function initResources() {
    updateRelatedResources();
    startDownloadCounter();
}

// 更新相关资源显示
function updateRelatedResources() {
    const resourcesContainer = document.getElementById('resourceList');
    const currentIndustry = currentState.activeIndustry;
    
    if (!resourcesContainer) return;
    
    let filteredResources = [];
    
    if (currentIndustry === 'all') {
        // 显示所有行业的精选资源
        filteredResources = getTopResourcesByIndustry();
    } else {
        // 显示当前行业的资源
        filteredResources = resourcesData.filter(resource => 
            resource.industry === currentIndustry || resource.industry === 'all'
        );
        
        // 如果数量不足，补充通用资源
        if (filteredResources.length < 3) {
            filteredResources = [...filteredResources, ...generalResources.slice(0, 3 - filteredResources.length)];
        }
    }
    
    // 限制显示数量
    filteredResources = filteredResources.slice(0, 5);
    
    resourcesContainer.innerHTML = filteredResources.map(resource => `
        <div class="resource-item" data-resource="${resource.id}">
            <div class="resource-icon">
                <i class="${resource.icon}"></i>
            </div>
            <div class="resource-content">
                <h4 class="resource-title">${resource.title}</h4>
                <p class="resource-desc">${resource.description}</p>
                <div class="resource-meta">
                    ${resource.downloads ? 
                        `<span><i class="fas fa-download"></i> ${formatNumber(resource.downloads)}次下载</span>` : 
                        `<span><i class="fas fa-eye"></i> 查看详情</span>`
                    }
                    ${resource.format ? `<span class="format-badge">${resource.format}</span>` : ''}
                </div>
            </div>
            <a href="#" class="resource-action" onclick="handleResourceClick('${resource.id}')">
                ${resource.type === 'whitepaper' || resource.type === 'checklist' ? '下载' : '查看'}
                <i class="fas fa-arrow-right"></i>
            </a>
        </div>
    `).join('');
}

// 获取各行业精选资源
function getTopResourcesByIndustry() {
    const industryResources = {};
    
    resourcesData.forEach(resource => {
        if (resource.industry !== 'all') {
            if (!industryResources[resource.industry]) {
                industryResources[resource.industry] = [];
            }
            industryResources[resource.industry].push(resource);
        }
    });
    
    // 从每个行业取一个资源
    const selectedResources = [];
    Object.keys(industryResources).forEach(industry => {
        if (industryResources[industry].length > 0) {
            selectedResources.push(industryResources[industry][0]);
        }
    });
    
    // 补充通用资源
    selectedResources.push(...generalResources.slice(0, 2));
    
    return selectedResources.slice(0, 5);
}

// 处理资源点击
function handleResourceClick(resourceId) {
    const resource = resourcesData.find(r => r.id === resourceId) || 
                    generalResources.find(r => r.id === resourceId);
    
    if (!resource) return;
    
    if (resource.type === 'whitepaper' || resource.type === 'checklist') {
        // 模拟下载
        simulateDownload(resource);
    } else {
        // 显示资源详情
        showResourceDetail(resource);
    }
    
    return false; // 阻止默认链接行为
}

// 模拟下载
function simulateDownload(resource) {
    const downloadCount = document.getElementById('downloadCount');
    const currentCount = parseInt(downloadCount.textContent.replace(',', '')) || 1234;
    
    // 更新下载计数
    downloadCount.textContent = formatNumber(currentCount + 1);
    
    // 显示下载提示
    showToast(`正在下载：${resource.title}`, 'success');
    
    // 模拟下载延迟
    setTimeout(() => {
        showToast(`${resource.title} 下载完成！`, 'success');
    }, 1500);
}

// 显示资源详情
function showResourceDetail(resource) {
    // 这里可以扩展为显示资源详情的模态框
    showToast(`打开：${resource.title}`, 'info');
}

// 显示提示消息
function showToast(message, type = 'info') {
    // 移除旧的提示
    const oldToast = document.querySelector('.toast-message');
    if (oldToast) oldToast.remove();
    
    // 创建新提示
    const toast = document.createElement('div');
    toast.className = `toast-message toast-${type}`;
    toast.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(toast);
    
    // 显示动画
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);
    
    // 3秒后移除
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            if (toast.parentNode) {
                toast.remove();
            }
        }, 300);
    }, 3000);
}

// 数字格式化
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// 下载计数器动画
function startDownloadCounter() {
    const downloadCount = document.getElementById('downloadCount');
    if (!downloadCount) return;
    
    let count = 1234;
    
    setInterval(() => {
        // 模拟下载量增长
        count += Math.floor(Math.random() * 5);
        downloadCount.textContent = formatNumber(count);
    }, 60000); // 每分钟更新一次
}

// 优势区数字滚动动画
function initAdvantagesStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = parseFloat(stat.dataset.target);
        animateStatCounter(stat, target);
    });
}

// 数字动画
function animateStatCounter(element, target) {
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    let step = 0;
    
    const timer = setInterval(() => {
        current += increment;
        step++;
        
        if (step >= steps) {
            current = target;
            clearInterval(timer);
        }
        
        // 格式化显示
        if (target >= 1000) {
            element.textContent = Math.floor(current).toLocaleString();
        } else if (target % 1 !== 0) {
            // 小数处理
            element.textContent = current.toFixed(1);
        } else {
            element.textContent = Math.floor(current);
        }
    }, duration / steps);
}

// 事件监听器
function attachEventListeners() {
    // 筛选按钮
    domElements.applyFilterBtn.addEventListener('click', applyFilters);
    domElements.resetFilterBtn.addEventListener('click', resetFilters);
    
    // 模态框关闭
    domElements.modalClose.addEventListener('click', closeModal);
    domElements.solutionModal.addEventListener('click', function(e) {
        if (e.target === this || e.target.classList.contains('modal-overlay')) {
            closeModal();
        }
    });
    
    // 探索按钮
    domElements.exploreBtn.addEventListener('click', function() {
        document.querySelector('.solutions-container').scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    });
    
    // 咨询表单提交
    domElements.consultForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            industry: document.getElementById('consultIndustry').value,
            description: document.getElementById('description').value,
            contact: document.getElementById('contact').value
        };
        
        // 这里应该是实际的表单提交逻辑
        console.log('表单提交:', formData);
        
        showToast('感谢您的咨询！我们的专家将在24小时内与您联系。', 'success');
        this.reset();
    });
    
    // 窗口滚动事件
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset > 100;
        if (domElements.filterNav) {
            domElements.filterNav.classList.toggle('scrolled', scrolled);
        }
    });
    
    // ESC键关闭模态框
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && domElements.solutionModal.classList.contains('active')) {
            closeModal();
        }
    });
}

// 添加CSS样式
const style = document.createElement('style');
style.textContent = `
.toast-message {
    position: fixed;
    top: 100px;
    right: 30px;
    background: white;
    padding: 16px 24px;
    border-radius: 12px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
    display: flex;
    align-items: center;
    gap: 12px;
    z-index: 9999;
    transform: translateX(150%);
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    border-left: 4px solid #2196f3;
}

.toast-message.show {
    transform: translateX(0);
}

.toast-success {
    border-left-color: #00b894;
}

.toast-info {
    border-left-color: #2196f3;
}

.toast-message i {
    font-size: 1.2rem;
}

.toast-success i {
    color: #00b894;
}

.toast-info i {
    color: #2196f3;
}

.format-badge {
    background: rgba(26, 35, 126, 0.1);
    color: #1a237e;
    padding: 2px 8px;
    border-radius: 4px;
    font-size: 0.75rem;
    margin-left: 8px;
}
`;
document.head.appendChild(style);

// 全局导出函数
window.closeModal = closeModal;
window.showConsultForm = showConsultForm;
window.handleResourceClick = handleResourceClick;
window.selectIndustry = selectIndustry;
window.applyFilters = applyFilters;
window.resetFilters = resetFilters;
window.showSolutionDetail = showSolutionDetail;