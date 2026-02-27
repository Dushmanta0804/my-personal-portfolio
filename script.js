// Portfolio JavaScript for Dushmanta Dalai - AI Software Developer & AIML Engineer

// DOM Elements
const preloader = document.getElementById('preloader');
const navbar = document.querySelector('.navbar');
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.querySelectorAll('.nav-link');
const aiFloatBtn = document.getElementById('aiFloatBtn');
const aiAssistant = document.getElementById('aiAssistant');
const aiToggle = document.getElementById('aiToggle');
const aiChat = document.getElementById('aiChat');
const aiInput = document.getElementById('aiInput');
const aiSend = document.getElementById('aiSend');
const projectModal = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');
const modalBody = document.getElementById('modalBody');
const contactForm = document.getElementById('contactForm');

// Project Data
const projects = {
    'buddy-bot': {
        title: 'Buddy Bot - AI Chat Assistant',
        image: 'assets/projects/buddy-bot.jpg',
        tech: ['Python', 'Natural Language Processing', 'Transformers', 'BERT', 'Flask', 'React'],
        description: 'Advanced AI chatbot with contextual understanding and personalized responses for customer support and user engagement.',
        features: [
            'Contextual conversation memory for coherent dialogue',
            'Sentiment analysis for emotional intelligence',
            'Multi-intent recognition and response generation',
            'Integration with external APIs for real-time information',
            'Voice recognition and text-to-speech capabilities'
        ],
        challenges: [
            'Maintaining context across long conversations',
            'Handling ambiguous user queries effectively',
            'Ensuring responses are contextually appropriate',
            'Scaling for multiple concurrent users'
        ],
        impact: 'Deployed in customer service scenarios, reducing response time by 70% and improving user satisfaction scores by 45%.',
        github: '#',
        demo: '#'
    },
    'disease-detection': {
        title: 'AI-Powered Disease Detection System',
        image: 'assets/projects/disease-detection.jpg',
        tech: ['Deep Learning', 'Medical Imaging', 'CNN', 'TensorFlow', 'Keras', 'OpenCV'],
        description: 'Computer vision system for early detection of diseases from medical images with high accuracy and explainable AI features.',
        features: [
            'Multi-class disease classification from X-rays and scans',
            'Heatmap visualization for explainable AI decisions',
            'Confidence scoring for diagnostic recommendations',
            'Integration with hospital management systems',
            'Real-time processing for immediate results'
        ],
        challenges: [
            'Limited medical imaging datasets for training',
            'Ensuring high accuracy for critical medical decisions',
            'Providing explainable AI for medical professionals',
            'Compliance with healthcare data regulations'
        ],
        impact: 'Achieved 94% accuracy in preliminary testing, potentially reducing diagnostic time from days to minutes.',
        github: '#',
        demo: '#'
    },
    'movie-recommender': {
        title: 'Movie Recommendation System',
        image: 'assets/projects/movie-recommender.jpg',
        tech: ['Python', 'Machine Learning', 'Collaborative Filtering', 'Data Analysis', 'Pandas', 'NumPy'],
        description: 'Built a sophisticated ML-based recommendation engine using collaborative filtering algorithms to provide personalized movie suggestions.',
        features: [
            'Implemented collaborative filtering with user-item interactions',
            'Designed comprehensive preprocessing pipeline for data cleaning',
            'Created scalable ML workflow architecture',
            'Developed similarity-based recommendation algorithms',
            'Integrated user feedback mechanisms for continuous improvement'
        ],
        challenges: [
            'Handling sparse user-item interaction matrices',
            'Implementing efficient similarity calculations for large datasets',
            'Designing scalable architecture for real-time recommendations',
            'Addressing cold-start problems for new users and items'
        ],
        impact: 'The system successfully improved user engagement by 40% and provided accurate recommendations with 85% user satisfaction rate.',
        github: '#',
        demo: '#'
    },
    'soil-health': {
        title: 'Smart Soil Health Inspector',
        image: 'assets/projects/soil-health.jpg',
        tech: ['Computer Vision', 'AI Agriculture', 'Image Classification', 'Sensor Fusion', 'TensorFlow', 'OpenCV'],
        description: 'AI-based crop health detection system combining image analysis and sensor data for real-world agricultural applications.',
        features: [
            'Image-based crop health classification using CNN models',
            'Integration with IoT sensors for environmental data',
            'Real-time health monitoring and alerts',
            'Historical data analysis for trend identification',
            'Mobile-friendly interface for field use'
        ],
        challenges: [
            'Variability in lighting and environmental conditions',
            'Integration of multiple sensor data streams',
            'Real-time processing requirements in field conditions',
            'Accurate classification across different crop types and diseases'
        ],
        impact: 'Piloted with local farmers, the system reduced crop loss by 30% and improved yield prediction accuracy by 60%.',
        github: '#',
        demo: '#'
    }
};

// AI Assistant Responses
const aiResponses = {
    'skills': 'Dushmanta has strong technical skills in Python, Java, Machine Learning, TensorFlow, Scikit-learn, and Data Analysis. He also excels in soft skills like Leadership, Problem Solving, Innovation, and Collaboration.',
    'projects': 'Dushmanta has worked on four innovative projects: 1) Buddy Bot - an AI chat assistant with NLP and contextual understanding, 2) AI-Powered Disease Detection System for medical imaging, 3) Movie Recommendation System using collaborative filtering, and 4) Smart Soil Health Inspector for agriculture.',
    'buddy bot': 'Buddy Bot is an advanced AI chatbot with contextual understanding and personalized responses. It features sentiment analysis, multi-intent recognition, and integration with external APIs for real-time information.',
    'disease detection': 'The AI-Powered Disease Detection System uses computer vision and deep learning to analyze medical images with high accuracy. It includes heatmap visualization for explainable AI decisions and confidence scoring for diagnostic recommendations.',
    'education': 'Dushmanta is pursuing B.Tech in Computer Science with specialization in Artificial Intelligence and Machine Learning from 2020-2024.',
    'experience': 'Dushmanta has experience as an AIML Intern (2023-2024) where he developed classification models and recommendation systems. He is currently working as a Junior Assistant since 2025.',
    'research': 'Dushmanta is interested in Explainable AI, Recommendation Systems, AI for Agriculture, Scalable ML Architectures, Model Optimization, and currently exploring LLM Fine-Tuning techniques for domain-specific applications.',
    'llm': 'Dushmanta is currently exploring Large Language Model fine-tuning techniques to improve performance for domain-specific applications and specialized use cases.',
    'contact': 'You can contact Dushmanta at dushmanta.dalai@example.com, phone +91 98765 43210, or connect with him on LinkedIn and GitHub.',
    'resume': 'You can download Dushmanta\'s resume by clicking the "Download Resume" button in the hero section.',
    'default': 'I can help you learn about Dushmanta\'s skills, projects, education, experience, and research interests. Just ask me about any of these topics!'
};

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    initPreloader();
    initNavigation();
    initScrollAnimations();
    initAIAssistant();
    initProjectModals();
    initContactForm();
    initParticles();
});

// Preloader
function initPreloader() {
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }, 1000);
    });
}

// Navigation
function initNavigation() {
    // Mobile Menu Toggle
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Close mobile menu when clicking on links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // Scroll effect on header
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(15, 17, 21, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.background = 'rgba(15, 17, 21, 0.8)';
            navbar.style.backdropFilter = 'blur(10px)';
        }
    });
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements with fade-in class
    document.querySelectorAll('.fade-in').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Observe skill progress bars
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target.querySelector('.progress-bar');
                if (progressBar) {
                    const width = progressBar.style.width;
                    progressBar.style.width = '0';
                    setTimeout(() => {
                        progressBar.style.width = width;
                    }, 300);
                }
            }
        });
    }, observerOptions);

    document.querySelectorAll('.skill-card').forEach(card => {
        progressObserver.observe(card);
    });
}

// AI Assistant
function initAIAssistant() {
    // Toggle AI Assistant
    aiFloatBtn.addEventListener('click', () => {
        aiAssistant.classList.add('active');
        aiFloatBtn.style.display = 'none';
    });

    aiToggle.addEventListener('click', () => {
        aiAssistant.classList.remove('active');
        aiFloatBtn.style.display = 'flex';
    });

    // AI Chat functionality
    aiSend.addEventListener('click', () => {
        sendMessage();
    });

    aiInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    // Initial welcome message
    setTimeout(() => {
        addAIMessage("Hello! I'm your AI assistant. I can help you learn about Dushmanta's skills, projects, education, and experience. What would you like to know?");
    }, 1000);
}

function sendMessage() {
    const message = aiInput.value.trim();
    if (message === '') return;

    // Add user message
    addUserMessage(message);
    
    // Process AI response
    setTimeout(() => {
        const response = getAIResponse(message);
        addAIMessage(response);
    }, 1000);

    aiInput.value = '';
}

function addUserMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'ai-message user-message';
    messageDiv.innerHTML = `
        <div class="message-content user-content">${message}</div>
        <div class="user-avatar"></div>
    `;
    aiChat.appendChild(messageDiv);
    aiChat.scrollTop = aiChat.scrollHeight;
}

function addAIMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'ai-message';
    messageDiv.innerHTML = `
        <div class="ai-avatar-bubble"></div>
        <div class="message-content typing-animation">${message}</div>
    `;
    aiChat.appendChild(messageDiv);
    aiChat.scrollTop = aiChat.scrollHeight;

    // Remove typing animation class after a short delay
    setTimeout(() => {
        messageDiv.querySelector('.message-content').classList.remove('typing-animation');
    }, 100);
}

function getAIResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('skill') || lowerMessage.includes('technology') || lowerMessage.includes('tech')) {
        return aiResponses.skills;
    } else if (lowerMessage.includes('project') || lowerMessage.includes('work')) {
        return aiResponses.projects;
    } else if (lowerMessage.includes('education') || lowerMessage.includes('degree') || lowerMessage.includes('college')) {
        return aiResponses.education;
    } else if (lowerMessage.includes('experience') || lowerMessage.includes('job') || lowerMessage.includes('work')) {
        return aiResponses.experience;
    } else if (lowerMessage.includes('research') || lowerMessage.includes('interest') || lowerMessage.includes('study')) {
        return aiResponses.research;
    } else if (lowerMessage.includes('contact') || lowerMessage.includes('email') || lowerMessage.includes('phone')) {
        return aiResponses.contact;
    } else if (lowerMessage.includes('resume') || lowerMessage.includes('cv')) {
        return aiResponses.resume;
    } else if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
        return "Hello! How can I help you learn about Dushmanta's portfolio today?";
    } else {
        return aiResponses.default;
    }
}

// Project Modals
function initProjectModals() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            const projectId = card.dataset.project;
            openProjectModal(projectId);
        });
    });

    modalClose.addEventListener('click', closeProjectModal);
    
    // Close modal when clicking outside
    projectModal.addEventListener('click', (e) => {
        if (e.target === projectModal) {
            closeProjectModal();
        }
    });

    // Keyboard support
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && projectModal.classList.contains('active')) {
            closeProjectModal();
        }
    });
}

function openProjectModal(projectId) {
    const project = projects[projectId];
    if (!project) return;

    modalBody.innerHTML = `
        <div class="modal-header">
            <h2>${project.title}</h2>
            <div class="modal-tech">
                ${project.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
            </div>
        </div>
        <div class="modal-content">
            <div class="modal-image">
                <img src="${project.image}" alt="${project.title}" onerror="this.style.display='none'">
            </div>
            <div class="modal-description">
                <h3>Project Overview</h3>
                <p>${project.description}</p>
                
                <h3>Key Features</h3>
                <ul>
                    ${project.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
                
                <h3>Challenges & Solutions</h3>
                <ul>
                    ${project.challenges.map(challenge => `<li>${challenge}</li>`).join('')}
                </ul>
                
                <h3>Impact & Results</h3>
                <p>${project.impact}</p>
                
                <div class="modal-actions">
                    <a href="${project.github}" class="btn btn-primary" ${project.github === '#' ? 'disabled' : ''}>GitHub Repository</a>
                    <a href="${project.demo}" class="btn btn-secondary" ${project.demo === '#' ? 'disabled' : ''}>Live Demo</a>
                </div>
            </div>
        </div>
    `;

    projectModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
    projectModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Contact Form
function initContactForm() {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();

        // Basic validation
        if (!name || !email || !subject || !message) {
            showMessage('Please fill in all fields.', 'error');
            return;
        }

        if (!isValidEmail(email)) {
            showMessage('Please enter a valid email address.', 'error');
            return;
        }

        // Simulate form submission
        showMessage('Message sent successfully! I\'ll get back to you soon.', 'success');
        contactForm.reset();
    });
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showMessage(message, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message message-${type}`;
    messageDiv.textContent = message;
    
    const contactForm = document.querySelector('.contact-form');
    contactForm.appendChild(messageDiv);

    setTimeout(() => {
        messageDiv.remove();
    }, 3000);
}

// Particles Animation
function initParticles() {
    const particlesContainer = document.querySelector('.particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        createParticle(particlesContainer);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // Random position
    const size = Math.random() * 3 + 1;
    const posX = Math.random() * 100;
    const posY = Math.random() * 100;
    const duration = Math.random() * 15 + 10;
    
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${posX}%`;
    particle.style.top = `${posY}%`;
    particle.style.animationDuration = `${duration}s`;
    particle.style.animationDelay = `${Math.random() * 5}s`;
    
    container.appendChild(particle);
}

// Utility Functions
function debounce(func, wait = 20, immediate = true) {
    let timeout;
    return function executedFunction() {
        const context = this;
        const args = arguments;
        const later = () => {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add typing animation effect
function addTypingAnimation(element, text, delay = 100) {
    let i = 0;
    element.textContent = '';
    
    const timer = setInterval(() => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(timer);
        }
    }, delay);
}

// Performance optimization: throttle scroll events
window.addEventListener('scroll', debounce(() => {
    // Add active class to navigation based on scroll position
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}));

// Accessibility improvements
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab' && document.body.classList.contains('user-is-tabbing')) {
        document.body.classList.add('user-is-tabbing');
    }
});

window.addEventListener('mousedown', () => {
    document.body.classList.remove('user-is-tabbing');
});

// Export functions for potential external use
window.portfolio = {
    openProjectModal,
    closeProjectModal,
    addAIMessage,
    addUserMessage
};