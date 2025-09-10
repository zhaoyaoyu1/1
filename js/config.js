/**
 * 智数未来数学培训网站 - 前端配置文件
 * 管理API地址和全局配置
 */

// 全局配置
window.APP_CONFIG = {
    // API基础URL  
    API_BASE_URL: 'http://localhost:3000/api',
    
    // 前端服务URL
    FRONTEND_URL: 'http://localhost:8080',
    
    // API端点配置
    API_ENDPOINTS: {
        // 学生相关
        STUDENTS: '/students',
        STUDENT_BY_ID: (id) => `/students/${id}`,
        
        // 成绩相关
        SCORES: '/scores',
        SCORE_BY_ID: (id) => `/scores/${id}`,
        
        // 报名相关
        REGISTRATION: '/registration',
        SIGNUP: '/signup',
        
        // 统计相关
        STATISTICS: '/statistics',
        STATISTICS_OVERVIEW: '/statistics/overview',
        STATISTICS_PERFORMANCE: '/statistics/performance',
        
        // 系统相关
        HEALTH: '/health',
        DOCS: '/docs'
    },
    
    // 请求配置
    REQUEST_CONFIG: {
        timeout: 10000, // 10秒超时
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

// API请求工具函数
window.API = {
    /**
     * 发送GET请求
     */
    get: async function(endpoint, params = {}) {
        const url = new URL(window.APP_CONFIG.API_BASE_URL + endpoint);
        Object.keys(params).forEach(key => url.searchParams.append(key, params[key]));
        
        try {
            const response = await fetch(url, {
                method: 'GET',
                headers: window.APP_CONFIG.REQUEST_CONFIG.headers,
                signal: AbortSignal.timeout(window.APP_CONFIG.REQUEST_CONFIG.timeout)
            });
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            
            return await response.json();
        } catch (error) {
            console.error('API GET请求失败:', error);
            throw error;
        }
    },
    
    /**
     * 发送POST请求
     */
    post: async function(endpoint, data = {}) {
        try {
            const response = await fetch(window.APP_CONFIG.API_BASE_URL + endpoint, {
                method: 'POST',
                headers: window.APP_CONFIG.REQUEST_CONFIG.headers,
                body: JSON.stringify(data),
                signal: AbortSignal.timeout(window.APP_CONFIG.REQUEST_CONFIG.timeout)
            });
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            
            return await response.json();
        } catch (error) {
            console.error('API POST请求失败:', error);
            throw error;
        }
    },
    
    /**
     * 发送PUT请求
     */
    put: async function(endpoint, data = {}) {
        try {
            const response = await fetch(window.APP_CONFIG.API_BASE_URL + endpoint, {
                method: 'PUT',
                headers: window.APP_CONFIG.REQUEST_CONFIG.headers,
                body: JSON.stringify(data),
                signal: AbortSignal.timeout(window.APP_CONFIG.REQUEST_CONFIG.timeout)
            });
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            
            return await response.json();
        } catch (error) {
            console.error('API PUT请求失败:', error);
            throw error;
        }
    },
    
    /**
     * 发送DELETE请求
     */
    delete: async function(endpoint) {
        try {
            const response = await fetch(window.APP_CONFIG.API_BASE_URL + endpoint, {
                method: 'DELETE',
                headers: window.APP_CONFIG.REQUEST_CONFIG.headers,
                signal: AbortSignal.timeout(window.APP_CONFIG.REQUEST_CONFIG.timeout)
            });
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            
            return await response.json();
        } catch (error) {
            console.error('API DELETE请求失败:', error);
            throw error;
        }
    },
    
    /**
     * 健康检查
     */
    healthCheck: async function() {
        return this.get(window.APP_CONFIG.API_ENDPOINTS.HEALTH);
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
        // 如果有Bootstrap Toast，使用它
        if (typeof bootstrap !== 'undefined' && bootstrap.Toast) {
            const toastElement = document.createElement('div');
            toastElement.className = `toast align-items-center text-white bg-${type === 'error' ? 'danger' : type} border-0`;
            toastElement.setAttribute('role', 'alert');
            toastElement.innerHTML = `
                <div class="d-flex">
                    <div class="toast-body">${message}</div>
                    <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
                </div>
            `;
            
            document.body.appendChild(toastElement);
            const toast = new bootstrap.Toast(toastElement);
            toast.show();
            
            // 自动移除
            setTimeout(() => {
                toastElement.remove();
            }, window.APP_CONFIG.UI_CONFIG.toastDuration + 500);
        } else {
            // 降级到alert
            alert(message);
        }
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

console.log('智数未来数学培训系统配置加载完成');
console.log('API地址:', window.APP_CONFIG.API_BASE_URL);