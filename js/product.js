// 获取URL参数
function getUrlParams() {
    const params = {};
    const queryString = window.location.search.substring(1);
    const pairs = queryString.split('&');
    
    for (let pair of pairs) {
        if (pair) {
            const [key, value] = pair.split('=');
            params[decodeURIComponent(key)] = decodeURIComponent(value || '');
        }
    }
    return params;
}

// 根据URL参数自动切换到对应分类
function activateCategoryFromUrl() {
    const params = getUrlParams();
    const category = params.category;
    
    if (category) {
        // 找到对应的分类标签按钮
        const targetTab = document.querySelector(`.category-tab[data-category="${category}"]`);
        if (targetTab) {
            // 触发点击事件来切换分类
            targetTab.click();
        }
    }
}
/**
 * 产品页面交互功能
 * 处理分类切换、产品对比、模态框等交互
 */

// 产品数据（模拟）
const productData = {
    cloud: [
        {
            id: 'cloud-1',
            name: '云主机 ECS',
            slogan: '弹性计算，随需而变',
            icon: 'fa-server',
            description: '提供高性能、可扩展的虚拟服务器，支持按需付费和灵活配置，满足不同规模业务的计算需求。',
            features: ['分钟级部署', '智能监控', '自动伸缩'],
            specs: {
                processor: '2-32核',
                memory: '4-128GB',
                storage: 'SSD/高效云盘，50-2000GB',
                bandwidth: '1-10 Gbps',
                sla: '99.95%',
                deployment: '分钟级',
                scenario: '计算密集型应用'
            }
        },
        {
            id: 'cloud-2',
            name: '云存储 OSS',
            slogan: '海量数据，安全无忧',
            icon: 'fa-database',
            description: '对象存储服务，提供高耐久、低成本的数据存储方案，支持多种文件类型和访问协议。',
            features: ['无限扩展', '数据加密', '多重备份'],
            specs: {
                processor: '-',
                memory: '-',
                storage: '对象存储，无限容量',
                bandwidth: '按需扩展',
                sla: '99.99%',
                deployment: '实时',
                scenario: '大文件存储'
            }
        },
        {
            id: 'cloud-3',
            name: '云网络 VPC',
            slogan: '私有网络，安全隔离',
            icon: 'fa-wifi',
            description: '虚拟私有云服务，提供安全隔离的网络环境，支持自定义网络拓扑和精细化访问控制。',
            features: ['私有网络', '安全组', '全球加速'],
            specs: {
                processor: '-',
                memory: '-',
                storage: '-',
                bandwidth: '1-100 Gbps',
                sla: '99.99%',
                deployment: '分钟级',
                scenario: '网络隔离需求'
            }
        }
    ],
    security: [
        {
            id: 'security-1',
            name: '数据加密',
            slogan: '军用级加密，全方位防护',
            icon: 'fa-lock',
            description: '提供AES-256等军用级加密算法，支持密钥生命周期管理，确保数据在传输和存储过程中的安全。',
            features: ['AES-256加密', '密钥管理', '合规认证'],
            specs: {
                algorithm: 'AES-256, RSA-2048',
                keyManagement: 'HSM/KMS支持',
                compliance: '等保2.0, GDPR',
                performance: '无性能损耗',
                monitoring: '实时监控',
                scenario: '敏感数据保护'
            }
        },
        {
            id: 'security-2',
            name: '云防火墙',
            slogan: '智能威胁检测与防御',
            icon: 'fa-shield-alt',
            description: '下一代云防火墙，基于AI的威胁检测，提供实时监控和精准拦截，保护您的网络边界安全。',
            features: ['实时监控', '精准拦截', '安全报告'],
            specs: {
                throughput: '10Gbps-100Gbps',
                rules: '百万级规则库',
                detection: 'AI智能检测',
                response: '毫秒级响应',
                logging: '完整日志记录',
                scenario: '网络边界防护'
            }
        },
        {
            id: 'security-3',
            name: '安全审计',
            slogan: '全面审计，合规无忧',
            icon: 'fa-clipboard-check',
            description: '提供完整的访问日志记录和行为分析，满足各类合规审计要求，支持自定义审计策略。',
            features: ['日志记录', '行为分析', '权限审计'],
            specs: {
                retention: '180天日志保留',
                analysis: '实时行为分析',
                alerts: '智能异常告警',
                reports: '自定义审计报告',
                compliance: '多标准合规',
                scenario: '合规审计需求'
            }
        }
    ],
    ai: [
        {
            id: 'ai-1',
            name: '机器学习平台',
            slogan: '一站式AI开发与部署',
            icon: 'fa-brain',
            description: '提供从数据准备、模型训练到服务部署的全流程机器学习平台，降低AI应用开发门槛。',
            features: ['自动建模', '快速训练', '可视化分析'],
            specs: {
                frameworks: 'TensorFlow, PyTorch',
                gpu: 'NVIDIA V100/A100',
                training: '分布式训练',
                deployment: '一键部署',
                monitoring: '模型监控',
                scenario: 'AI模型开发'
            }
        },
        {
            id: 'ai-2',
            name: '图像识别',
            slogan: '精准识别，智能分析',
            icon: 'fa-eye',
            description: '基于深度学习的图像识别服务，支持物体检测、人脸识别、场景理解等多种视觉任务。',
            features: ['物体检测', '人脸识别', '场景理解'],
            specs: {
                accuracy: '99.5%+',
                speed: '100ms以内',
                models: '预训练模型库',
                custom: '支持自定义训练',
                api: 'RESTful API',
                scenario: '视觉AI应用'
            }
        },
        {
            id: 'ai-3',
            name: '自然语言处理',
            slogan: '理解语言，智能交互',
            icon: 'fa-comments',
            description: '提供文本分析、情感分析、机器翻译等NLP能力，助力构建智能客服、内容审核等应用。',
            features: ['文本分析', '情感分析', '机器翻译'],
            specs: {
                languages: '中/英/日/韩',
                accuracy: '98%+',
                customization: '行业定制模型',
                realtime: '实时处理',
                scale: '亿级文本处理',
                scenario: '文本智能分析'
            }
        }
    ],
    hybrid: [
        {
            id: 'hybrid-1',
            name: '云专线服务',
            slogan: '高速稳定的专线连接',
            icon: 'fa-plug',
            description: '提供低延迟、高可靠的专线连接，实现本地数据中心与云端的快速、安全互联。',
            features: ['低延迟', '高安全', '多地域接入'],
            specs: {
                bandwidth: '10Mbps-10Gbps',
                latency: '<10ms',
                availability: '99.99%',
                encryption: '端到端加密',
                locations: '全国30+节点',
                scenario: '混合云连接'
            }
        },
        {
            id: 'hybrid-2',
            name: '混合云管理',
            slogan: '统一管理多云环境',
            icon: 'fa-tasks',
            description: '提供统一的控制台，管理多个云平台和本地资源，实现资源统一调度和成本优化。',
            features: ['统一控制台', '资源调度', '成本分析'],
            specs: {
                platforms: '支持主流云平台',
                automation: '自动化编排',
                monitoring: '统一监控',
                billing: '成本分析报告',
                integration: 'API集成',
                scenario: '多云管理'
            }
        },
        {
            id: 'hybrid-3',
            name: '数据同步',
            slogan: '跨云数据实时同步',
            icon: 'fa-exchange-alt',
            description: '实现不同云平台和本地存储之间的数据实时同步，确保数据一致性和业务连续性。',
            features: ['实时同步', '数据一致性', '传输加密'],
            specs: {
                latency: '<1秒',
                consistency: '强一致性',
                throughput: 'TB级/小时',
                encryption: '传输加密',
                recovery: '断点续传',
                scenario: '数据迁移同步'
            }
        }
    ]
};

// 分类名称映射
const categoryNames = {
    cloud: '云计算',
    security: '数据安全',
    ai: 'AI平台',
    hybrid: '混合云'
};

// 页面初始化
document.addEventListener('DOMContentLoaded', function() {
    initCategoryTabs();
    initProductButtons();
    initCompareModal();
    initDetailModals();
     activateCategoryFromUrl();
});

/**
 * 初始化分类标签切换
 */
function initCategoryTabs() {
    const tabs = document.querySelectorAll('.category-tab');
    const categoryContents = document.querySelectorAll('.category-products');
    const currentCategoryElement = document.getElementById('currentCategoryName');
    
    if (!tabs.length) return;
    
    // 为每个标签添加点击事件
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const category = this.dataset.category;
            
            // 移除所有标签的active状态
            tabs.forEach(t => t.classList.remove('active'));
            // 添加当前标签的active状态
            this.classList.add('active');
            
            // 隐藏所有分类内容
            categoryContents.forEach(content => {
                content.classList.remove('active');
                content.style.opacity = '0';
                content.style.transform = 'translateY(20px)';
            });
            
            // 显示当前分类内容
            const targetContent = document.getElementById(`${category}Products`);
            if (targetContent) {
                targetContent.classList.add('active');
                
                // 添加淡入动画
                setTimeout(() => {
                    targetContent.style.opacity = '1';
                    targetContent.style.transform = 'translateY(0)';
                    targetContent.style.transition = 'all 0.5s ease';
                }, 50);
            }
            
            // 更新当前分类指示器
            if (currentCategoryElement && categoryNames[category]) {
                currentCategoryElement.textContent = `${categoryNames[category]}产品`;
            }
            
            // 添加点击反馈动画
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        });
    });
    
    // 默认激活第一个标签（如果还没有激活的）
    const activeTab = document.querySelector('.category-tab.active');
    if (activeTab) {
        activeTab.click();
    }
}

/**
 * 初始化产品按钮
 */
function initProductButtons() {
    // 了解详情按钮
    document.querySelectorAll('.btn-detail').forEach(btn => {
        btn.addEventListener('click', function() {
            const productName = this.dataset.product;
            const category = getProductCategory(productName);
            const product = findProduct(category, productName);
            
            if (product) {
                showProductDetail(product, category);
            }
        });
    });
    
    // 技术规格按钮
    document.querySelectorAll('.btn-spec').forEach(btn => {
        btn.addEventListener('click', function() {
            const productName = this.dataset.product;
            const category = getProductCategory(productName);
            const product = findProduct(category, productName);
            
            if (product) {
                showProductSpec(product, category);
            }
        });
    });
    
    // 在线咨询按钮
    const consultBtn = document.getElementById('consultBtn');
    if (consultBtn) {
        consultBtn.addEventListener('click', function() {
            showConsultModal();
        });
    }
}

/**
 * 获取产品所属分类
 */
function getProductCategory(productName) {
    for (const category in productData) {
        const found = productData[category].find(p => p.name === productName);
        if (found) return category;
    }
    return 'cloud'; // 默认返回云计算
}

/**
 * 查找产品
 */
function findProduct(category, productName) {
    return productData[category]?.find(p => p.name === productName);
}

/**
 * 显示产品详情模态框
 */
function showProductDetail(product, category) {
    const modal = document.getElementById('detailModal');
    const title = document.getElementById('detailTitle');
    const content = document.getElementById('detailContent');
    
    if (!modal || !title || !content) return;
    
    // 设置标题
    title.textContent = product.name;
    
    // 构建详情内容
    const detailHTML = `
        <div class="product-detail">
            <div class="detail-header">
                <div class="detail-icon">
                    <i class="fas ${product.icon}"></i>
                </div>
                <div class="detail-info">
                    <h3>${product.slogan}</h3>
                    <div class="detail-category">
                        <span class="category-tag">${categoryNames[category] || '其他'}</span>
                    </div>
                </div>
            </div>
            
            <div class="detail-section">
                <h4><i class="fas fa-info-circle"></i> 产品概述</h4>
                <p>${product.description}</p>
            </div>
            
            <div class="detail-section">
                <h4><i class="fas fa-star"></i> 核心特性</h4>
                <ul class="feature-list">
                    ${product.features.map(feature => `
                        <li>
                            <i class="fas fa-check"></i>
                            ${feature}
                        </li>
                    `).join('')}
                </ul>
            </div>
            
            <div class="detail-section">
                <h4><i class="fas fa-bullseye"></i> 适用场景</h4>
                <div class="scenario-grid">
                    ${getScenariosByCategory(category).map(scenario => `
                        <div class="scenario-item">
                            <i class="fas fa-check-circle"></i>
                            <span>${scenario}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="detail-section">
                <h4><i class="fas fa-trophy"></i> 产品优势</h4>
                <div class="advantage-grid">
                    ${getAdvantagesByCategory(category).map(advantage => `
                        <div class="advantage-item">
                            <div class="advantage-icon">
                                <i class="fas ${advantage.icon}"></i>
                            </div>
                            <div class="advantage-content">
                                <h5>${advantage.title}</h5>
                                <p>${advantage.desc}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="detail-actions">
                <button class="btn-primary" onclick="showProductSpec(${JSON.stringify(product).replace(/"/g, '&quot;')}, '${category}')">
                    <i class="fas fa-list-alt"></i>
                    查看技术规格
                </button>
                <button class="btn-secondary" onclick="showConsultModal()">
                    <i class="fas fa-comments"></i>
                    咨询更多信息
                </button>
            </div>
        </div>
    `;
    
    content.innerHTML = detailHTML;
    
    // 显示模态框
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // 添加关闭事件
    const closeBtn = document.getElementById('closeDetailModal');
    if (closeBtn) {
        closeBtn.onclick = function() {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        };
    }
    
    // 点击模态框背景关闭
    modal.onclick = function(e) {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    };
}

/**
 * 显示技术规格模态框
 */
function showProductSpec(product, category) {
    const modal = document.getElementById('specModal');
    const title = document.getElementById('specTitle');
    const content = document.getElementById('specContent');
    
    if (!modal || !title || !content) return;
    
    // 设置标题
    title.textContent = `${product.name} - 技术规格`;
    
    // 构建规格内容
    const specHTML = `
        <div class="product-spec">
            <div class="spec-summary">
                <div class="spec-icon">
                    <i class="fas ${product.icon}"></i>
                </div>
                <div class="spec-info">
                    <h3>${product.name}</h3>
                    <p class="spec-slogan">${product.slogan}</p>
                </div>
            </div>
            
            <div class="spec-table-container">
                <table class="spec-table">
                    <tbody>
                        ${Object.entries(product.specs || {}).map(([key, value]) => `
                            <tr>
                                <th>${getSpecLabel(key)}</th>
                                <td>${value}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
            
            <div class="spec-notes">
                <h4><i class="fas fa-exclamation-circle"></i> 说明事项</h4>
                <ul>
                    <li>以上规格为标准配置，支持按需定制</li>
                    <li>性能指标基于标准测试环境测得</li>
                    <li>具体价格和配置请联系商务咨询</li>
                    <li>所有规格如有变更，恕不另行通知</li>
                </ul>
            </div>
            
            <div class="spec-actions">
                <button class="btn-secondary" onclick="downloadSpecSheet('${product.name}')">
                    <i class="fas fa-download"></i>
                    下载规格表
                </button>
                <button class="btn-primary" onclick="showConsultModal()">
                    <i class="fas fa-phone-alt"></i>
                    联系销售
                </button>
            </div>
        </div>
    `;
    
    content.innerHTML = specHTML;
    
    // 显示模态框
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // 添加关闭事件
    const closeBtn = document.getElementById('closeSpecModal');
    if (closeBtn) {
        closeBtn.onclick = function() {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        };
    }
    
    // 点击模态框背景关闭
    modal.onclick = function(e) {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    };
}

/**
 * 初始化对比模态框
 */
function initCompareModal() {
    const compareBtn = document.getElementById('compareBtn');
    const compareModal = document.getElementById('compareModal');
    const compareTableBody = document.querySelector('.compare-table tbody');
    
    if (!compareBtn || !compareModal || !compareTableBody) return;
    
    // 打开对比模态框
    compareBtn.addEventListener('click', function() {
        // 获取当前分类的产品
        const currentProducts = getCurrentProducts();
        const currentCategory = getCurrentCategory();
        
        if (currentProducts.length === 0) {
            alert('当前分类暂无产品数据');
            return;
        }
        
        // 生成对比表格
        generateCompareTable(currentProducts, currentCategory, compareTableBody);
        
        // 显示模态框
        compareModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    // 关闭按钮事件
    const closeCompareModal = document.getElementById('closeCompareModal');
    const closeCompareBtn = document.getElementById('closeCompare');
    
    if (closeCompareModal) {
        closeCompareModal.addEventListener('click', closeCompareModalHandler);
    }
    
    if (closeCompareBtn) {
        closeCompareBtn.addEventListener('click', closeCompareModalHandler);
    }
    
    // 下载对比表
    const downloadCompareBtn = document.getElementById('downloadCompare');
    if (downloadCompareBtn) {
        downloadCompareBtn.addEventListener('click', function() {
            downloadCompareSheet();
        });
    }
    
    // 点击背景关闭
    compareModal.addEventListener('click', function(e) {
        if (e.target === compareModal) {
            closeCompareModalHandler();
        }
    });
    
    function closeCompareModalHandler() {
        compareModal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

/**
 * 初始化详情模态框
 */
function initDetailModals() {
    const detailModal = document.getElementById('detailModal');
    const specModal = document.getElementById('specModal');
    
    // 全局关闭函数
    window.closeDetailModal = function() {
        if (detailModal) detailModal.classList.remove('active');
        document.body.style.overflow = '';
    };
    
    window.closeSpecModal = function() {
        if (specModal) specModal.classList.remove('active');
        document.body.style.overflow = '';
    };
}

/**
 * 显示咨询模态框
 */
function showConsultModal() {
    // 这里可以创建一个咨询表单模态框
    // 为了简化，我们先跳转到联系页面
    window.location.href = 'contact.html';
}
/**
 * 生成对比表格
 */
function generateCompareTable(products, category, tableBody) {
    if (!products.length || !tableBody) return;
    
    // 根据分类选择要对比的规格项
    const specKeys = getSpecKeysByCategory(category);
    
    // 清空表格内容
    tableBody.innerHTML = '';
    
    // 生成表格行
    specKeys.forEach(key => {
        const row = document.createElement('tr');
        
        // 规格名称单元格
        const nameCell = document.createElement('td');
        nameCell.textContent = getSpecLabel(key);
        nameCell.style.fontWeight = '600';
        nameCell.style.backgroundColor = 'rgba(26, 35, 126, 0.03)';
        row.appendChild(nameCell);
        
        // 每个产品的规格值单元格
        products.forEach(product => {
            const valueCell = document.createElement('td');
            const value = product.specs?.[key] || '-';
            valueCell.textContent = value;
            
            // 如果是SLA或性能指标，添加特殊样式
            if (key.includes('sla') || key.includes('accuracy') || key.includes('availability')) {
                valueCell.style.color = '#00b894';
                valueCell.style.fontWeight = '600';
            }
            
            row.appendChild(valueCell);
        });
        
        tableBody.appendChild(row);
    });
    
    // 更新表格标题（产品名称）
    updateTableHeaders(products);
}

/**
 * 根据分类获取规格键
 */
function getSpecKeysByCategory(category) {
    const specKeysMap = {
        cloud: ['processor', 'memory', 'storage', 'bandwidth', 'sla', 'deployment', 'scenario'],
        security: ['algorithm', 'keyManagement', 'compliance', 'performance', 'monitoring', 'scenario'],
        ai: ['frameworks', 'accuracy', 'speed', 'models', 'custom', 'scenario'],
        hybrid: ['bandwidth', 'latency', 'availability', 'encryption', 'locations', 'scenario']
    };
    
    return specKeysMap[category] || ['sla', 'deployment', 'scenario'];
}

/**
 * 更新表格标题（产品名称）
 */
function updateTableHeaders(products) {
    const tableHeaders = document.querySelectorAll('.compare-table th');
    
    if (tableHeaders.length < 2) return;
    
    // 第一个表头是"规格项"
    tableHeaders[0].textContent = '规格项';
    
    // 更新产品名称表头
    products.forEach((product, index) => {
        const headerIndex = index + 1;
        if (tableHeaders[headerIndex]) {
            tableHeaders[headerIndex].textContent = product.name;
            
            // 添加产品图标
            tableHeaders[headerIndex].innerHTML = `
                <div style="display: flex; align-items: center; gap: 8px;">
                    <i class="fas ${product.icon}" style="color: #1a237e;"></i>
                    ${product.name}
                </div>
            `;
        }
    });
    
    // 如果有空列，隐藏或删除
    for (let i = products.length + 1; i < tableHeaders.length; i++) {
        if (tableHeaders[i]) {
            tableHeaders[i].style.display = 'none';
        }
    }
    
    // 隐藏多余的表格单元格
    const tableRows = document.querySelectorAll('.compare-table tr');
    tableRows.forEach(row => {
        const cells = row.querySelectorAll('td');
        for (let i = products.length + 1; i < cells.length; i++) {
            cells[i].style.display = 'none';
        }
    });
}
/**
 * 下载规格表
 */
function downloadSpecSheet(productName) {
    alert(`正在下载 ${productName} 的技术规格表...\n（实际项目中这里会生成PDF文件）`);
    // 实际项目中这里可以调用后端API生成PDF
}

/**
 * 下载对比表
 */
function downloadCompareSheet() {
    alert('正在下载产品对比表...\n（实际项目中这里会生成对比表格文件）');
}

/**
 * 获取规格项标签
 */
function getSpecLabel(key) {
    const labels = {
        processor: '处理器',
        memory: '内存',
        storage: '存储',
        bandwidth: '带宽',
        sla: 'SLA保障',
        deployment: '部署时间',
        scenario: '适用场景',
        algorithm: '加密算法',
        keyManagement: '密钥管理',
        compliance: '合规认证',
        performance: '性能影响',
        monitoring: '监控能力',
        throughput: '吞吐量',
        rules: '规则库',
        detection: '检测能力',
        response: '响应时间',
        logging: '日志记录',
        retention: '日志保留',
        analysis: '分析能力',
        alerts: '告警功能',
        reports: '报告功能',
        frameworks: '支持框架',
        gpu: 'GPU支持',
        training: '训练能力',
        deployment: '部署方式',
        accuracy: '识别精度',
        speed: '处理速度',
        models: '模型库',
        custom: '定制能力',
        api: 'API接口',
        languages: '支持语言',
        customization: '定制化',
        realtime: '实时性',
        scale: '处理规模',
        availability: '可用性',
        encryption: '加密方式',
        locations: '节点分布',
        platforms: '支持平台',
        automation: '自动化',
        billing: '计费功能',
        integration: '集成能力',
        latency: '延迟',
        consistency: '一致性',
        recovery: '恢复能力'
    };
    
    return labels[key] || key;
}

/**
 * 获取适用场景（根据分类）
 */
function getScenariosByCategory(category) {
    const scenarios = {
        cloud: ['企业官网', '电商平台', '移动应用后端', '大数据分析', '容器化应用'],
        security: ['金融数据保护', '医疗信息保密', '政府数据安全', '企业核心数据', '合规审计'],
        ai: ['智能客服', '内容审核', '推荐系统', '预测分析', '图像识别'],
        hybrid: ['数据备份容灾', '应用迁移', '多云管理', '混合云架构', '边缘计算']
    };
    
    return scenarios[category] || ['通用场景'];
}

/**
 * 获取产品优势（根据分类）
 */
function getAdvantagesByCategory(category) {
    const advantages = {
        cloud: [
            { icon: 'fa-bolt', title: '高性能', desc: '采用最新硬件，提供卓越的计算性能' },
            { icon: 'fa-expand-arrows-alt', title: '弹性扩展', desc: '根据业务需求自动调整资源' },
            { icon: 'fa-shield-alt', title: '高可用', desc: '多可用区部署，自动故障转移' },
            { icon: 'fa-dollar-sign', title: '成本优化', desc: '按需付费，有效控制IT成本' }
        ],
        security: [
            { icon: 'fa-lock', title: '多重加密', desc: '传输和存储全程加密保护' },
            { icon: 'fa-eye', title: '实时监控', desc: '7×24小时安全监控和告警' },
            { icon: 'fa-file-contract', title: '合规认证', desc: '满足各类行业合规要求' },
            { icon: 'fa-robot', title: '智能防护', desc: 'AI驱动的威胁检测和防御' }
        ],
        ai: [
            { icon: 'fa-cogs', title: '易用性', desc: '拖拽式操作，降低AI使用门槛' },
            { icon: 'fa-rocket', title: '高性能', desc: 'GPU加速，大幅提升训练速度' },
            { icon: 'fa-chart-line', title: '可视化', desc: '全程可视化监控和分析' },
            { icon: 'fa-code', title: '开放生态', desc: '支持主流框架和开源工具' }
        ],
        hybrid: [
            { icon: 'fa-network-wired', title: '统一管理', desc: '单一控制台管理所有资源' },
            { icon: 'fa-sync-alt', title: '无缝迁移', desc: '支持应用和数据的平滑迁移' },
            { icon: 'fa-shield-alt', title: '安全可靠', desc: '端到端的安全连接和防护' },
            { icon: 'fa-balance-scale', title: '成本可控', desc: '统一的成本分析和优化' }
        ]
    };
    
    return advantages[category] || [];
}
/**
 * 获取当前激活的分类
 */
function getCurrentCategory() {
    const activeTab = document.querySelector('.category-tab.active');
    return activeTab ? activeTab.dataset.category : 'cloud';
}

/**
 * 获取当前分类的产品数据
 */
function getCurrentProducts() {
    const category = getCurrentCategory();
    return productData[category] || [];
}

// 全局导出函数
window.showProductDetail = showProductDetail;
window.showProductSpec = showProductSpec;
window.showConsultModal = showConsultModal;
window.downloadSpecSheet = downloadSpecSheet;