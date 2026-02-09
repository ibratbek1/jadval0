// Loyihalar ma'lumotlari
const projects = [
    {
        id: 1,
        title: "Maktab Dars Jadvali",
        description: "9-sinf o'quvchilari uchun interaktiv dars jadvali ilovasi.",
        image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80",
        technologies: ["HTML", "CSS", "JavaScript", "Responsive Design"],
        demoLink: "https://ibratbek1.github.io/jadval1/", // GitHub Pages linki
        codeLink: "https://github.com/ibratbek1/dars-jadvali" // GitHub repo linki
    },
    {
        id: 2,
        title: "Maktab Oshxonasi Menyusi",
        description: "Premium maktab oshxonasi menyusi.",
        image: "https://images.unsplash.com/photo-1606857521015-7f9fcf423740?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80",
        technologies: ["HTML", "CSS", "JavaScript", "UI/UX Design"],
        demoLink: "https://ibratbek1.github.io/maktab-oshxonasi", // GitHub Pages linki
        codeLink: "https://github.com/ibratbek1/maktab-oshxonasi" // GitHub repo linki
    },
    {
        id: 3,
        title: "Online Kutubxona Katalogi",
        description: "Digital kutubxona katalogi tizimi.",
        image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1856&q=80",
        technologies: ["HTML", "CSS", "JavaScript", "Local Storage", "PDF Viewer"],
        demoLink: "https://ibratbek1.github.io/library", // GitHub Pages linki
        codeLink: "https://github.com/ibratbek1/library" // GitHub repo linki
    },
    {
        id: 4,
        title: "O'quvchilar Reyting Baholash Tizimi",
        description: "O'quvchilarni fanlar bo'yicha baholash va reyting tizimi.",
        image: "https://images.unsplash.com/photo-1524178234883-043d5c3f3cf4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1771&q=80",
        technologies: ["HTML", "CSS", "JavaScript", "Data Visualization", "Excel Export"],
        demoLink: "https://ibratbek1.github.io/reyting-tizimi", // GitHub Pages linki
        codeLink: "https://github.com/ibratbek1/reyting-tizimi" // GitHub repo linki
    },
    {
        id: 5,
        title: "E-commerce Veb Sayt",
        description: "To'liq funksionalli onlayn do'kon.",
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80",
        technologies: ["HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB"],
        demoLink: "https://ibratbek1.github.io/ecommerce", // GitHub Pages linki
        codeLink: "https://github.com/ibratbek1/ecommerce" // GitHub repo linki
    },
    {
        id: 6,
        title: "Task Management Ilova",
        description: "Vazifalarni boshqarish ilovasi.",
        image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1760&q=80",
        technologies: ["HTML", "CSS", "JavaScript", "Vue.js", "Firebase", "PWA"],
        demoLink: "https://ibratbek1.github.io/task-manager", // GitHub Pages linki
        codeLink: "https://github.com/ibratbek1/task-manager" // GitHub repo linki
    }
];

// DOM elementlari
const projectsGrid = document.getElementById('projectsGrid');
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('i');
const mobileMenuBtn = document.getElementById('mobileMenuBtn'); // ID ni to'g'irladim
const mainNav = document.getElementById('mainNav');
const contactForm = document.getElementById('contactForm');