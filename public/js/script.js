// Mobile Menu Toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const mobileMenu = document.getElementById('mobileMenu');

mobileMenuToggle.addEventListener('click', () => {
    mobileMenuToggle.classList.toggle('active');
    mobileMenu.classList.toggle('active');
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!mobileMenuToggle.contains(e.target) && !mobileMenu.contains(e.target)) {
        mobileMenuToggle.classList.remove('active');
        mobileMenu.classList.remove('active');
    }
});

// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
    themeToggle.classList.toggle('light');
    document.body.classList.toggle('light-theme');
});

// Scroll Progress Bar
const scrollProgress = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    scrollProgress.style.width = scrolled + '%';

    // Add scrolled class to navbar
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Active link highlighting
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', function () {
        navLinks.forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});




// Generater 

const form = document.getElementById("form");
const prompt = document.getElementById("prompt");
const defaultPrompt = document.getElementById("default-prompt");
let loading = false;
let generate = false;

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    loading = true;
    if (generate == false) {
        generate = true;
        defaultPrompt.style.display = "none";
    }
    const text = e.target.prompt.value;
    // User Message
    const userMessage = document.createElement("div");
    userMessage.className = "message user";

    userMessage.innerHTML = `<p>${text}</p>`;
    prompt.appendChild(userMessage);

    // AI Response
    const response = await puter.ai.chat(text);

    const aiMessage = document.createElement("div");
    aiMessage.className = "message ai";



    aiMessage.innerHTML = `
    <div class="ai-message">
        ${marked.parse(response.message.content)}
    </div>
`;
    prompt.appendChild(aiMessage);

    // Auto Scroll
    prompt.scrollTop = prompt.scrollHeight;
    loading = false;
    e.target.prompt.value = '';
})



