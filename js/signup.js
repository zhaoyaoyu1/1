/**
 * 报名页面 - JavaScript功能
 * 包含表单验证、提交处理和用户体验优化
 */

document.addEventListener('DOMContentLoaded', function() {
    initSignupForm();
    initFormEnhancements();
    initProgressTracking();
});

/**
 * 初始化报名表单
 */
function initSignupForm() {
    const form = document.getElementById('signupForm');
    if (!form) return;
    
    // 表单提交事件
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            submitForm(this);
        }
    });
    
    // 实时验证
    initRealTimeValidation(form);
    
    // 表单重置事件
    form.addEventListener('reset', function() {
        resetFormValidation();
    });
}

/**
 * 初始化实时验证
 */
function initRealTimeValidation(form) {
    const inputs = form.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
        // 失焦验证
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        // 输入验证（仅针对特定字段）
        if (input.type === 'tel' || input.type === 'number') {
            input.addEventListener('input', MathTraining.utils.debounce(function() {
                validateField(this);
            }, 500));
        }
    });
    
    // 特殊处理复选框组
    const weaknessCheckboxes = form.querySelectorAll('input[name="weakness"]');
    weaknessCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            validateWeaknessSelection();
        });
    });
}

/**
 * 验证整个表单
 */
function validateForm() {
    const form = document.getElementById('signupForm');
    const formData = new FormData(form);
    let isValid = true;
    
    // 基本字段验证
    const requiredFields = [
        'studentName',
        'gender', 
        'age',
        'phone',
        'grade',
        'currentScore',
        'targetScore',
        'learningTime',
        'preferredTime',
        'agreement'
    ];
    
    requiredFields.forEach(fieldName => {
        const field = form.querySelector(`[name="${fieldName}"]`);
        if (!validateField(field)) {
            isValid = false;
        }
    });
    
    // 验证薄弱知识点选择
    if (!validateWeaknessSelection()) {
        isValid = false;
    }
    
    // 验证目标分数合理性
    if (!validateScoreLogic()) {
        isValid = false;
    }
    
    return isValid;
}

/**
 * 验证单个字段
 */
function validateField(field) {
    if (!field) return true;
    
    const value = field.value.trim();
    const fieldName = field.name;
    let isValid = true;
    let errorMessage = '';
    
    // 清除之前的错误状态
    clearFieldError(field);
    
    // 根据字段类型进行验证
    switch (fieldName) {
        case 'studentName':
            isValid = value.length >= 2 && value.length <= 20;
            errorMessage = '学员姓名长度应在2-20个字符之间';
            break;
            
        case 'gender':
        case 'grade':
        case 'learningTime':
        case 'preferredTime':
            isValid = value !== '';
            errorMessage = '请选择此项';
            break;
            
        case 'age':
            const age = parseInt(value);
            isValid = age >= 10 && age <= 20;
            errorMessage = '年龄应在10-20岁之间';
            break;
            
        case 'phone':
            isValid = /^1[3-9]\d{9}$/.test(value);
            errorMessage = '请输入正确的手机号码';
            break;
            
        case 'currentScore':
        case 'targetScore':
            const score = parseInt(value);
            isValid = score >= 0 && score <= 150;
            errorMessage = '分数应在0-150分之间';
            break;
            
        case 'agreement':
            isValid = field.checked;
            errorMessage = '请勾选同意服务协议';
            break;
    }
    
    // 如果字段是必填的但为空
    if (field.hasAttribute('required') && !value && fieldName !== 'agreement') {
        isValid = false;
        errorMessage = '此项为必填项';
    }
    
    // 显示错误信息
    if (!isValid) {
        showFieldError(field, errorMessage);
    }
    
    return isValid;
}

/**
 * 验证薄弱知识点选择
 */
function validateWeaknessSelection() {
    const checkboxes = document.querySelectorAll('input[name="weakness"]');
    const checkedBoxes = Array.from(checkboxes).filter(cb => cb.checked);
    const errorElement = document.querySelector('.weakness-error');
    
    if (checkedBoxes.length === 0) {
        if (errorElement) {
            errorElement.classList.add('show');
        }
        return false;
    } else {
        if (errorElement) {
            errorElement.classList.remove('show');
        }
        return true;
    }
}

/**
 * 验证分数逻辑性
 */
function validateScoreLogic() {
    const currentScore = parseInt(document.getElementById('currentScore').value);
    const targetScore = parseInt(document.getElementById('targetScore').value);
    
    if (currentScore && targetScore) {
        if (targetScore <= currentScore) {
            showFieldError(document.getElementById('targetScore'), '目标分数应高于当前成绩');
            return false;
        }
        
        if (targetScore - currentScore > 80) {
            showFieldError(document.getElementById('targetScore'), '目标提升幅度过大，建议设定更合理的目标');
            return false;
        }
    }
    
    return true;
}

/**
 * 显示字段错误
 */
function showFieldError(field, message) {
    field.classList.add('is-invalid');
    
    let errorElement = field.parentNode.querySelector('.invalid-feedback');
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

/**
 * 清除字段错误
 */
function clearFieldError(field) {
    field.classList.remove('is-invalid');
    
    const errorElement = field.parentNode.querySelector('.invalid-feedback');
    if (errorElement) {
        errorElement.style.display = 'none';
    }
}

/**
 * 重置表单验证状态
 */
function resetFormValidation() {
    const form = document.getElementById('signupForm');
    const fields = form.querySelectorAll('.is-invalid');
    const errorElements = form.querySelectorAll('.invalid-feedback');
    const weaknessError = form.querySelector('.weakness-error');
    
    fields.forEach(field => field.classList.remove('is-invalid'));
    errorElements.forEach(el => el.style.display = 'none');
    if (weaknessError) weaknessError.classList.remove('show');
    
    // 重置进度跟踪
    updateFormProgress();
}

/**
 * 提交表单
 */
async function submitForm(form) {
    const formData = new FormData(form);
    const submitButton = form.querySelector('button[type="submit"]');
    
    // 显示提交状态
    showSubmitProgress(submitButton);
    
    // 收集表单数据
    const data = collectFormData(formData);
    
    try {
        // 发送API请求
        const response = await API.post(APP_CONFIG.API_ENDPOINTS.SIGNUP, data);
        
        if (response.success) {
            // 提交成功
            hideSubmitProgress(submitButton);
            showSuccessModal(data, response.data);
            
            // 重置表单
            form.reset();
            resetFormValidation();
            
            // 清除草稿
            clearDraft('signup_form_draft');
            
            // 发送统计事件
            trackFormSubmission(data);
            
            // 触发成功事件
            const event = new CustomEvent('formSubmitted', { detail: data });
            form.dispatchEvent(event);
            
        } else {
            throw new Error(response.message || '报名提交失败');
        }
        
    } catch (error) {
        console.error('提交表单失败:', error);
        hideSubmitProgress(submitButton);
        
        // 显示错误消息
        showErrorModal(error.message || '网络连接失败，请稍后重试');
    }
}

/**
 * 收集表单数据
 */
function collectFormData(formData) {
    const data = {};
    
    // 基本信息
    data.studentName = formData.get('studentName');
    data.gender = formData.get('gender');
    data.age = formData.get('age');
    data.phone = formData.get('phone');
    data.parentName = formData.get('parentName');
    
    // 学习情况
    data.grade = formData.get('grade');
    data.school = formData.get('school');
    data.currentScore = formData.get('currentScore');
    data.targetScore = formData.get('targetScore');
    
    // 学习需求
    data.weakness = formData.getAll('weakness');
    data.learningTime = formData.get('learningTime');
    data.preferredTime = formData.get('preferredTime');
    data.additionalInfo = formData.get('additionalInfo');
    
    // 提交时间
    data.submitTime = new Date().toISOString();
    
    return data;
}

/**
 * 显示提交进度
 */
function showSubmitProgress(button) {
    const originalText = button.innerHTML;
    button.dataset.originalText = originalText;
    button.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>提交中...';
    button.disabled = true;
}

/**
 * 隐藏提交进度
 */
function hideSubmitProgress(button) {
    button.innerHTML = button.dataset.originalText || '提交报名申请';
    button.disabled = false;
}

/**
 * 显示成功模态框
 */
function showSuccessModal(data, responseData = null) {
    const modal = new bootstrap.Modal(document.getElementById('successModal'));
    
    // 更新模态框内容
    const modalBody = document.querySelector('#successModal .modal-body');
    if (modalBody && responseData) {
        modalBody.innerHTML = `
            <div class="text-center">
                <i class="bi bi-check-circle-fill text-success" style="font-size: 3rem;"></i>
                <h5 class="mt-3 mb-3">报名提交成功！</h5>
                <p class="text-muted mb-3">感谢 <strong>${data.studentName}</strong> 的报名，我们将在24小时内联系您。</p>
                ${responseData.id ? `<p class="small text-muted">报名编号：${responseData.id}</p>` : ''}
                <div class="alert alert-info mt-3">
                    <i class="bi bi-info-circle me-1"></i>
                    请保持电话畅通，我们的课程顾问将尽快与您联系安排试听课程。
                </div>
            </div>
        `;
    }
    
    modal.show();
    
    // 自动关闭模态框
    setTimeout(() => {
        modal.hide();
    }, 8000);
}

/**
 * 显示错误模态框
 */
function showErrorModal(message) {
    // 检查是否有错误模态框，没有则创建
    let errorModal = document.getElementById('errorModal');
    if (!errorModal) {
        errorModal = createErrorModal();
        document.body.appendChild(errorModal);
    }
    
    // 更新错误信息
    const errorMessage = errorModal.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.textContent = message;
    }
    
    // 显示模态框
    const modal = new bootstrap.Modal(errorModal);
    modal.show();
}

/**
 * 创建错误模态框
 */
function createErrorModal() {
    const modalHtml = `
        <div class="modal fade" id="errorModal" tabindex="-1">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header bg-danger text-white">
                        <h5 class="modal-title">
                            <i class="bi bi-exclamation-triangle me-2"></i>
                            提交失败
                        </h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body text-center">
                        <i class="bi bi-x-circle-fill text-danger" style="font-size: 3rem;"></i>
                        <h6 class="mt-3 mb-3">报名提交遇到问题</h6>
                        <p class="error-message text-muted"></p>
                        <div class="alert alert-warning mt-3">
                            <i class="bi bi-info-circle me-1"></i>
                            您的填写内容已自动保存，可以稍后继续完成提交。
                        </div>
                    </div>
                    <div class="modal-footer justify-content-center">
                        <button type="button" class="btn btn-primary" data-bs-dismiss="modal">
                            <i class="bi bi-arrow-clockwise me-1"></i>
                            重试
                        </button>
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
 * 初始化表单增强功能
 */
function initFormEnhancements() {
    // 智能提示
    initSmartSuggestions();
    
    // 字段联动
    initFieldInteractions();
    
    // 输入格式化
    initInputFormatting();
    
    // 保存草稿
    initDraftSaving();
}

/**
 * 初始化智能提示
 */
function initSmartSuggestions() {
    const gradeSelect = document.getElementById('grade');
    const currentScoreInput = document.getElementById('currentScore');
    
    // 根据年级推荐分数范围
    if (gradeSelect && currentScoreInput) {
        gradeSelect.addEventListener('change', function() {
            const grade = this.value;
            let suggestion = '';
            
            switch (grade) {
                case 'grade7':
                case 'grade8':
                    suggestion = '初中阶段，建议目标分数80-110分';
                    break;
                case 'grade9':
                    suggestion = '中考阶段，建议目标分数90-120分';
                    break;
                case 'grade10':
                case 'grade11':
                case 'grade12':
                    suggestion = '高中阶段，建议目标分数100-140分';
                    break;
            }
            
            if (suggestion) {
                showTooltip(currentScoreInput, suggestion, 3000);
            }
        });
    }
}

/**
 * 初始化字段联动
 */
function initFieldInteractions() {
    const currentScoreInput = document.getElementById('currentScore');
    const targetScoreInput = document.getElementById('targetScore');
    const improvementDisplay = document.createElement('div');
    
    improvementDisplay.className = 'improvement-display mt-2 p-2 bg-light rounded text-center';
    improvementDisplay.style.display = 'none';
    targetScoreInput.parentNode.appendChild(improvementDisplay);
    
    function updateImprovement() {
        const current = parseInt(currentScoreInput.value);
        const target = parseInt(targetScoreInput.value);
        
        if (current && target && target > current) {
            const improvement = target - current;
            improvementDisplay.innerHTML = `
                <small class="text-success">
                    <i class="bi bi-arrow-up me-1"></i>
                    预期提升: <strong>${improvement}分</strong>
                </small>
            `;
            improvementDisplay.style.display = 'block';
        } else {
            improvementDisplay.style.display = 'none';
        }
    }
    
    currentScoreInput.addEventListener('input', updateImprovement);
    targetScoreInput.addEventListener('input', updateImprovement);
}

/**
 * 初始化输入格式化
 */
function initInputFormatting() {
    const phoneInput = document.getElementById('phone');
    
    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            // 只允许输入数字
            this.value = this.value.replace(/\D/g, '');
            
            // 限制长度
            if (this.value.length > 11) {
                this.value = this.value.slice(0, 11);
            }
        });
    }
    
    // 分数输入限制
    const scoreInputs = document.querySelectorAll('#currentScore, #targetScore');
    scoreInputs.forEach(input => {
        input.addEventListener('input', function() {
            let value = parseInt(this.value);
            if (value > 150) this.value = 150;
            if (value < 0) this.value = 0;
        });
    });
}

/**
 * 初始化草稿保存
 */
function initDraftSaving() {
    const form = document.getElementById('signupForm');
    const saveKey = 'signup_form_draft';
    
    // 加载草稿
    loadDraft(form, saveKey);
    
    // 自动保存草稿
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('input', MathTraining.utils.debounce(() => {
            saveDraft(form, saveKey);
        }, 1000));
    });
    
    // 成功提交后清除草稿
    form.addEventListener('formSubmitted', () => {
        clearDraft(saveKey);
    });
}

/**
 * 保存草稿
 */
function saveDraft(form, key) {
    const formData = new FormData(form);
    const draft = {};
    
    for (let [key, value] of formData.entries()) {
        if (draft[key]) {
            if (Array.isArray(draft[key])) {
                draft[key].push(value);
            } else {
                draft[key] = [draft[key], value];
            }
        } else {
            draft[key] = value;
        }
    }
    
    // 处理复选框
    const checkboxes = form.querySelectorAll('input[type="checkbox"]:checked');
    checkboxes.forEach(cb => {
        if (cb.name === 'weakness') {
            if (!draft.weakness) draft.weakness = [];
            if (!Array.isArray(draft.weakness)) draft.weakness = [draft.weakness];
            if (!draft.weakness.includes(cb.value)) {
                draft.weakness.push(cb.value);
            }
        }
    });
    
    localStorage.setItem(key, JSON.stringify(draft));
}

/**
 * 加载草稿
 */
function loadDraft(form, key) {
    const draftData = localStorage.getItem(key);
    if (!draftData) return;
    
    try {
        const draft = JSON.parse(draftData);
        
        Object.keys(draft).forEach(fieldName => {
            const field = form.querySelector(`[name="${fieldName}"]`);
            if (field) {
                if (field.type === 'checkbox') {
                    const values = Array.isArray(draft[fieldName]) ? draft[fieldName] : [draft[fieldName]];
                    const checkboxes = form.querySelectorAll(`input[name="${fieldName}"]`);
                    checkboxes.forEach(cb => {
                        cb.checked = values.includes(cb.value);
                    });
                } else {
                    field.value = draft[fieldName];
                }
            }
        });
        
        // 显示草稿加载提示
        showTooltip(form.querySelector('input'), '已恢复上次未完成的填写内容', 2000);
        
    } catch (e) {
        console.error('加载草稿失败:', e);
    }
}

/**
 * 清除草稿
 */
function clearDraft(key) {
    localStorage.removeItem(key);
}

/**
 * 初始化进度跟踪
 */
function initProgressTracking() {
    const form = document.getElementById('signupForm');
    const progressBar = createProgressBar();
    
    // 监听表单变化
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('input', updateFormProgress);
        input.addEventListener('change', updateFormProgress);
    });
    
    // 初始进度
    updateFormProgress();
}

/**
 * 创建进度条
 */
function createProgressBar() {
    const formHeader = document.querySelector('.form-header');
    const progressContainer = document.createElement('div');
    progressContainer.className = 'progress-container mt-3';
    progressContainer.innerHTML = `
        <div class="d-flex justify-content-between align-items-center mb-2">
            <small class="text-muted">填写进度</small>
            <small class="text-muted"><span id="progressPercent">0</span>%</small>
        </div>
        <div class="progress" style="height: 6px;">
            <div class="progress-bar bg-primary" id="formProgressBar" style="width: 0%"></div>
        </div>
    `;
    
    formHeader.appendChild(progressContainer);
    return progressContainer;
}

/**
 * 更新表单进度
 */
function updateFormProgress() {
    const form = document.getElementById('signupForm');
    const requiredFields = form.querySelectorAll('[required]');
    const weaknessCheckboxes = form.querySelectorAll('input[name="weakness"]');
    
    let filledCount = 0;
    let totalCount = requiredFields.length + 1; // +1 for weakness selection
    
    // 检查必填字段
    requiredFields.forEach(field => {
        if (field.type === 'checkbox') {
            if (field.checked) filledCount++;
        } else if (field.value.trim()) {
            filledCount++;
        }
    });
    
    // 检查薄弱知识点选择
    const hasWeaknessSelected = Array.from(weaknessCheckboxes).some(cb => cb.checked);
    if (hasWeaknessSelected) filledCount++;
    
    const progress = Math.round((filledCount / totalCount) * 100);
    
    // 更新进度条
    const progressBar = document.getElementById('formProgressBar');
    const progressPercent = document.getElementById('progressPercent');
    
    if (progressBar) {
        progressBar.style.width = progress + '%';
    }
    if (progressPercent) {
        progressPercent.textContent = progress;
    }
}

/**
 * 显示工具提示
 */
function showTooltip(element, message, duration = 3000) {
    if (typeof bootstrap !== 'undefined') {
        const tooltip = new bootstrap.Tooltip(element, {
            title: message,
            placement: 'top',
            trigger: 'manual'
        });
        
        tooltip.show();
        
        setTimeout(() => {
            tooltip.dispose();
        }, duration);
    }
}

/**
 * 统计表单提交
 */
function trackFormSubmission(data) {
    // 这里可以添加统计代码
    console.log('表单提交统计:', {
        timestamp: data.submitTime,
        grade: data.grade,
        improvement: parseInt(data.targetScore) - parseInt(data.currentScore),
        weakness: data.weakness
    });
    
    // 触发自定义事件
    const event = new CustomEvent('formSubmitted', { detail: data });
    document.dispatchEvent(event);
}

// 导出函数供外部使用
window.SignupPage = {
    validateForm,
    submitForm,
    updateFormProgress,
    saveDraft,
    loadDraft
};