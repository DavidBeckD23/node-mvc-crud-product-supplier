// API Configuration
const API_BASE_URL = 'http://localhost:3000';

// DOM Elements
const authSection = document.getElementById('authSection');
const dashboard = document.getElementById('dashboard');
const userInfo = document.getElementById('userInfo');
const userName = document.getElementById('userName');
const logoutBtn = document.getElementById('logoutBtn');
const loading = document.getElementById('loading');
const toast = document.getElementById('toast');

// Form Elements
const loginForm = document.getElementById('loginFormElement');
const registerForm = document.getElementById('registerFormElement');
const tabBtns = document.querySelectorAll('.tab-btn');
const formContainers = document.querySelectorAll('.form-container');

// Dashboard Elements
const totalUsers = document.getElementById('totalUsers');
const onlineUsers = document.getElementById('onlineUsers');
const userList = document.getElementById('userList');
const refreshBtn = document.getElementById('refreshBtn');

// State
let currentUser = null;
let allUsers = [];

// Initialize App
document.addEventListener('DOMContentLoaded', function () {
    initializeApp();
    setupEventListeners();
});

function initializeApp() {
    // Check if user is already logged in
    checkAuthStatus();
}

function setupEventListeners() {
    // Tab switching
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Form submissions
    loginForm.addEventListener('submit', handleLogin);
    registerForm.addEventListener('submit', handleRegister);

    // Logout
    logoutBtn.addEventListener('click', handleLogout);

    // Refresh dashboard
    refreshBtn.addEventListener('click', loadDashboard);
}

// Tab Switching
function switchTab(tab) {
    // Update tab buttons
    tabBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tab);
    });

    // Update form containers
    formContainers.forEach(container => {
        container.classList.toggle('active', container.id === `${tab}Form`);
    });
}

// Authentication Functions
async function checkAuthStatus() {
    try {
        const response = await fetch(`${API_BASE_URL}/auth/status`, {
            credentials: 'include'
        });
        const data = await response.json();

        if (data.authenticated && data.user) {
            currentUser = data.user;
            showDashboard();
        } else {
            showAuthSection();
        }
    } catch (error) {
        console.error('Error checking auth status:', error);
        showAuthSection();
    }
}

async function handleLogin(e) {
    e.preventDefault();
    showLoading();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (response.ok) {
            currentUser = data.user;
            showToast('Đăng nhập thành công!', 'success');
            showDashboard();
            loginForm.reset();
        } else {
            showToast(data.message || 'Đăng nhập thất bại!', 'error');
        }
    } catch (error) {
        console.error('Login error:', error);
        showToast('Lỗi kết nối!', 'error');
    } finally {
        hideLoading();
    }
}

async function handleRegister(e) {
    e.preventDefault();
    showLoading();

    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;

    try {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify({ name, email, password })
        });

        const data = await response.json();

        if (response.ok) {
            currentUser = data.user;
            showToast('Đăng ký thành công!', 'success');
            showDashboard();
            registerForm.reset();
        } else {
            showToast(data.message || 'Đăng ký thất bại!', 'error');
        }
    } catch (error) {
        console.error('Register error:', error);
        showToast('Lỗi kết nối!', 'error');
    } finally {
        hideLoading();
    }
}

async function handleLogout() {
    showLoading();

    try {
        const response = await fetch(`${API_BASE_URL}/auth/logout`, {
            method: 'POST',
            credentials: 'include'
        });

        if (response.ok) {
            currentUser = null;
            showToast('Đăng xuất thành công!', 'success');
            showAuthSection();
        } else {
            showToast('Lỗi đăng xuất!', 'error');
        }
    } catch (error) {
        console.error('Logout error:', error);
        showToast('Lỗi kết nối!', 'error');
    } finally {
        hideLoading();
    }
}

// UI Functions
function showAuthSection() {
    authSection.style.display = 'block';
    dashboard.style.display = 'none';
    userInfo.style.display = 'none';
}

function showDashboard() {
    authSection.style.display = 'none';
    dashboard.style.display = 'block';
    userInfo.style.display = 'flex';

    if (currentUser) {
        userName.textContent = `Xin chào, ${currentUser.name}`;
        loadDashboard();
    }
}

async function loadDashboard() {
    showLoading();

    try {
        // Load current user info
        const userResponse = await fetch(`${API_BASE_URL}/auth/me`, {
            credentials: 'include'
        });

        if (userResponse.ok) {
            const userData = await userResponse.json();
            currentUser = userData.user;
            userName.textContent = `Xin chào, ${currentUser.name}`;
        }

        // Load all users
        const usersResponse = await fetch(`${API_BASE_URL}/auth/users`, {
            credentials: 'include'
        });

        if (usersResponse.ok) {
            const usersData = await usersResponse.json();
            allUsers = usersData.users || [];
        } else {
            // Fallback to current user only
            allUsers = currentUser ? [currentUser] : [];
        }

        updateDashboard();

    } catch (error) {
        console.error('Error loading dashboard:', error);
        // Fallback to current user only
        allUsers = currentUser ? [currentUser] : [];
        updateDashboard();
        showToast('Lỗi tải dữ liệu!', 'error');
    } finally {
        hideLoading();
    }
}

function updateDashboard() {
    // Update stats
    totalUsers.textContent = allUsers.length;
    onlineUsers.textContent = currentUser ? '1' : '0';

    // Update user list
    userList.innerHTML = '';

    if (allUsers.length === 0) {
        userList.innerHTML = '<p style="text-align: center; color: #718096; padding: 20px;">Chưa có user nào</p>';
        return;
    }

    allUsers.forEach(user => {
        const userCard = createUserCard(user);
        userList.appendChild(userCard);
    });
}

function createUserCard(user) {
    const card = document.createElement('div');
    card.className = 'user-card';

    const avatar = user.name.charAt(0).toUpperCase();
    const joinDate = new Date(user.createdAt).toLocaleDateString('vi-VN');

    card.innerHTML = `
        <div class="user-info-card">
            <div class="user-avatar">${avatar}</div>
            <div class="user-details">
                <h4>${user.name}</h4>
                <p>${user.email}</p>
            </div>
        </div>
        <div class="user-date">
            Tham gia: ${joinDate}
        </div>
    `;

    return card;
}

// Utility Functions
function showLoading() {
    loading.style.display = 'flex';
}

function hideLoading() {
    loading.style.display = 'none';
}

function showToast(message, type = 'info') {
    toast.textContent = message;
    toast.className = `toast ${type} show`;

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Auto-refresh dashboard every 30 seconds
setInterval(() => {
    if (currentUser && dashboard.style.display !== 'none') {
        loadDashboard();
    }
}, 30000);
