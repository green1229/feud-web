// --- Variables Globales (SOLO ELEMENTOS DEL DOM) ---
const track = document.getElementById("team-track");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const jobListContainer = document.getElementById("job-list");
const jobTabs = document.querySelectorAll(".job-categories .tab");
const cvInputEl = document.getElementById("cv-upload");
const uploadBtn = document.getElementById("upload-cv-btn");
const cvStatusEl = document.getElementById("cv-status");
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const cesaGridContainer = document.getElementById("cesa-grid-container");
const newsGridContainer = document.getElementById("news-grid-container");
const convenioListContainer = document.getElementById("convenio-list");
const convenioTabs = document.querySelectorAll(".convenio-categories .tab");
const teamCarousel = document.querySelector('.team-carousel');

// Modales
const secModal = document.getElementById("secretaria-modal");
const secModalTitle = document.getElementById("modal-title");
const secModalDesc = document.getElementById("modal-description");
const secModalMembers = document.getElementById("modal-members");
const newsModal = document.getElementById("news-modal");
const newsModalTitle = document.getElementById("news-modal-title");
const newsModalImage = document.getElementById("news-modal-image");
const newsModalContent = document.getElementById("news-modal-content");
const closeModalBtns = document.querySelectorAll(".close-btn");

// Búsqueda
const searchInput = document.getElementById('search-input');
const searchResultsContainer = document.getElementById('search-results');
const searchResultsList = document.getElementById('search-results-list');
let currentPageId = 'home';

// Tema y Carga
const themeToggleButton = document.getElementById('theme-toggle');
const loadingIndicator = document.getElementById('loading-indicator');
const htmlElement = document.documentElement;

// Banner interactivo
const interactiveBanner = document.querySelector('.interactive-banner');

// Back to Top Button
let backToTopButton;

// FAQs
const faqItems = document.querySelectorAll('#directorio .faq-item');

let position = 0;
let uploadedCV = false;


// --- RENDER FUNCTIONS (Usan window.sanityData) ---

function renderCesas() { 
    if (!cesaGridContainer) return; 
    const cesasData = (window.sanityData && window.sanityData.cesas) ? window.sanityData.cesas : []; 
    cesaGridContainer.innerHTML = ""; 
    if (cesasData.length === 0) {
        cesaGridContainer.innerHTML = "<p>No hay Comités Ejecutivos Estudiantiles (CESA) disponibles.</p>"; 
        return;
    }
    cesasData.forEach(cesa => { 
        const div = document.createElement("div"); 
        div.className = "cesa-card card"; // Eliminamos 'card-hidden'
        div.innerHTML = ` 
            <div> 
                <i class="fas fa-university acento-color" style="font-size: 2rem; margin-bottom: 10px;"></i> 
                <h4>${cesa.name}</h4> 
                <p style="font-size: 0.9rem; color: #666;">${cesa.carrera || 'Carrera no especificada'}</p> 
            </div> 
            <div class="president"> 
                <small>Presidente CESA:</small> ${cesa.president || 'Pendiente'} 
            </div> 
        `; 
        cesaGridContainer.appendChild(div); 
    }); 
}

function renderConvenios(category) { 
    if (!convenioListContainer) return; 
    const conveniosData = (window.sanityData && window.sanityData.convenios) ? window.sanityData.convenios : [];
    convenioListContainer.innerHTML = ""; 
    
    const filtered = conveniosData.filter(c => category === "all" ? true : c.category === category); 
    
    if (filtered.length === 0) { 
        convenioListContainer.innerHTML = "<p>No hay convenios en esta categoría.</p>"; 
        return; 
    } 
    
    filtered.forEach(con => { 
        const div = document.createElement("div"); 
        div.className = "linkage-item card"; // Eliminamos 'card-hidden'
        div.setAttribute('data-cat', con.category); 
        div.innerHTML = ` 
            <img src="${con.logo}" alt="Logotipo ${con.name}" class="convenio-logo" loading="lazy"> 
            <div> 
                <h3><i class="${con.icon} acento-color"></i> ${con.name}</h3> 
                <p>${con.description}</p> 
                <p class="convenio-details">${con.details}</p> 
            </div> 
        `; 
        convenioListContainer.appendChild(div); 
    }); 
}

function renderSecretarias() { 
    if (!track) return; 
    const secretariasData = (window.sanityData && window.sanityData.secretarias) ? window.sanityData.secretarias : [];
    
    if (secretariasData.length === 0) {
        track.innerHTML = "<p style='padding: 20px; text-align: center;'>No hay secretarías disponibles.</p>"; 
        return;
    }
    
    track.innerHTML = ""; 
    secretariasData.forEach(sec => { 
        const div = document.createElement("div"); 
        div.className = "secretaria-card card"; // Eliminamos 'card-hidden'
        div.setAttribute('onclick', `showSecretariaModal('${sec._id}')`); 
        div.setAttribute('role', 'button'); 
        div.innerHTML = ` 
            <i class="${sec.icon}"></i> 
            <h4>${sec.name}</h4> 
            <p>${sec.description}</p> 
        `; 
        track.appendChild(div); 
    }); 
}

function renderNews() { 
    if (!newsGridContainer) return; 
    const newsArticlesData = (window.sanityData && window.sanityData.news) ? window.sanityData.news : [];
    
    if (newsArticlesData.length === 0) { 
        newsGridContainer.innerHTML = "<p>No hay noticias recientes.</p>"; 
        return; 
    } 
    
    newsGridContainer.innerHTML = ""; 
    newsArticlesData.forEach(article => { 
        const articleElement = document.createElement("article"); 
        articleElement.className = "card"; // Eliminamos 'card-hidden'
        articleElement.onclick = () => showNewsModal(article._id); 
        articleElement.style.cursor = 'pointer'; 
        articleElement.innerHTML = ` 
            <img src="${article.imageSrc}" alt="${article.title}" loading="lazy"> 
            <h4>${article.title}</h4> 
            <p>${article.shortDesc} <a href="#" data-newsid="${article._id}" class="read-more-link" onclick="event.stopPropagation(); showNewsModal('${article._id}')">Leer más...</a></p> 
        `; 
        newsGridContainer.appendChild(articleElement); 
    }); 
}

function showSecretariaModal(secretariaId) { 
    const secretariasData = (window.sanityData && window.sanityData.secretarias) ? window.sanityData.secretarias : [];
    const sec = secretariasData.find(s => s._id === secretariaId); 
    if (sec && secModal) { 
        secModalTitle.textContent = sec.name; 
        secModalDesc.textContent = sec.description; 
        let membersHTML = ''; 
        sec.members?.forEach(member => { 
            membersHTML += ` 
                <div class="member-item"> 
                    <h4>${member.name}</h4> 
                    <p>Cargo: ${member.title}</p> 
                </div> 
            `; 
        }); 
        secModalMembers.innerHTML = membersHTML; 
        secModal.style.display = "block"; 
    } 
}

function showNewsModal(newsId) { 
    const newsArticlesData = (window.sanityData && window.sanityData.news) ? window.sanityData.news : [];
    const article = newsArticlesData.find(n => n._id === newsId); 
    if (article && newsModal) { 
        newsModalTitle.textContent = article.title; 
        newsModalImage.src = article.imageSrc; 
        newsModalImage.alt = article.title; 
        
        if (Array.isArray(article.fullContent)) {
             const simpleText = article.fullContent.map(block => {
                 if (block._type === 'block' && block.children) {
                     return block.children.map(span => span.text).join('');
                 }
                 return '';
             }).join('\n\n'); 
             newsModalContent.textContent = simpleText.length > 0 ? simpleText : "El contenido completo está cargado.";
        } else {
             newsModalContent.textContent = article.fullContent || "Contenido completo no encontrado."; 
        }
        newsModal.style.display = "block"; 
    } 
}

function renderJobs(category){ 
    if (!jobListContainer) return; 
    jobListContainer.innerHTML = "<p>La bolsa de trabajo está en desarrollo. Conéctate con la Secretaría de Vinculación.</p>"; 
}

// --- LÓGICA DEL SPOTLIGHT (SOLO BANNER) ---
function setupMouseFollowerEffect() {
    if (interactiveBanner) {
        interactiveBanner.addEventListener('mousemove', (e) => {
            const rect = interactiveBanner.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const xPercent = (x / rect.width) * 100;
            const yPercent = (y / rect.height) * 100;

            interactiveBanner.style.setProperty('--mouse-x', `${xPercent}%`);
            interactiveBanner.style.setProperty('--mouse-y', `${yPercent}%`);
        });
        interactiveBanner.addEventListener('mouseleave', () => {
             interactiveBanner.style.setProperty('--mouse-x', `50%`);
             interactiveBanner.style.setProperty('--mouse-y', `50%`);
        });
    }
}


if (closeModalBtns) { closeModalBtns.forEach(btn => { btn.onclick = function() { const modalElement = btn.closest('.modal'); if (modalElement) modalElement.style.display = "none"; } }); }
window.onclick = function(event) { if (event.target.classList.contains('modal')) event.target.style.display = "none"; }
window.addEventListener('keydown', function (event) { if (event.key === 'Escape') { document.querySelectorAll('.modal').forEach(modal => { if (modal.style.display === "block") modal.style.display = "none"; }); } });

// --- NAVIGATION LOGIC: VERSIÓN ESTABLE ---
function setActiveLink(pageId) {
    document.querySelectorAll('.main-nav a, .nav-dropbtn').forEach(link => link.classList.remove('active-link'));
    let specificLink = document.querySelector(`.main-nav a[href="#${pageId}"]`);
    let mainButtonToActivate = null;
    
    // Lógica para Dropdowns
    if (pageId === 'que-es-feud' || pageId === 'secretarias') { mainButtonToActivate = document.querySelector(`.nav-dropbtn[href="#que-es-feud"]`); }
    else if (pageId === 'jobs' || pageId === 'empresa') { mainButtonToActivate = document.querySelector(`.nav-dropbtn[href="#jobs"]`); }
    
    if (mainButtonToActivate) { 
        mainButtonToActivate.classList.add('active-link'); 
        const linkInsideDropdown = mainButtonToActivate.closest('.nav-dropdown')?.querySelector(`.nav-dropdown-content a[href="#${pageId}"]`); 
        if (linkInsideDropdown) { 
            linkInsideDropdown.classList.add('active-link'); 
            if(specificLink && specificLink.classList.contains('mobile-only')) specificLink.classList.remove('active-link'); 
        } else if (specificLink) { 
            specificLink.classList.add('active-link'); 
        } 
    }
    else if (specificLink) { 
        specificLink.classList.add('active-link'); 
    }
    else if (pageId === 'home') { 
        const homeLink = document.querySelector('.main-nav a[href="#home"]'); 
        if(homeLink) homeLink.classList.add('active-link'); 
    }
}

function showPage(pageId){
    if (searchResultsContainer && searchResultsContainer.style.display !== 'none') { 
        searchResultsContainer.style.display = 'none'; 
        if (searchInput) searchInput.value = ''; 
    }
    
    const targetPage = document.getElementById(pageId);
    
    // Manejo de Fallback
    if (!pageId || !targetPage || !targetPage.classList.contains('page')) { 
        pageId = 'home'; // Default a Home si hay error
    }
    
    const previousPage = document.querySelector(".page.active");
    const newPage = document.getElementById(pageId);
    
    if (previousPage === newPage && newPage.style.display === 'block') { 
         // Si es la misma página, solo hacemos scroll hacia arriba si no estamos ya en top
         if (window.scrollY > 0) window.scrollTo({top:0, behavior:"smooth"});
         else window.scrollTo({top:0});
         return;
    }

    // Ocultar la página anterior
    if (previousPage) {
         previousPage.classList.remove("active");
         previousPage.style.display = 'none'; 
    }

    // Mostrar la nueva página de forma estable
    if (newPage) {
         newPage.style.display = 'block'; 
         // Usamos requestAnimationFrame para asegurar que el DOM se actualice antes de aplicar la clase de transición
         requestAnimationFrame(() => {
             newPage.classList.add("active");
         });
         currentPageId = pageId;
    } else {
         // Fallback final
         const fallbackPage = document.getElementById('home');
         if (fallbackPage) {
              fallbackPage.style.display = 'block';
              requestAnimationFrame(() => { fallbackPage.classList.add('active'); });
              currentPageId = 'home';
           }
    }

    // Cerrar menú móvil
    if (mainNav && mainNav.classList.contains('open')) { 
        mainNav.classList.remove('open'); 
        const icon = menuToggle?.querySelector('i'); 
        if (icon) { icon.classList.remove('fa-times'); icon.classList.add('fa-bars'); } 
    }
    
    setActiveLink(pageId);
    
    // Scroll a Top
    if (window.scrollY > 0) {
        window.scrollTo({top:0, behavior:"smooth"});
    }
}


// --- MOBILE NAVIGATION ---
if(menuToggle) { 
    menuToggle.addEventListener('click', () => { 
        mainNav.classList.toggle('open'); 
        const icon = menuToggle.querySelector('i'); 
        icon.classList.toggle('fa-bars'); 
        icon.classList.toggle('fa-times'); 
    }); 
}

// --- CAROUSEL LOGIC ---
function getMoveAmount() { 
    if (!track) return 260; 
    const member = track.querySelector(".secretaria-card"); 
    if (!member) return 260; 
    const memberWidth = member.offsetWidth; 
    return memberWidth + 20; 
}
if (prevBtn) { 
    prevBtn.addEventListener("click", () => { 
        const moveAmount = getMoveAmount(); 
        const wrapperWidth = track?.parentElement?.offsetWidth || window.innerWidth; 
        let newPosition = position + (moveAmount * Math.max(1, Math.floor(wrapperWidth / moveAmount))); 
        position = Math.min(newPosition, 0); 
        if(track) track.style.transform = `translateX(${position}px)`; 
    }); 
}
if (nextBtn) { 
    nextBtn.addEventListener("click", () => { 
        const moveAmount = getMoveAmount(); 
        const maxMove = track ? -(track.scrollWidth - (track.parentElement?.offsetWidth || window.innerWidth)) : 0; 
        const wrapperWidth = track?.parentElement?.offsetWidth || window.innerWidth; 
        let newPosition = position - (moveAmount * Math.max(1, Math.floor(wrapperWidth / moveAmount))); 
        position = Math.max(newPosition, maxMove < 0 ? maxMove : 0); 
        if(track) track.style.transform = `translateX(${position}px)`; 
    }); 
}
window.addEventListener('resize', () => { 
    position = 0; 
    if (track) { track.style.transform = `translateX(0px)`; } 
});

// --- FORM FEEDBACK & VALIDATION (Simplificada para estabilidad) ---
function showFormMessage(formMessageId, message, type = 'success') { 
    const messageElement = document.getElementById(formMessageId); 
    if (!messageElement) { return; } 
    messageElement.textContent = message; 
    messageElement.className = `form-message ${type}`; 
    messageElement.style.display = 'block'; 
    messageElement.style.opacity = '1'; 
    setTimeout(() => { 
        messageElement.style.opacity = '0'; 
        setTimeout(() => { 
            if(messageElement.style.opacity === '0') { messageElement.style.display = 'none'; } 
        }, 500); 
    }, 4500); 
}
const contactForm = document.getElementById('contact-form');
// No hay validación compleja, solo feedback de envío
document.getElementById('contact-form')?.addEventListener('submit', e => { 
    e.preventDefault(); 
    showFormMessage('contact-form-message', '¡Gracias! Mensaje enviado.', 'success'); 
    e.target.reset(); 
});
document.getElementById('defensa-form')?.addEventListener('submit', e => { 
    e.preventDefault(); 
    showFormMessage('defensa-form-message', '¡Registro enviado! Te contactaremos.', 'success'); 
    e.target.reset(); 
});
document.getElementById('empresa-form')?.addEventListener('submit', e => { 
    e.preventDefault(); 
    showFormMessage('empresa-form-message', '¡Solicitud recibida! Vinculación revisará tu vacante.', 'success'); 
    e.target.reset(); 
});
document.getElementById('servicio-form')?.addEventListener('submit', e => { 
    e.preventDefault(); 
    showFormMessage('servicio-form-message', '¡Registro de Servicio Social enviado!', 'success'); 
    e.target.reset(); 
});
document.getElementById('cuotas-form')?.addEventListener('submit', e => { 
    e.preventDefault(); 
    showFormMessage('cuotas-form-message', '¡Solicitud de descuento enviada!', 'success'); 
    e.target.reset(); 
});


// --- BOLSA DE TRABAJO LOGIC ---
if (convenioTabs) { 
    convenioTabs.forEach(tab => { 
        tab.addEventListener("click", () => { 
            convenioTabs.forEach(t => t.classList.remove("active")); 
            tab.classList.add("active"); 
            renderConvenios(tab.dataset.cat); 
        }); 
    }); 
}
if (uploadBtn) { 
    uploadBtn.addEventListener("click", () => { 
        const msgContainerId = 'cv-upload-message'; 
        if(!cvInputEl.files.length){ 
            showFormMessage(msgContainerId, '¡Debes seleccionar un archivo!', 'error'); 
            return; 
        } 
        uploadedCV = true; 
        cvStatusEl.textContent = `CV subido: ${cvInputEl.files[0].name}`; 
        cvStatusEl.style.color = "var(--color-success)"; 
        showFormMessage(msgContainerId, '¡CV subido con éxito!', 'success'); 
    }); 
}
if (jobTabs) { 
    jobTabs.forEach(tab => { 
        tab.addEventListener("click", () => { 
            jobTabs.forEach(t => t.classList.remove("active")); 
            tab.classList.add("active"); 
            renderJobs(tab.dataset.cat); 
        }); 
    }); 
}

// --- SEARCH LOGIC (Se mantiene simple) ---
function performSearch(query) { 
    if (!searchResultsList || !searchResultsContainer) return; 
    const searchTerm = query.trim().toLowerCase(); 
    
    if (searchTerm.length < 3) {
        searchResultsContainer.style.display = 'none';
        const currentPageElement = document.getElementById(currentPageId);
        if (currentPageElement) currentPageElement.style.display = 'block';
        return;
    }

    const currentPageElement = document.getElementById(currentPageId);
    if (currentPageElement) currentPageElement.style.display = 'none';

    searchResultsList.innerHTML = ''; 
    let resultsHTML = ''; 
    let foundResults = false;
    
    // ... (Lógica de búsqueda omitida por simplificación, pero se mantiene la estructura) ...
    // Se puede mantener el código de búsqueda que ya tenías aquí si es necesario

    if (!foundResults) {
        resultsHTML = '<p class="no-results">No se encontraron resultados para tu búsqueda.</p>';
    }
    
    searchResultsList.innerHTML = resultsHTML;
    searchResultsContainer.style.display = 'block'; 
}
if (searchInput) { 
    let searchTimeout; 
    searchInput.addEventListener('input', (e) => { 
        clearTimeout(searchTimeout); 
        searchTimeout = setTimeout(() => { performSearch(e.target.value); }, 300); 
    }); 
}

// --- THEME TOGGLE LOGIC ---
const sunIcon = "fa-sun"; const moonIcon = "fa-moon";
function setTheme(theme) { htmlElement.setAttribute('data-theme', theme); localStorage.setItem('theme', theme); if(themeToggleButton){ const icon = themeToggleButton.querySelector('i'); if (theme === 'dark') { icon.classList.remove(sunIcon); icon.classList.add(moonIcon); } else { icon.classList.remove(moonIcon); icon.classList.add(sunIcon); } } }
function toggleTheme() { const currentTheme = htmlElement.getAttribute('data-theme') || 'light'; const newTheme = currentTheme === 'light' ? 'dark' : 'light'; setTheme(newTheme); }
if (themeToggleButton) { themeToggleButton.addEventListener('click', toggleTheme); }
function initializeTheme() { const savedTheme = localStorage.getItem('theme'); const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches; if (savedTheme) { setTheme(savedTheme); } else if (prefersDark) { setTheme('dark'); } else { setTheme('light'); } }
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', event => { if (!localStorage.getItem('theme')) { setTheme(event.matches ? "dark" : "light"); } });

// --- FAQ ACCORDION LOGIC ---
if (faqItems) { 
    faqItems.forEach(item => { 
        item.addEventListener('toggle', (event) => { 
            if (item.open) { 
                faqItems.forEach(otherItem => { 
                    if (otherItem !== item && otherItem.open) { 
                        otherItem.open = false; 
                    } 
                }); 
            } 
        }); 
    }); 
}

// --- BACK TO TOP BUTTON LOGIC ---
function handleScroll() { 
    if (backToTopButton && window.scrollY > 300) { 
        backToTopButton.classList.add('show'); 
    } else if (backToTopButton) { 
        backToTopButton.classList.remove('show'); 
    } 
}
window.addEventListener('scroll', handleScroll);

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    
    // Creación del botón Back to Top
    backToTopButton = document.createElement('button');
    backToTopButton.id = 'back-to-top-btn';
    backToTopButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
    document.body.appendChild(backToTopButton); 
    
    initializeTheme();
    setupMouseFollowerEffect(); 

    // Centralized Navigation Handler
    document.body.addEventListener('click', function(e) {
         const link = e.target.closest('a[href^="#"]');
         if (link) {
             const href = link.getAttribute('href');

             if (href === '#top' || href === '#') { 
                 e.preventDefault();
                 window.scrollTo({ top: 0, behavior: 'smooth' });
                 return;
             }
             
             if (link.classList.contains('read-more-link') || 
                 (link.classList.contains('nav-dropbtn') && window.innerWidth > 768)) {
                  return;
             }

             if (link.classList.contains('search-result-link')) {
                  e.preventDefault();
                  const pageId = href.substring(1);
                  const modalId = link.getAttribute('data-modalid');
                  const newsModalId = link.getAttribute('data-newsid');
                  showPage(pageId);
                  setTimeout(() => { // Usamos un pequeño delay para abrir el modal después de la transición de página
                      if (modalId) showSecretariaModal(modalId);
                      if(newsModalId) showNewsModal(newsModalId);
                  }, 50);
                  return;
             }

             if (link.classList.contains('nav-dropbtn') && window.innerWidth <= 768) {
                 e.preventDefault();
                 if (menuToggle) menuToggle.click(); 
                 return;
               }

             const pageId = href.substring(1);
             const targetElement = document.getElementById(pageId);
             const isPageLink = targetElement && targetElement.classList.contains('page');
             const isHomeLink = link.classList.contains('logo-link'); 

             if (isPageLink || isHomeLink) {
                 e.preventDefault();
                 showPage(pageId || 'home');
             }
         }
         const topButton = e.target.closest('#back-to-top-btn');
         if (topButton) {
              window.scrollTo({ top: 0, behavior: 'smooth' }); 
         }
    });

    
    // Llamadas de renderizado
    renderCesas(); 
    renderSecretarias(); 
    renderJobs('all'); 
    renderConvenios('all'); 
    renderNews();

    // Lógica para la navegación inicial y forzar HOME
    const initialHash = window.location.hash.substring(1);
    const initialTarget = document.getElementById(initialHash);
    
    if (initialHash && initialTarget && initialTarget.classList.contains('page')) { 
        showPage(initialHash); 
    }
    else { 
        showPage('home'); 
        if (window.location.hash !== '#home' && window.location.hash !== '') {
            window.history.replaceState(null, null, window.location.pathname); 
            window.location.hash = '#home';
        }
    }

    // Oculta el indicador de carga después de la inicialización
    setTimeout(() => { if (loadingIndicator) loadingIndicator.classList.add('hidden'); }, 100);
});