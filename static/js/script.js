// Global JavaScript utilities for AI Learning Assistant

// Physics-themed constants and variables
const PHYSICS_EMOJIS = {
    light: '💡',
    electricity: '⚡',
    magnetism: '🧲',
    force: '💥',
    energy: '🔋',
    atom: '⚛️',
    wave: '🌊',
    lens: '🔍'
};

// Global utility functions
function showLoading(elementId, message = 'Loading...') {
    const element = document.getElementById(elementId);
    if (element) {
        element.innerHTML = `
            <div class="text-center py-4">
                <div class="spinner-border text-primary mb-3" role="status">
                    <span class="visually-hidden">Loading...</span>
                </div>
                <p class="text-muted">${message}</p>
            </div>
        `;
    }
}

function hideLoading(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.innerHTML = '';
    }
}

// Physics-themed loading messages
const LOADING_MESSAGES = [
    '⚛️ Analyzing atomic structures...',
    '💡 Illuminating physics concepts...',
    '⚡ Charging up your knowledge...',
    '🧲 Attracting the right answers...',
    '🌊 Creating wave patterns of learning...',
    '🔬 Examining microscopic details...',
    '🚀 Launching into space-time concepts...',
    '🔋 Energizing your physics potential...'
];

function getRandomLoadingMessage() {
    return LOADING_MESSAGES[Math.floor(Math.random() * LOADING_MESSAGES.length)];
}

// Enhanced loading with physics themes
function showPhysicsLoading(elementId, customMessage = null) {
    const message = customMessage || getRandomLoadingMessage();
    showLoading(elementId, message);
}

// Toast notification system
function showToast(message, type = 'info', duration = 4000) {
    const toastContainer = getOrCreateToastContainer();
    const toast = createToastElement(message, type);
    
    toastContainer.appendChild(toast);
    
    // Animate in
    setTimeout(() => toast.classList.add('show'), 100);
    
    // Auto remove
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            if (toast.parentNode) toast.parentNode.removeChild(toast);
        }, 300);
    }, duration);
}

function getOrCreateToastContainer() {
    let container = document.getElementById('toastContainer');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toastContainer';
        container.className = 'toast-container position-fixed top-0 end-0 p-3';
        container.style.zIndex = '9999';
        document.body.appendChild(container);
    }
    return container;
}

function createToastElement(message, type) {
    const toast = document.createElement('div');
    toast.className = `toast align-items-center text-white bg-${type} border-0`;
    toast.setAttribute('role', 'alert');
    
    const iconMap = {
        'success': 'fas fa-check-circle',
        'danger': 'fas fa-exclamation-triangle',
        'warning': 'fas fa-exclamation-circle',
        'info': 'fas fa-info-circle'
    };
    
    toast.innerHTML = `
        <div class="d-flex">
            <div class="toast-body">
                <i class="${iconMap[type] || 'fas fa-info-circle'} me-2"></i>
                ${message}
            </div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" onclick="this.closest('.toast').remove()"></button>
        </div>
    `;
    
    return toast;
}

// Physics-specific utility functions
function formatPhysicsUnit(value, unit) {
    return `${value} ${unit}`;
}

function formatPhysicsFormula(formula) {
    return formula
        .replace(/\*\*/g, '<sup>')
        .replace(/\*\*/g, '</sup>')
        .replace(/\*/g, '×');
}

// API call wrapper with physics-themed error handling
async function makePhysicsAPICall(url, options = {}) {
    try {
        showPhysicsLoading('loadingIndicator');
        
        const response = await fetch(url, {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        });
        
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.error || `API Error: ${response.status}`);
        }
        
        return data;
        
    } catch (error) {
        console.error('Physics API Error:', error);
        showToast(`🔧 Physics Engine Error: ${error.message}`, 'danger');
        throw error;
    } finally {
        hideLoading('loadingIndicator');
    }
}

// Local storage utilities for physics app
const PhysicsStorage = {
    setItem(key, value) {
        try {
            localStorage.setItem(`physics_tutor_${key}`, JSON.stringify(value));
        } catch (error) {
            console.error('Storage Error:', error);
        }
    },
    
    getItem(key) {
        try {
            const item = localStorage.getItem(`physics_tutor_${key}`);
            return item ? JSON.parse(item) : null;
        } catch (error) {
            console.error('Storage Error:', error);
            return null;
        }
    },
    
    removeItem(key) {
        try {
            localStorage.removeItem(`physics_tutor_${key}`);
        } catch (error) {
            console.error('Storage Error:', error);
        }
    },
    
    // Store quiz preferences
    saveQuizPreferences(preferences) {
        this.setItem('quiz_preferences', preferences);
    },
    
    getQuizPreferences() {
        return this.getItem('quiz_preferences') || {
            difficulty: 'medium',
            topic: '',
            questionCount: 10
        };
    },
    
    // Store study progress
    saveStudyProgress(progress) {
        this.setItem('study_progress', progress);
    },
    
    getStudyProgress() {
        return this.getItem('study_progress') || {};
    }
};

// Physics animation utilities
function animatePhysicsElement(element, animationType = 'bounce') {
    if (!element) return;
    
    const animations = {
        bounce: 'animate__bounce',
        pulse: 'animate__pulse',
        shake: 'animate__shakeX',
        flash: 'animate__flash',
        float: 'animate__fadeInUp'
    };
    
    element.classList.add('animate__animated', animations[animationType]);
    
    element.addEventListener('animationend', () => {
        element.classList.remove('animate__animated', animations[animationType]);
    }, { once: true });
}

// Physics formula formatter
function formatPhysicsExpression(expression) {
    return expression
        // Superscripts
        .replace(/\^(\d+)/g, '<sup>$1</sup>')
        // Subscripts
        .replace(/_(\d+)/g, '<sub>$1</sub>')
        // Greek letters
        .replace(/alpha/g, 'α')
        .replace(/beta/g, 'β')
        .replace(/gamma/g, 'γ')
        .replace(/delta/g, 'Δ')
        .replace(/epsilon/g, 'ε')
        .replace(/theta/g, 'θ')
        .replace(/lambda/g, 'λ')
        .replace(/mu/g, 'μ')
        .replace(/pi/g, 'π')
        .replace(/sigma/g, 'σ')
        .replace(/phi/g, 'φ')
        .replace(/omega/g, 'ω')
        // Math symbols
        .replace(/\*/g, '×')
        .replace(/sqrt/g, '√')
        .replace(/infinity/g, '∞');
}

// Progress Tracker is now in progress.js

// Quiz utilities
const QuizUtilities = {
    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    },
    
    formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
    },
    
    calculateAccuracy(correct, total) {
        return total > 0 ? Math.round((correct / total) * 100) : 0;
    },
    
    getPerformanceMessage(percentage) {
        if (percentage >= 90) return { message: '🌟 Outstanding! Physics genius!', class: 'text-success' };
        if (percentage >= 80) return { message: '⚡ Excellent work! Keep it up!', class: 'text-success' };
        if (percentage >= 70) return { message: '💪 Good job! You\'re improving!', class: 'text-info' };
        if (percentage >= 60) return { message: '🎯 Not bad! Keep practicing!', class: 'text-warning' };
        return { message: '📚 Keep studying! You\'ll get there!', class: 'text-danger' };
    }
};

// Physics theme customizer
const PhysicsTheme = {
    applyTopicTheme(topic) {
        const root = document.documentElement;
        
        const themes = {
            'light': {
                primary: '#ffc107',
                secondary: '#fff3cd',
                accent: '#856404',
                icon: '💡'
            },
            'electricity': {
                primary: '#007bff',
                secondary: '#cce7ff',
                accent: '#0056b3',
                icon: '⚡'
            },
            'magnetism': {
                primary: '#dc3545',
                secondary: '#f8d7da',
                accent: '#721c24',
                icon: '🧲'
            }
        };
        
        const theme = themes[topic.toLowerCase()] || themes.electricity;
        
        root.style.setProperty('--physics-theme-primary', theme.primary);
        root.style.setProperty('--physics-theme-secondary', theme.secondary);
        root.style.setProperty('--physics-theme-accent', theme.accent);
        
        // Update favicon or page icon if needed
        this.updatePageIcon(theme.icon);
    },
    
    updatePageIcon(icon) {
        // This could update a dynamic favicon or page header icon
        const headerIcons = document.querySelectorAll('.physics-header-icon');
        headerIcons.forEach(el => {
            if (el.textContent.match(/[⚡💡🧲]/)) {
                el.textContent = icon;
            }
        });
    }
};

// Initialize physics app features on DOM load
document.addEventListener('DOMContentLoaded', function() {
    // Set active nav item based on current page
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href && (
            (href === currentPath) ||
            (href !== '/' && currentPath.includes(href))
        )) {
            link.classList.add('active');
            link.setAttribute('aria-current', 'page');
        }
    });

    // Load initial motivation if on study plan page
    if (window.location.pathname.includes('/study_plan')) {
        getNewMotivation();
    }

    // Add physics animations to cards
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.classList.add('fade-in');
    });
    
    // Initialize physics progress from storage
    const savedProgress = PhysicsStorage.getStudyProgress();
    Object.keys(savedProgress).forEach(topic => {
        PhysicsProgressTracker.updateProgress(topic, savedProgress[topic]);
    });
    
    // Add hover effects to physics elements
    const physicsElements = document.querySelectorAll('.physics-element');
    physicsElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            animatePhysicsElement(element, 'pulse');
        });
    });
    
    // Initialize tooltips for physics formulas
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    
    console.log('🚀 Physics AI Tutor JavaScript initialized successfully!');
});

// Physics study session tracker
const StudySessionTracker = {
    startTime: null,
    currentTopic: null,
    
    startSession(topic = 'General Physics') {
        this.startTime = new Date();
        this.currentTopic = topic;
        console.log(`📚 Started study session: ${topic}`);
    },
    
    endSession() {
        if (!this.startTime) return;
        
        const duration = Math.floor((new Date() - this.startTime) / 1000 / 60); // minutes
        const sessionData = {
            topic: this.currentTopic,
            duration: duration,
            date: new Date().toISOString().split('T')[0]
        };
        
        // Save session data
        this.saveSession(sessionData);
        
        console.log(`✅ Ended study session: ${this.currentTopic} (${duration} minutes)`);
        
        // Reset
        this.startTime = null;
        this.currentTopic = null;
        
        return sessionData;
    },
    
    saveSession(sessionData) {
        const sessions = PhysicsStorage.getItem('study_sessions') || [];
        sessions.push(sessionData);
        
        // Keep only last 30 sessions
        if (sessions.length > 30) {
            sessions.splice(0, sessions.length - 30);
        }
        
        PhysicsStorage.setItem('study_sessions', sessions);
    },
    
    getTodaysSessions() {
        const today = new Date().toISOString().split('T')[0];
        const sessions = PhysicsStorage.getItem('study_sessions') || [];
        return sessions.filter(session => session.date === today);
    },
    
    getTotalStudyTime() {
        const sessions = PhysicsStorage.getItem('study_sessions') || [];
        return sessions.reduce((total, session) => total + session.duration, 0);
    }
};

// Auto-start study session on quiz or study plan pages
if (window.location.pathname.includes('/quiz') || window.location.pathname.includes('/study_plan')) {
    StudySessionTracker.startSession();
    
    // End session when leaving page
    window.addEventListener('beforeunload', () => {
        StudySessionTracker.endSession();
    });
}

// Study Plan Generation Animation
function showGeneratingAnimation() {
    const animation = document.getElementById('generatingAnimation');
    if (!animation) return true;

    // Show the animation container with fade in
    animation.style.display = 'flex';
    animation.style.opacity = '0';
    setTimeout(() => animation.style.opacity = '1', 50);
    
    // Get elements
    const progressBar = animation.querySelector('.progress-bar');
    const stepText = animation.querySelector('.step-text');
    const physicsIcons = animation.querySelectorAll('.physics-icons i');
    const generatingIcon = animation.querySelector('.generating-icon i');
    
    // Animation steps with physics themes
    const steps = [
        { text: '🔍 Analyzing your quiz performance...', icon: 'fa-chart-line' },
        { text: '💡 Identifying key focus areas...', icon: 'fa-lightbulb' },
        { text: '⚡ Calculating optimal study schedule...', icon: 'fa-bolt' },
        { text: '🧲 Attracting the right topics...', icon: 'fa-magnet' },
        { text: '📚 Creating your personalized plan...', icon: 'fa-book' },
        { text: '✨ Adding practice problems...', icon: 'fa-square-root-alt' },
        { text: '🎯 Finalizing your study roadmap...', icon: 'fa-flag-checkered' }
    ];

    // Animate physics icons with cascade effect
    physicsIcons.forEach((icon, index) => {
        setInterval(() => {
            icon.classList.add('animate__animated', 'animate__bounce');
            setTimeout(() => icon.classList.remove('animate__animated', 'animate__bounce'), 1000);
        }, 2000 + (index * 500));
    });

    // Progress animation
    let progress = 0;
    let currentStep = 0;
    const interval = setInterval(() => {
        progress += 1;
        
        // Update progress bar with smooth animation
        if (progressBar) {
            progressBar.style.width = `${progress}%`;
            progressBar.style.background = `linear-gradient(90deg, 
                #667eea ${progress - 5}%, 
                #764ba2 ${progress + 5}%
            )`;
        }
        
        // Update steps text and icon with animations
        if (progress % 15 === 0 && currentStep < steps.length) {
            if (stepText) {
                stepText.style.opacity = '0';
                setTimeout(() => {
                    stepText.textContent = steps[currentStep].text;
                    stepText.style.opacity = '1';
                }, 200);
            }
            if (generatingIcon) {
                generatingIcon.className = `fas ${steps[currentStep].icon} fa-3x text-primary`;
                generatingIcon.classList.add('animate__animated', 'animate__pulse');
                setTimeout(() => generatingIcon.classList.remove('animate__animated', 'animate__pulse'), 1000);
            }
            currentStep++;
        }
        
        // Add pulsing effect to generating icon periodically
        if (progress % 20 === 0) {
            generatingIcon.classList.add('animate__animated', 'animate__pulse');
            setTimeout(() => generatingIcon.classList.remove('animate__animated', 'animate__pulse'), 1000);
        }
        
        if (progress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                // Allow form submission to continue
                const form = document.querySelector('form');
                if (form) form.submit();
            }, 500);
        }
    }, 50);

    // Prevent immediate form submission
    return false;
}

// Physics keyboard shortcuts
document.addEventListener('keydown', function(event) {
    // Ctrl/Cmd + Enter to submit forms quickly
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
        const submitBtn = document.querySelector('button[type="submit"], .btn-submit');
        if (submitBtn && !submitBtn.disabled) {
            submitBtn.click();
        }
    }
    
    // ESC to close modals
    if (event.key === 'Escape') {
        const openModal = document.querySelector('.modal.show');
        if (openModal) {
            const modal = bootstrap.Modal.getInstance(openModal);
            if (modal) modal.hide();
        }
    }
});

// Motivation functions
async function getNewMotivation() {
    const motivationText = document.getElementById('motivationText');
    if (!motivationText) return;

    try {
        const response = await fetch('/get_motivation');
        if (!response.ok) throw new Error('Failed to fetch motivation');
        
        const data = await response.json();
        
        // Build the motivation content
        let content = `<div class="motivation-quote">`;
        
        // Add streak badge if exists
        if (data.streak > 0) {
            content += `
                <div class="mb-2">
                    <span class="badge bg-success">
                        <i class="fas fa-fire me-1"></i>${data.streak} Day Streak
                    </span>
                </div>
            `;
        }
        
        // Add performance indicator if exists
        if (data.performance !== null) {
            const performanceColor = data.performance >= 80 ? 'success' : 
                                   data.performance >= 60 ? 'warning' : 'danger';
            content += `
                <div class="mb-2">
                    <span class="badge bg-${performanceColor}">
                        <i class="fas fa-chart-line me-1"></i>${data.performance}% Week Avg
                    </span>
                </div>
            `;
        }
        
        // Add the motivation message
        content += `
            <div class="mb-2"><i class="fas fa-star text-warning"></i></div>
            <p class="small mb-0 fw-bold">${data.motivation}</p>
        `;
        
        // Add quiz count if exists
        if (data.quizCount > 0) {
            content += `
                <div class="mt-2">
                    <small class="text-muted">
                        <i class="fas fa-check-circle me-1"></i>${data.quizCount} quiz${data.quizCount > 1 ? 'zes' : ''} completed this week
                    </small>
                </div>
            `;
        }
        
        content += `</div>`;
        
        // Update content with animation
        motivationText.style.opacity = '0';
        setTimeout(() => {
            motivationText.innerHTML = content;
            motivationText.style.opacity = '1';
        }, 300);
        
    } catch (error) {
        console.error('Error loading motivation:', error);
        motivationText.innerHTML = `
            <div class="motivation-quote">
                <div class="mb-2"><i class="fas fa-star text-warning"></i></div>
                <p class="small mb-0">🌟 Keep pushing forward! Every physics problem solved brings you closer to mastery! 💪</p>
            </div>
        `;
    }
}

// Export utilities for use in other files
window.PhysicsApp = {
    showLoading,
    hideLoading,
    showPhysicsLoading,
    showToast,
    makePhysicsAPICall,
    PhysicsStorage,
    animatePhysicsElement,
    formatPhysicsExpression,
    PhysicsProgressTracker,
    QuizUtilities,
    PhysicsTheme,
    StudySessionTracker,
    PHYSICS_EMOJIS,
    getNewMotivation  // Add the new function to the exports
};
