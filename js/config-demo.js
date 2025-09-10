/**
 * Netlify演示版配置 - 智数未来数学培训网站
 * 包含模拟数据和API，无需后端服务器
 */

// 全局配置
window.APP_CONFIG = {
    // 演示模式标识
    DEMO_MODE: true,
    API_BASE_URL: '/api/demo',
    FRONTEND_URL: window.location.origin,
    
    // API端点配置
    API_ENDPOINTS: {
        STUDENTS: '/students',
        STUDENT_BY_ID: (id) => `/students/${id}`,
        SCORES: '/scores',
        SCORE_BY_ID: (id) => `/scores/${id}`,
        REGISTRATION: '/registration',
        SIGNUP: '/signup',
        STATISTICS: '/statistics',
        STATISTICS_OVERVIEW: '/statistics/overview',
        STATISTICS_PERFORMANCE: '/statistics/performance',
        HEALTH: '/health',
        DOCS: '/docs'
    },
    
    // 请求配置
    REQUEST_CONFIG: {
        timeout: 10000,
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    },
    
    // 分页配置
    PAGINATION: {
        defaultPageSize: 10,
        maxPageSize: 100
    },
    
    // UI配置
    UI_CONFIG: {
        animationSpeed: 300,
        toastDuration: 3000,
        loadingDelay: 200
    }
};

// 模拟数据库
const DEMO_DATA = {
    students: [
        {
            id: 1,
            name: '张同学',
            grade: '高二',
            initialScore: 85,
            currentScore: 126,
            improvement: 41,
            trainingDuration: 6,
            enrollmentDate: '2024-03-01',
            status: 'active',
            phone: '138****1234',
            parentName: '张女士',
            testimonial: '孩子在智数未来学习半年了，成绩提升很明显，对数学重新有了信心！'
        },
        {
            id: 2,
            name: '李同学',
            grade: '初三',
            initialScore: 72,
            currentScore: 118,
            improvement: 46,
            trainingDuration: 8,
            enrollmentDate: '2024-01-15',
            status: 'active',
            phone: '139****5678',
            parentName: '李先生',
            testimonial: '老师很专业，孩子的数学基础打得很扎实，中考很有信心了。'
        },
        {
            id: 3,
            name: '王同学',
            grade: '高一',
            initialScore: 90,
            currentScore: 135,
            improvement: 45,
            trainingDuration: 5,
            enrollmentDate: '2024-04-10',
            status: 'active',
            phone: '137****9012',
            parentName: '王女士',
            testimonial: '从中等成绩到班级前三，智数未来真的很棒！'
        },
        {
            id: 4,
            name: '刘同学',
            grade: '高三',
            initialScore: 95,
            currentScore: 142,
            improvement: 47,
            trainingDuration: 4,
            enrollmentDate: '2024-05-20',
            status: 'active',
            phone: '136****3456',
            parentName: '刘先生',
            testimonial: '高考冲刺阶段提升了47分，考上了理想的大学！'
        },
        {
            id: 5,
            name: '陈同学',
            grade: '初二',
            initialScore: 68,
            currentScore: 112,
            improvement: 44,
            trainingDuration: 7,
            enrollmentDate: '2024-02-01',
            status: 'active',
            phone: '135****7890',
            parentName: '陈女士',
            testimonial: '从不及格到优秀，孩子和我们都很满意这个结果。'
        },
        {
            id: 6,
            name: '杨同学',
            grade: '高二',
            initialScore: 78,
            currentScore: 125,
            improvement: 47,
            trainingDuration: 6,
            enrollmentDate: '2024-03-15',
            status: 'active',
            phone: '134****2345',
            parentName: '杨先生',
            testimonial: '老师针对性很强，孩子的薄弱环节都得到了很好的提升。'
        }
    ],
    
    statistics: {
        totalStudents: 35,
        averageImprovement: 42.5,
        successRate: 0.89,
        satisfaction: 0.96,
        monthlyData: [
            { month: '2024-01', students: 28, avgScore: 38.5 },
            { month: '2024-02', students: 30, avgScore: 40.2 },
            { month: '2024-03', students: 32, avgScore: 41.8 },
            { month: '2024-04', students: 34, avgScore: 43.1 },
            { month: '2024-05', students: 35, avgScore: 42.5 }
        ],
        gradeDistribution: [
            { grade: '初中', students: 15, avgImprovement: 41.2 },
            { grade: '高中', students: 20, avgImprovement: 43.5 }
        ],
        improvementDistribution: [
            { range: '20-30分', count: 5, percentage: 14 },
            { range: '31-40分', count: 12, percentage: 34 },
            { range: '41-50分', count: 13, percentage: 37 },
            { range: '50分以上', count: 5, percentage: 14 }
        ]
    }
};

// 演示模式API实现
window.API = {
    /**
     * 模拟GET请求
     */
    get: async function(endpoint, params = {}) {
        console.log('📡 演示模式 API GET:', endpoint, params);
        
        // 模拟网络延迟
        await new Promise(resolve => setTimeout(resolve, Math.random() * 1000 + 500));
        
        try {
            if (endpoint.includes('/students')) {
                if (endpoint.includes('/students/')) {
                    // 获取单个学员
                    const id = parseInt(endpoint.split('/students/')[1]);
                    const student = DEMO_DATA.students.find(s => s.id === id);
                    return { success: true, data: student || null };
                } else {
                    // 获取学员列表
                    let students = [...DEMO_DATA.students];
                    
                    // 应用筛选
                    if (params.grade) {
                        students = students.filter(s => s.grade.includes(params.grade));
                    }
                    if (params.status) {
                        students = students.filter(s => s.status === params.status);
                    }
                    if (params.search) {
                        students = students.filter(s => 
                            s.name.includes(params.search) || 
                            s.grade.includes(params.search)
                        );
                    }
                    
                    // 应用分页
                    const page = parseInt(params.page) || 1;
                    const limit = parseInt(params.limit) || 10;
                    const start = (page - 1) * limit;
                    const end = start + limit;
                    
                    return {
                        success: true,
                        data: students.slice(start, end),
                        pagination: {
                            page,
                            limit,
                            total: students.length,
                            pages: Math.ceil(students.length / limit)
                        }
                    };
                }
            }
            
            if (endpoint.includes('/statistics')) {
                if (endpoint.includes('/performance')) {
                    return {
                        success: true,
                        data: {
                            ...DEMO_DATA.statistics,
                            charts: {
                                trend: DEMO_DATA.statistics.monthlyData,
                                distribution: DEMO_DATA.statistics.improvementDistribution,
                                grades: DEMO_DATA.statistics.gradeDistribution
                            }
                        }
                    };
                } else {
                    return { success: true, data: DEMO_DATA.statistics };
                }
            }
            
            if (endpoint.includes('/health')) {
                return {
                    status: 'ok (演示模式)',
                    timestamp: new Date().toISOString(),
                    database: 'connected (模拟数据)',
                    uptime: Math.floor(Math.random() * 86400),
                    version: '1.0.0-demo'
                };
            }
            
            return { success: true, data: {} };
            
        } catch (error) {
            console.error('演示模式 API 错误:', error);
            return { success: false, error: error.message };
        }
    },

    /**
     * 模拟POST请求
     */
    post: async function(endpoint, data = {}) {
        console.log('📡 演示模式 API POST:', endpoint, data);
        
        // 模拟网络延迟
        await new Promise(resolve => setTimeout(resolve, Math.random() * 1500 + 1000));
        
        try {
            if (endpoint.includes('/signup')) {
                // 模拟报名提交
                const registration = {
                    id: Date.now(),
                    ...data,
                    status: 'submitted',
                    createdAt: new Date().toISOString(),
                    message: '感谢您的报名！我们的教务老师将在24小时内联系您安排免费试听课程。'
                };
                
                return {
                    success: true,
                    message: '报名提交成功（演示模式）',
                    data: registration
                };
            }
            
            return { success: true, data: { id: Date.now() } };
            
        } catch (error) {
            console.error('演示模式 API 错误:', error);
            return { success: false, error: error.message };
        }
    },

    /**
     * 模拟PUT请求
     */
    put: async function(endpoint, data = {}) {
        console.log('📡 演示模式 API PUT:', endpoint, data);
        await new Promise(resolve => setTimeout(resolve, 800));
        return { success: true, data: { ...data, updated: true } };
    },

    /**
     * 模拟DELETE请求
     */
    delete: async function(endpoint) {
        console.log('📡 演示模式 API DELETE:', endpoint);
        await new Promise(resolve => setTimeout(resolve, 600));
        return { success: true, message: '删除成功（演示模式）' };
    },

    /**
     * 健康检查
     */
    healthCheck: async function() {
        return this.get('/health');
    }
};

// 工具函数
window.UTILS = {
    /**
     * 显示成功消息
     */
    showSuccess: function(message) {
        this.showToast(message, 'success');
    },
    
    /**
     * 显示错误消息
     */
    showError: function(message) {
        this.showToast(message, 'error');
    },
    
    /**
     * 显示警告消息
     */
    showWarning: function(message) {
        this.showToast(message, 'warning');
    },
    
    /**
     * 显示Toast消息
     */
    showToast: function(message, type = 'info') {
        // 创建toast元素
        const toast = document.createElement('div');
        toast.className = `toast align-items-center text-white bg-${type === 'error' ? 'danger' : type === 'success' ? 'success' : type === 'warning' ? 'warning' : 'primary'} border-0`;
        toast.setAttribute('role', 'alert');
        toast.style.position = 'fixed';
        toast.style.top = '20px';
        toast.style.right = '20px';
        toast.style.zIndex = '9999';
        
        toast.innerHTML = `
            <div class="d-flex">
                <div class="toast-body">${message}</div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" onclick="this.parentElement.parentElement.remove()"></button>
            </div>
        `;
        
        document.body.appendChild(toast);
        
        // 自动移除
        setTimeout(() => {
            if (toast.parentElement) {
                toast.remove();
            }
        }, window.APP_CONFIG.UI_CONFIG.toastDuration);
    },
    
    /**
     * 格式化日期
     */
    formatDate: function(date, format = 'YYYY-MM-DD') {
        if (!date) return '';
        const d = new Date(date);
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        
        switch (format) {
            case 'YYYY-MM-DD':
                return `${year}-${month}-${day}`;
            case 'MM/DD/YYYY':
                return `${month}/${day}/${year}`;
            case 'DD/MM/YYYY':
                return `${day}/${month}/${year}`;
            default:
                return d.toLocaleDateString();
        }
    },
    
    /**
     * 防抖函数
     */
    debounce: function(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },
    
    /**
     * 节流函数
     */
    throttle: function(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
};

console.log('🎉 智数未来数学培训系统配置加载完成 (Netlify演示模式)');
console.log('📊 演示数据包含:', Object.keys(DEMO_DATA));
console.log('🌐 API地址:', window.APP_CONFIG.API_BASE_URL);