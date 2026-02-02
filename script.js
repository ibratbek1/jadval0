// DOM elementlari
const projectsGrid = document.getElementById('projectsGrid');
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('i');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mainNav = document.getElementById('mainNav');
const contactForm = document.getElementById('contactForm');

// Loyihalar ma'lumotlari - HAR BIR LOYIHA UCHUN ALI OXIRGI KODLAR
const projects = [
    {
        id: 1,
        title: "Maktab Dars Jadvali",
        description: "9-sinf o'quvchilari uchun interaktiv dars jadvali ilovasi. Har bir kun uchun dars vaqtlari, o'qituvchilar va xonalar ko'rsatilgan. Tema o'zgartirish va haftalarni o'zgartirish imkoniyati.",
        image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80",
        technologies: ["HTML", "CSS", "JavaScript", "Responsive Design"],
        demoLink: "javascript:openProject(1)", // JavaScript funksiyasini chaqiramiz
        codeLink: "javascript:showProjectCode(1)"
    },
    {
        id: 2,
        title: "Maktab Oshxonasi Menyusi",
        description: "Premium maktab oshxonasi menyusi. Nonushta, tushlik, kechki ovqat va ichimliklar bo'limlari. Chiroyli dizayn va ovqatlar haqida batafsil ma'lumot.",
        image: "https://images.unsplash.com/photo-1606857521015-7f9fcf423740?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80",
        technologies: ["HTML", "CSS", "JavaScript", "UI/UX Design"],
        demoLink: "javascript:openProject(2)",
        codeLink: "javascript:showProjectCode(2)"
    },
    {
        id: 3,
        title: "Online Kutubxona Katalogi",
        description: "Digital kutubxona katalogi tizimi. 50,000+ kitob, jurnallar va ilmiy maqolalar. Kitoblarni kategorya, muallif va yili bo'yicha filtrlash. PDF ko'ruvchi bilan integrasiya.",
        image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1856&q=80",
        technologies: ["HTML", "CSS", "JavaScript", "Local Storage", "PDF Viewer"],
        demoLink: "javascript:openProject(3)",
        codeLink: "javascript:showProjectCode(3)"
    },
    {
        id: 4,
        title: "O'quvchilar Reyting Baholash Tizimi",
        description: "O'quvchilarni fanlar bo'yicha baholash va reyting tizimi. Har bir o'quvchi uchun statistika, o'rtacha baho va reyting. Excel formatida natijalarni yuklab olish imkoniyati.",
        image: "https://images.unsplash.com/photo-1524178234883-043d5c3f3cf4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1771&q=80",
        technologies: ["HTML", "CSS", "JavaScript", "Data Visualization", "Excel Export"],
        demoLink: "javascript:openProject(4)",
        codeLink: "javascript:showProjectCode(4)"
    },
    {
        id: 5,
        title: "E-commerce Veb Sayt",
        description: "To'liq funksionalli onlayn do'kon. Foydalanuvchilar mahsulotlarni qidirish, savatga qo'shish va xarid qilish imkoniyatiga ega. Admin paneli va mijozlar boshqaruvi.",
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80",
        technologies: ["HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB"],
        demoLink: "javascript:openProject(5)",
        codeLink: "javascript:showProjectCode(5)"
    },
    {
        id: 6,
        title: "Task Management Ilova",
        description: "Vazifalarni boshqarish ilovasi. Foydalanuvchilar vazifalar yaratish, tahrirlash, bajarilgan deb belgilash va filtrlash imkoniyatiga ega. Real vaqtda yangilanish.",
        image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1760&q=80",
        technologies: ["HTML", "CSS", "JavaScript", "Vue.js", "Firebase", "PWA"],
        demoLink: "javascript:openProject(6)",
        codeLink: "javascript:showProjectCode(6)"
    }
];

// Loyihalarni ochish funksiyasi
function openProject(projectId) {
    // Yangi sahifa ochish
    const newWindow = window.open('', '_blank');
    