/**
 * 学员展示页面 - JavaScript功能
 * 包含筛选、搜索和动画效果
 */

document.addEventListener('DOMContentLoaded', function() {
    // 先加载学生数据，然后初始化功能
    loadStudentsData().then(() => {
        initStudentFilters();
        initStudentSearch();
        initStudentAnimations();
    });
});

/**
 * 初始化学员筛选功能
 */
function initStudentFilters() {
    const filterButtons = document.querySelectorAll('.filter-tabs .btn');
    const studentItems = document.querySelectorAll('.student-item');
    const noResults = document.getElementById('noResults');
    
    if (filterButtons.length === 0) return;
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 更新按钮状态
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // 获取筛选条件
            const filter = this.dataset.filter;
            
            // 执行筛选
            filterStudents(filter, studentItems, noResults);
        });
    });
}

/**
 * 初始化学员搜索功能
 */
function initStudentSearch() {
    const searchInput = document.getElementById('studentSearch');
    const studentItems = document.querySelectorAll('.student-item');
    const noResults = document.getElementById('noResults');
    
    if (!searchInput) return;
    
    // 使用防抖优化搜索性能
    const debouncedSearch = MathTraining.utils.debounce((searchTerm) => {
        searchStudents(searchTerm, studentItems, noResults);
    }, 300);
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.trim().toLowerCase();
        debouncedSearch(searchTerm);
    });
    
    // 添加搜索图标和清除按钮
    enhanceSearchInput(searchInput);
}

/**
 * 筛选学员
 */
function filterStudents(filter, studentItems, noResults) {
    let visibleCount = 0;
    
    studentItems.forEach((item, index) => {
        const categories = item.dataset.category ? item.dataset.category.split(' ') : [];
        const shouldShow = filter === 'all' || categories.includes(filter);
        
        if (shouldShow) {
            showStudentItem(item, index * 100); // 延迟显示动画
            visibleCount++;
        } else {
            hideStudentItem(item);
        }
    });
    
    // 显示/隐藏"没有结果"提示
    toggleNoResults(noResults, visibleCount === 0);
    
    // 滚动到筛选区域
    const filterSection = document.querySelector('.filter-section');
    if (filterSection) {
        MathTraining.utils.scrollToElement(filterSection, 20);
    }
}

/**
 * 搜索学员
 */
function searchStudents(searchTerm, studentItems, noResults) {
    let visibleCount = 0;
    
    studentItems.forEach((item, index) => {
        const studentName = item.dataset.name ? item.dataset.name.toLowerCase() : '';
        const shouldShow = searchTerm === '' || studentName.includes(searchTerm);
        
        if (shouldShow) {
            showStudentItem(item, index * 50);
            visibleCount++;
        } else {
            hideStudentItem(item);
        }
    });
    
    toggleNoResults(noResults, visibleCount === 0);
}

/**
 * 显示学员卡片
 */
function showStudentItem(item, delay = 0) {
    item.style.display = 'block';
    
    setTimeout(() => {
        item.style.opacity = '1';
        item.style.transform = 'translateY(0) scale(1)';
    }, delay);
}

/**
 * 隐藏学员卡片
 */
function hideStudentItem(item) {
    item.style.opacity = '0';
    item.style.transform = 'translateY(20px) scale(0.95)';
    
    setTimeout(() => {
        item.style.display = 'none';
    }, 300);
}

/**
 * 显示/隐藏无结果提示
 */
function toggleNoResults(noResults, show) {
    if (!noResults) return;
    
    if (show) {
        noResults.style.display = 'block';
        setTimeout(() => {
            noResults.style.opacity = '1';
            noResults.style.transform = 'translateY(0)';
        }, 100);
    } else {
        noResults.style.opacity = '0';
        noResults.style.transform = 'translateY(-20px)';
        setTimeout(() => {
            noResults.style.display = 'none';
        }, 300);
    }
}

/**
 * 增强搜索输入框
 */
function enhanceSearchInput(searchInput) {
    const container = searchInput.parentNode;
    container.style.position = 'relative';
    
    // 添加搜索图标
    const searchIcon = document.createElement('i');
    searchIcon.className = 'bi bi-search position-absolute';
    searchIcon.style.cssText = `
        right: 15px;
        top: 50%;
        transform: translateY(-50%);
        color: #6B7280;
        pointer-events: none;
        z-index: 10;
    `;
    
    // 添加清除按钮
    const clearButton = document.createElement('button');
    clearButton.innerHTML = '<i class="bi bi-x"></i>';
    clearButton.className = 'btn btn-sm position-absolute';
    clearButton.style.cssText = `
        right: 45px;
        top: 50%;
        transform: translateY(-50%);
        border: none;
        background: transparent;
        color: #6B7280;
        padding: 0;
        width: 20px;
        height: 20px;
        display: none;
        z-index: 10;
    `;
    clearButton.setAttribute('type', 'button');
    clearButton.setAttribute('aria-label', '清除搜索');
    
    container.appendChild(searchIcon);
    container.appendChild(clearButton);
    
    // 搜索框输入事件
    searchInput.addEventListener('input', function() {
        if (this.value.trim()) {
            clearButton.style.display = 'block';
            searchIcon.style.display = 'none';
        } else {
            clearButton.style.display = 'none';
            searchIcon.style.display = 'block';
        }
    });
    
    // 清除按钮点击事件
    clearButton.addEventListener('click', function() {
        searchInput.value = '';
        searchInput.dispatchEvent(new Event('input'));
        clearButton.style.display = 'none';
        searchIcon.style.display = 'block';
        searchInput.focus();
    });
    
    // 调整输入框内边距
    searchInput.style.paddingRight = '75px';
}

/**
 * 初始化学员卡片动画
 */
function initStudentAnimations() {
    const studentCards = document.querySelectorAll('.student-card-detailed');
    
    if (studentCards.length === 0) return;
    
    // 初始化卡片样式
    studentCards.forEach(card => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0) scale(1)';
        card.style.transition = 'all 0.3s ease';
    });
    
    // 卡片悬停效果增强
    studentCards.forEach(card => {
        const avatar = card.querySelector('.student-avatar');
        const achievementTags = card.querySelectorAll('.achievement-tag');
        
        card.addEventListener('mouseenter', function() {
            // 头像缩放效果
            if (avatar) {
                avatar.style.transform = 'scale(1.1) rotate(5deg)';
                avatar.style.transition = 'transform 0.3s ease';
            }
            
            // 成就标签动画
            achievementTags.forEach((tag, index) => {
                setTimeout(() => {
                    tag.style.transform = 'scale(1.05)';
                    tag.style.transition = 'transform 0.2s ease';
                }, index * 50);
            });
        });
        
        card.addEventListener('mouseleave', function() {
            if (avatar) {
                avatar.style.transform = 'scale(1) rotate(0deg)';
            }
            
            achievementTags.forEach(tag => {
                tag.style.transform = 'scale(1)';
            });
        });
    });
    
    // 分数圆圈动画
    initScoreCircleAnimations();
}

/**
 * 初始化分数圆圈动画
 */
function initScoreCircleAnimations() {
    const scoreCircles = document.querySelectorAll('.score-circle');
    
    if (scoreCircles.length === 0) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const circle = entry.target;
                const score = parseInt(circle.textContent);
                
                // 添加数字跳动动画
                circle.style.transform = 'scale(0.8)';
                circle.style.transition = 'transform 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
                
                setTimeout(() => {
                    circle.style.transform = 'scale(1)';
                }, 100);
                
                // 数字计数动画
                animateScore(circle, score);
                
                observer.unobserve(circle);
            }
        });
    }, {
        threshold: 0.5
    });
    
    scoreCircles.forEach(circle => observer.observe(circle));
}

/**
 * 分数动画
 */
function animateScore(element, targetScore) {
    const duration = 1000;
    const startTime = performance.now();
    const startScore = 0;
    
    function updateScore(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // 使用缓动函数
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentScore = Math.floor(startScore + (targetScore - startScore) * easeOut);
        
        element.textContent = currentScore;
        
        if (progress < 1) {
            requestAnimationFrame(updateScore);
        } else {
            element.textContent = targetScore;
        }
    }
    
    requestAnimationFrame(updateScore);
}

/**
 * 学员统计数据
 */
function getStudentStatistics() {
    const studentItems = document.querySelectorAll('.student-item');
    const stats = {
        total: studentItems.length,
        middleSchool: 0,
        highSchool: 0,
        excellent: 0,
        avgImprovement: 0,
        totalImprovement: 0
    };
    
    studentItems.forEach(item => {
        const categories = item.dataset.category ? item.dataset.category.split(' ') : [];
        
        if (categories.includes('middle-school')) stats.middleSchool++;
        if (categories.includes('high-school')) stats.highSchool++;
        if (categories.includes('excellent')) stats.excellent++;
        
        // 计算平均提分（从improvement badge中提取）
        const improvementBadge = item.querySelector('.improvement-badge');
        if (improvementBadge) {
            const improvementText = improvementBadge.textContent;
            const improvementMatch = improvementText.match(/(\d+)分/);
            if (improvementMatch) {
                const improvement = parseInt(improvementMatch[1]);
                stats.totalImprovement += improvement;
            }
        }
    });
    
    if (stats.total > 0) {
        stats.avgImprovement = Math.round(stats.totalImprovement / stats.total);
    }
    
    return stats;
}

/**
 * 显示统计信息（调试用）
 */
function showStatistics() {
    const stats = getStudentStatistics();
    console.log('学员统计数据:', stats);
}

/**
 * 加载学生数据
 */
async function loadStudentsData() {
    const container = document.getElementById('studentsContainer');
    if (!container) return;
    
    // 显示加载状态
    showLoadingState(container);
    
    try {
        // 调用API获取学生数据
        const response = await API.get(APP_CONFIG.API_ENDPOINTS.STUDENTS, {
            page: 1,
            limit: 50,
            status: 'active'
        });
        
        if (response.success && response.data) {
            // 渲染学生卡片
            renderStudentCards(response.data, container);
        } else {
            throw new Error('获取学生数据失败');
        }
        
    } catch (error) {
        console.error('加载学生数据失败:', error);
        showErrorState(container, error.message);
    }
}

/**
 * 渲染学生卡片
 */
function renderStudentCards(students, container) {
    // 清空容器
    container.innerHTML = '';
    
    if (!students || students.length === 0) {
        showEmptyState(container);
        return;
    }
    
    students.forEach(student => {
        const cardHtml = createStudentCard(student);
        container.insertAdjacentHTML('beforeend', cardHtml);
    });
    
    // 添加淡入动画
    setTimeout(() => {
        const cards = container.querySelectorAll('.student-item');
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }, 100);
}

/**
 * 创建学生卡片HTML
 */
function createStudentCard(student) {
    const improvement = (student.target_score || student.current_score) - (student.current_score || 0);
    const improvementText = improvement > 0 ? `提升${improvement}分` : '';
    
    const categories = [];
    if (student.grade && student.grade.includes('初')) categories.push('middle-school');
    if (student.grade && student.grade.includes('高')) categories.push('high-school');
    if (improvement >= 30) categories.push('excellent');
    
    return `
        <div class="col-lg-4 col-md-6 student-item" 
             data-category="${categories.join(' ')}" 
             data-name="${student.name || ''}"
             style="opacity: 0; transform: translateY(30px); transition: all 0.6s ease;">
            <div class="student-card-detailed bg-white rounded-3 shadow-sm h-100 overflow-hidden">
                <div class="card-header bg-primary text-white p-3">
                    <div class="d-flex align-items-center">
                        <div class="student-avatar bg-white text-primary me-3">
                            <i class="bi bi-person-fill"></i>
                        </div>
                        <div>
                            <h5 class="mb-1">${student.name || '学员'}</h5>
                            <small class="opacity-75">${student.grade || ''} · ${student.school || '某某中学'}</small>
                        </div>
                    </div>
                </div>
                <div class="card-body p-4">
                    <div class="score-comparison mb-3">
                        <div class="row text-center">
                            <div class="col-6">
                                <div class="score-before">
                                    <div class="score-circle bg-light text-dark">${student.current_score || 0}</div>
                                    <small class="text-muted">培训前</small>
                                </div>
                            </div>
                            <div class="col-6">
                                <div class="score-after">
                                    <div class="score-circle bg-success text-white">${student.target_score || student.current_score || 0}</div>
                                    <small class="text-muted">培训后</small>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    ${improvementText ? `
                    <div class="improvement-badge bg-success text-white mb-3">
                        <i class="bi bi-arrow-up me-1"></i>${improvementText}
                    </div>
                    ` : ''}
                    
                    <div class="student-details">
                        <p class="text-muted mb-2">
                            <i class="bi bi-calendar-check me-1"></i>
                            学习时长: ${student.learning_time || '3个月'}
                        </p>
                        <p class="text-muted mb-3">
                            <i class="bi bi-clock me-1"></i>
                            上课时间: ${student.preferred_time || '周末'}
                        </p>
                    </div>
                    
                    ${student.weakness && student.weakness.length > 0 ? `
                    <div class="achievement-tags">
                        ${student.weakness.slice(0, 3).map(w => 
                            `<span class="achievement-tag">${w}</span>`
                        ).join('')}
                    </div>
                    ` : ''}
                    
                    <div class="text-center mt-3">
                        <button class="btn btn-outline-primary btn-sm" onclick="showStudentDetail(${student.id})">
                            查看详情
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

/**
 * 显示加载状态
 */
function showLoadingState(container) {
    container.innerHTML = `
        <div class="col-12 text-center py-5">
            <div class="spinner-border text-primary me-3" role="status">
                <span class="visually-hidden">加载中...</span>
            </div>
            <div class="mt-3">
                <h5 class="text-muted">正在加载学员数据...</h5>
                <p class="small text-muted">请稍候片刻</p>
            </div>
        </div>
    `;
}

/**
 * 显示错误状态
 */
function showErrorState(container, message) {
    container.innerHTML = `
        <div class="col-12 text-center py-5">
            <div class="text-danger mb-3">
                <i class="bi bi-exclamation-triangle" style="font-size: 3rem;"></i>
            </div>
            <h5 class="text-muted mb-3">数据加载失败</h5>
            <p class="text-muted mb-4">${message}</p>
            <button class="btn btn-primary" onclick="location.reload()">
                <i class="bi bi-arrow-clockwise me-1"></i>
                重新加载
            </button>
        </div>
    `;
}

/**
 * 显示空状态
 */
function showEmptyState(container) {
    container.innerHTML = `
        <div class="col-12 text-center py-5">
            <div class="text-muted mb-3">
                <i class="bi bi-people" style="font-size: 3rem;"></i>
            </div>
            <h5 class="text-muted mb-3">暂无学员数据</h5>
            <p class="text-muted">请稍后再试或联系管理员</p>
        </div>
    `;
}

/**
 * 显示学员详情
 */
async function showStudentDetail(studentId) {
    try {
        const response = await API.get(APP_CONFIG.API_ENDPOINTS.STUDENT_BY_ID(studentId));
        
        if (response.success && response.data) {
            // 显示详情模态框
            showStudentDetailModal(response.data);
        } else {
            UTILS.showError('获取学员详情失败');
        }
    } catch (error) {
        console.error('获取学员详情失败:', error);
        UTILS.showError('网络连接失败，请稍后重试');
    }
}

/**
 * 显示学员详情模态框
 */
function showStudentDetailModal(student) {
    // 创建或更新详情模态框
    let modal = document.getElementById('studentDetailModal');
    if (!modal) {
        modal = createStudentDetailModal();
        document.body.appendChild(modal);
    }
    
    // 更新模态框内容
    updateStudentDetailModal(modal, student);
    
    // 显示模态框
    const bsModal = new bootstrap.Modal(modal);
    bsModal.show();
}

/**
 * 创建学员详情模态框
 */
function createStudentDetailModal() {
    const modalHtml = `
        <div class="modal fade" id="studentDetailModal" tabindex="-1">
            <div class="modal-dialog modal-lg modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">学员详情</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body" id="studentDetailContent">
                        <!-- 动态内容 -->
                    </div>
                </div>
            </div>
        </div>
    `;
    
    const div = document.createElement('div');
    div.innerHTML = modalHtml;
    return div.firstElementChild;
}

/**
 * 更新学员详情模态框内容
 */
function updateStudentDetailModal(modal, student) {
    const content = modal.querySelector('#studentDetailContent');
    const improvement = (student.target_score || student.current_score) - (student.current_score || 0);
    
    content.innerHTML = `
        <div class="row">
            <div class="col-md-4 text-center mb-4">
                <div class="student-avatar-large bg-primary text-white mx-auto mb-3">
                    <i class="bi bi-person-fill"></i>
                </div>
                <h5>${student.name || '学员'}</h5>
                <p class="text-muted">${student.grade || ''} · ${student.school || '某某中学'}</p>
            </div>
            <div class="col-md-8">
                <div class="student-info">
                    <div class="row mb-3">
                        <div class="col-sm-6">
                            <strong>年龄:</strong> ${student.age || '未填写'}岁
                        </div>
                        <div class="col-sm-6">
                            <strong>性别:</strong> ${student.gender || '未填写'}
                        </div>
                    </div>
                    <div class="row mb-3">
                        <div class="col-sm-6">
                            <strong>当前成绩:</strong> ${student.current_score || 0}分
                        </div>
                        <div class="col-sm-6">
                            <strong>目标成绩:</strong> ${student.target_score || student.current_score || 0}分
                        </div>
                    </div>
                    ${improvement > 0 ? `
                    <div class="alert alert-success">
                        <i class="bi bi-arrow-up me-1"></i>
                        预期提升 <strong>${improvement}分</strong>
                    </div>
                    ` : ''}
                    
                    ${student.weakness && student.weakness.length > 0 ? `
                    <div class="mb-3">
                        <strong>薄弱知识点:</strong>
                        <div class="mt-2">
                            ${student.weakness.map(w => 
                                `<span class="badge bg-light text-dark me-1 mb-1">${w}</span>`
                            ).join('')}
                        </div>
                    </div>
                    ` : ''}
                    
                    <div class="row mb-3">
                        <div class="col-sm-6">
                            <strong>学习时长:</strong> ${student.learning_time || '未填写'}
                        </div>
                        <div class="col-sm-6">
                            <strong>上课时间:</strong> ${student.preferred_time || '未填写'}
                        </div>
                    </div>
                    
                    ${student.additional_info ? `
                    <div class="mb-3">
                        <strong>其他信息:</strong>
                        <p class="text-muted mt-1">${student.additional_info}</p>
                    </div>
                    ` : ''}
                </div>
            </div>
        </div>
    `;
}

// 导出函数供外部使用
window.StudentsPage = {
    loadStudentsData,
    filterStudents,
    searchStudents,
    getStudentStatistics,
    showStatistics,
    showStudentDetail
};