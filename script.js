
// --- 1. LE DICTIONNAIRE UNIQUE (COMPLET : TOUT LE SITE) ---
const translations = {
    fr: {
        // Nav & Hero
        nav_home: "Accueil", nav_about: "À Propos", nav_services: "Services", nav_approach: "Approche", nav_contact: "Contact",
        hero_title: "Votre Partenaire de Croissance",
        hero_subtitle: "Services de Conseil et d'Orientation",
        btn_discover: "Explorer nos Services",
        services_title: "Nos Catégories Fonctionnelles",
        click_info: "Cliquez pour voir les détails",

        // Section À Propos
        why_title: "Pourquoi nous choisir ?",
        about_intro: "Yakerah Creations est votre partenaire stratégique pour une croissance durable à Bukavu et à l'international.",
        mini_list_1: "Expertise locale & Standards mondiaux",
        mini_list_2: "Accompagnement de proximité",
        btn_learn_more: "En savoir plus sur nous",
        stat_1_val: "5+", stat_1_label: "Expertises",
        stat_2_val: "100%", stat_2_label: "Client-Centré",

        // Section Approche
        approach_title: "Notre Méthodologie",
        step_1_t: "Analyse", step_2_t: "Participatif", step_3_t: "Sur-mesure", step_4_t: "Solution",
        btn_approach_detail: "Détails de notre approche",

        // Section Contact & Formulaire
        contact_info_title: "Coordonnées",
        ph_name: "Nom Complet",
        ph_email: "Email Professionnel",
        ph_msg: "Votre projet...",
        btn_send: "ENVOYER LE MESSAGE",

        // Footer
        footer_desc: "Votre partenaire de croissance spécialisé dans le conseil, la formation et l'accompagnement stratégique. Nous transformons vos visions en résultats concrets à Bukavu et à l'international.",
        footer_nav_title: "Navigation",
        footer_contact_title: "Contactez-nous",
        footer_rights: "Tous droits réservés.",
        
        // Données des Services
        categories: [
            {
                title: "Formation et Renforcement des Capacités",
                icon: "fa-chalkboard-teacher",
                subs: ["Conception et gestion de projet", "Développement du leadership et de la personnalité", "Gestion dans une perspective globale", "Relations publiques et communications", "Stratégie et planification d'entreprise", "Développement et gestion de l'entrepreneuriat", "Solutions de branding et de marketing"]
            },
            {
                title: "Solutions et Services de Conseil",
                icon: "fa-handshake",
                subs: ["Création et développement de concepts", "Rédaction de propositions", "Solutions de Suivi et Évaluation (M&E)", "Développement, conception, gestion et reporting de projet", "Relations publiques et services de liaison"]
            },
            {
                title: "Coaching de Vie et Mentorat",
                icon: "fa-user-graduate",
                subs: ["Incubation entrante et sortante", "Coaching de vie et mentorat", "Renforcement des capacités"]
            },
            {
                title: "Services de Développement Commercial",
                icon: "fa-chart-line",
                subs: ["Incubation d'entreprises", "Solutions de branding et de marketing"]
            }
        ]
    },
    en: {
        // Nav & Hero
        nav_home: "Home", nav_about: "About Us", nav_services: "Services", nav_approach: "Approach", nav_contact: "Contact",
        hero_title: "Your Growth Partner",
        hero_subtitle: "Consulting and Advisory Services",
        btn_discover: "Explore our Services",
        services_title: "Our Functional Categories",
        click_info: "Click to see details",

        // Section About
        why_title: "Why Choose Us?",
        about_intro: "Yakerah Creations is your strategic partner for sustainable growth in Bukavu and internationally.",
        mini_list_1: "Local Expertise & Global Standards",
        mini_list_2: "Proximity Support",
        btn_learn_more: "Learn more about us",
        stat_1_val: "5+", stat_1_label: "Expertise fields",
        stat_2_val: "100%", stat_2_label: "Client-Centric",

        // Section Approach
        approach_title: "Our Methodology",
        step_1_t: "Analysis", step_2_t: "Participatory", step_3_t: "Tailor-made", step_4_t: "Solution",
        btn_approach_detail: "Our approach details",

        // Section Contact & Form
        contact_info_title: "Contact Info",
        ph_name: "Full Name",
        ph_email: "Professional Email",
        ph_msg: "Your project...",
        btn_send: "SEND MESSAGE",

        // Footer
        footer_desc: "Your growth partner specialized in consulting, training, and strategic support. We transform your visions into concrete results in Bukavu and internationally.",
        footer_nav_title: "Navigation",
        footer_contact_title: "Contact Us",
        footer_rights: "All rights reserved.",
        
        // Données des Services
        categories: [
            {
                title: "Training and Capacity Enhancement",
                icon: "fa-chalkboard-teacher",
                subs: ["Project Design and Management", "Leadership & Personality Development", "Management in Global Perspective", "Public Relations & Communications", "Corporate Strategy & Planning", "Entrepreneurship Development and Management", "Branding and Marketing Solutions"]
            },
            {
                title: "Consulting Solutions & Services",
                icon: "fa-handshake",
                subs: ["Concept Creation and Development", "Proposal writing", "M&E Solutions", "Project Development, Design, Management and Reporting", "Public Relations and Liaison Services"]
            },
            {
                title: "Life Coaching and Mentorship",
                icon: "fa-user-graduate",
                subs: ["Inbound and outbound Incubation", "Life coaching and Mentoring", "Capacity Enhancement"]
            },
            {
                title: "Business Development Services",
                icon: "fa-chart-line",
                subs: ["Business Incubation", "Branding and Marketing Solutions"]
            }
        ]
    }
};

// --- 2. LOGIQUE SYSTÈME ---
let currentLang = localStorage.getItem('selectedLang') || 'fr';
const AUTH_ADMINS = ["michelinekalehezo@gmail.com", "kelly@leadershipgroup.co.ke"];
const AUTH_PASS = "2026";

document.addEventListener('DOMContentLoaded', () => {
    const switcher = document.getElementById('langSwitcher');
    if(switcher) switcher.value = currentLang;

    render();

    if(switcher) {
        switcher.addEventListener('change', (e) => {
            currentLang = e.target.value;
            localStorage.setItem('selectedLang', currentLang);
            render();
        });
    }
});

// --- 3. FONCTION DE RENDU UNIFIÉE (Traduit absolument tout) ---
function render() {
    const data = translations[currentLang];

    // Mise à jour des éléments avec [data-key] (Nav, Hero, About, Approach, Footer)
    document.querySelectorAll('[data-key]').forEach(el => {
        const key = el.getAttribute('data-key');
        if (data[key]) {
            // Si l'élément contient une icône <i> (ex: listes ou boutons), on préserve l'icône
            if (el.querySelector('i')) {
                const iconHTML = el.querySelector('i').outerHTML;
                el.innerHTML = iconHTML + ' ' + data[key];
            } else {
                el.textContent = data[key];
            }
        }
    });

    // Traduction des Placeholders du formulaire (Nom, Email, Message)
    document.querySelectorAll('[data-placeholder]').forEach(el => {
        const key = el.getAttribute('data-placeholder');
        if (data[key]) {
            el.placeholder = data[key];
        }
    });

    // Mise à jour spécifique Hero
    if(document.getElementById('hero-title')) document.getElementById('hero-title').textContent = data.hero_title;
    if(document.getElementById('hero-subtitle')) document.getElementById('hero-subtitle').textContent = data.hero_subtitle;

    // Génération dynamique des cartes de services
    const grid = document.getElementById('services-grid');
    if(grid) {
        grid.innerHTML = '';
        data.categories.forEach(cat => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <i class="fas ${cat.icon} fa-3x"></i>
                <h3>${cat.title}</h3>
                <p class="click-hint">${data.click_info}</p>
            `;
            card.onclick = () => openModal(cat.title, cat.subs);
            grid.appendChild(card);
        });
    }
}

// --- 4. FENÊTRE MODALE & ADMIN & MENU ---
function openModal(title, subs) {
    const modal = document.getElementById('modal');
    document.getElementById('modal-title').textContent = title;
    const list = document.getElementById('modal-list');
    list.innerHTML = subs.map(s => `<li><i class="fas fa-check-circle"></i> ${s}</li>`).join('');
    modal.style.display = 'flex';
}

function closeModal() {
    document.getElementById('modal').style.display = 'none';
}

function openLogin() {
    if(document.body.classList.contains('admin-role')) {
        document.body.classList.remove('admin-role');
        alert("Déconnecté");
        location.reload();
    } else {
        document.getElementById('loginModal').style.display = 'flex';
    }
}

function attemptLogin() {
    const email = document.getElementById('adminEmail').value.toLowerCase().trim();
    const pass = document.getElementById('adminPass').value;
    if(AUTH_ADMINS.includes(email) && pass === AUTH_PASS) {
        document.body.classList.add('admin-role');
        document.getElementById('loginModal').style.display = 'none';
        document.getElementById('roleToggle').textContent = "Quitter Admin (" + email.split('@')[0] + ")";
        alert("Accès autorisé.");
    } else {
        alert("Accès refusé.");
    }
}

const contactForm = document.getElementById('contactForm');
if(contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value;
        alert("Merci " + name + ", votre message a été envoyé !");
        contactForm.reset();
    });
}

const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.getElementById('nav-links');
if(mobileMenu && navLinks) {
    mobileMenu.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileMenu.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });
    
    document.querySelectorAll('.nav-links li a').forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = mobileMenu.querySelector('i');
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
        });
    });
}
  const firebaseConfig = {
  apiKey: "AIzaSyCldpVJpp13jVPkM60CZXUKL8xIZ50uHYM", // Vérifie bien chaque caractère ici
  authDomain: "yakerah-creations.firebaseapp.com",
  projectId: "yakerah-creations",
  storageBucket: "yakerah-creations.firebasestorage.app",
  messagingSenderId: "910901739207",
  appId: "1:910901739207:web:179c94a01eca6962ab88e2"
};
  // Initialisation
  firebase.initializeApp(firebaseConfig);
  const auth = firebase.auth();
  const db = firebase.firestore();
  const storage = firebase.storage();

  console.log("Projet ID configuré :", firebaseConfig.projectId);
console.log("Clé API utilisée :", firebaseConfig.apiKey);
  

  // --- CONNEXION FIREBASE ---
async function attemptLogin() {
    const email = document.getElementById('adminEmail').value;
    const pass = document.getElementById('adminPass').value;

    try {
        // 1. Authentification
        const userCredential = await auth.signInWithEmailAndPassword(email, pass);
        const user = userCredential.user;

        // 2. Vérification du rôle dans Firestore
        const userDoc = await db.collection('users').doc(user.uid).get();
        
        if (userDoc.exists && userDoc.data().role === 'admin') {
            document.body.classList.add('admin-role');
            document.getElementById('loginModal').style.display = 'none';
            alert(`Bienvenue ${userDoc.data().name} !`);
            loadDashboardData(); // Charger les messages du formulaire
        } else {
            alert("Accès refusé : Vous n'êtes pas administrateur.");
            auth.signOut();
        }
    } catch (error) {
        alert("Erreur : " + error.message);
    }
}
