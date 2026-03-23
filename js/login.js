// login.js - 简化版登录功能

// 页面加载完成后初始化
window.onload = function() {
    // 生成初始验证码
    generateCaptcha();
    
    // 绑定事件
    bindEvents();
};

// 绑定所有事件
function bindEvents() {
    // 密码显示/隐藏切换
    const toggleBtn = document.getElementById('togglePassword');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', togglePasswordVisibility);
    }
    
    // 验证码点击刷新
    const captchaImg = document.getElementById('captchaImage');
    if (captchaImg) {
        captchaImg.addEventListener('click', generateCaptcha);
    }
    
    // 表单提交
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLoginSubmit);
    }
    
    // 输入框失焦验证
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const captchaInput = document.getElementById('captcha');
    
    if (usernameInput) {
        usernameInput.addEventListener('blur', validateUsername);
    }
    
    if (passwordInput) {
        passwordInput.addEventListener('blur', validatePassword);
    }
    
    if (captchaInput) {
        captchaInput.addEventListener('blur', validateCaptcha);
    }
}

// 切换密码可见性
function togglePasswordVisibility() {
    const passwordInput = document.getElementById('password');
    const icon = this.querySelector('i');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        icon.className = 'fas fa-eye-slash';
    } else {
        passwordInput.type = 'password';
        icon.className = 'fas fa-eye';
    }
}

// 生成验证码
function generateCaptcha() {
    const captchaImage = document.getElementById('captchaImage');
    if (!captchaImage) return;
    
    // 生成4位随机数字
    const code = Math.floor(1000 + Math.random() * 9000).toString();
    
    // 存储验证码到sessionStorage
    sessionStorage.setItem('captchaCode', code);
    
    // 创建简单的验证码显示（不使用Canvas）
    captchaImage.innerHTML = `
        <div style="
            width: 100px;
            height: 44px;
            background: #f1f3f4;
            border-radius: 8px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-family: 'Courier New', monospace;
            font-size: 24px;
            font-weight: bold;
            letter-spacing: 5px;
            color: #1a237e;
            user-select: none;
            cursor: pointer;
            border: 1px solid #ddd;
        ">
            ${code}
        </div>
    `;
    
    // 清空验证码输入框
    const captchaInput = document.getElementById('captcha');
    if (captchaInput) {
        captchaInput.value = '';
    }
}

// 处理登录提交
function handleLoginSubmit(e) {
    e.preventDefault();
    
    // 验证所有字段
    const isUsernameValid = validateUsername();
    const isPasswordValid = validatePassword();
    const isCaptchaValid = validateCaptcha();
    
    // 如果所有验证都通过
    if (isUsernameValid && isPasswordValid && isCaptchaValid) {
        // 显示加载状态
        const submitBtn = document.getElementById('submitBtn');
        const btnText = submitBtn.querySelector('.btn-text');
        const loadingSpinner = document.getElementById('loadingSpinner');
        
        if (submitBtn && btnText && loadingSpinner) {
            submitBtn.disabled = true;
            btnText.textContent = '登录中...';
            loadingSpinner.style.display = 'inline-block';
        }
        
        // 模拟登录请求（1秒延迟）
        setTimeout(() => {
            // 登录成功后跳转到首页
            window.location.href = 'index.html';
        }, 1000);
    }
}

// 验证用户名
function validateUsername() {
    const input = document.getElementById('username');
    const error = document.getElementById('usernameError');
    
    if (!input || !error) return false;
    
    const value = input.value.trim();
    
    // 清空之前的错误
    error.textContent = '';
    error.style.display = 'none';
    input.style.borderColor = '#e0e0e0';
    
    // 检查是否为空
    if (!value) {
        showError(error, '请输入账号');
        input.style.borderColor = '#ff6b6b';
        return false;
    }
    
    // 简单的格式检查
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^1[3-9]\d{9}$/;
    
    if (!emailRegex.test(value) && !phoneRegex.test(value)) {
        showError(error, '请输入有效的邮箱或手机号');
        input.style.borderColor = '#ff6b6b';
        return false;
    }
    
    // 验证成功
    input.style.borderColor = '#00b894';
    return true;
}

// 验证密码
function validatePassword() {
    const input = document.getElementById('password');
    const error = document.getElementById('passwordError');
    
    if (!input || !error) return false;
    
    const value = input.value;
    
    // 清空之前的错误
    error.textContent = '';
    error.style.display = 'none';
    input.style.borderColor = '#e0e0e0';
    
    // 检查是否为空
    if (!value) {
        showError(error, '请输入密码');
        input.style.borderColor = '#ff6b6b';
        return false;
    }
    
    // 检查长度
    if (value.length < 6) {
        showError(error, '密码长度至少6位');
        input.style.borderColor = '#ff6b6b';
        return false;
    }
    
    // 验证成功
    input.style.borderColor = '#00b894';
    return true;
}

// 验证验证码
function validateCaptcha() {
    const input = document.getElementById('captcha');
    const error = document.getElementById('captchaError');
    const storedCode = sessionStorage.getItem('captchaCode');
    
    if (!input || !error) return false;
    
    const value = input.value.trim();
    
    // 清空之前的错误
    error.textContent = '';
    error.style.display = 'none';
    input.style.borderColor = '#e0e0e0';
    
    // 检查是否为空
    if (!value) {
        showError(error, '请输入验证码');
        input.style.borderColor = '#ff6b6b';
        return false;
    }
    
    // 检查格式
    if (!/^\d{4}$/.test(value)) {
        showError(error, '验证码应为4位数字');
        input.style.borderColor = '#ff6b6b';
        return false;
    }
    
    // 检查是否正确（如果存储了验证码）
    if (storedCode && value !== storedCode) {
        showError(error, '验证码错误，请重新输入');
        input.style.borderColor = '#ff6b6b';
        generateCaptcha(); // 刷新验证码
        return false;
    }
    
    // 验证成功
    input.style.borderColor = '#00b894';
    return true;
}

// 显示错误信息
function showError(element, message) {
    element.textContent = message;
    element.style.display = 'block';
    element.style.color = '#ff6b6b';
    element.style.fontSize = '0.85rem';
    element.style.marginTop = '5px';
}

// 全局函数导出
window.generateCaptcha = generateCaptcha;
window.validateUsername = validateUsername;
window.validatePassword = validatePassword;
window.validateCaptcha = validateCaptcha;