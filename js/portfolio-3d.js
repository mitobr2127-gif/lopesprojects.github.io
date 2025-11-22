// Portfolio Data - 9 Projects
//features = especificacoes exp  features: ["30 Andares", "Fachada Inteligente", "Certificação LEED"]
//features: ["15.000m²", "Cinema 4D", "Praça de Alimentação"]
const portfolioData = [
    {
        id: 1,
        title: "STONE",
        category: "residencial",
        description: "",
        images: [
            "images/projects/stone/thumb.jpg",
            "images/projects/stone/img2.jpg",
            "images/projects/stone/img3.jpg"
        ],
        features: []
    },
    {
        id: 2,
        title: "ICE",
        category: "",
        description: "  ",
        images: [
            "images/projects/ice/thumb.jpg",
            "images/projects/ice/img1.jpg",
            "images/projects/ice/img2.jpg",
            "images/projects/ice/img3.jpg"
        ],
        features: []
    },
    {
        id: 3,
        title: "NATIVE",
        category: "residencial",
        description: "",
        images: [
            "images/projects/native/thumb.jpg",
            "images/projects/native/img1.jpg",
            "images/projects/native/img2.jpg",
          
        ],
        features: []
    },
    {
        id: 4,
        title: "CREATE",
        category: "",
        description: "",
        images: [
            "images/projects/create/thumb.jpg",
          
        ],
        features: []
    },
    {
        id: 5,
        title: "WASH",
        category: "",
        description: "",
        images: [
            "images/projects/wash/thumb.jpg",
            
        ],
        features: []
    },
    {
        id: 6,
        title: "REST",
        category: "",
        description: "",
        images: [
            "images/projects/rest/thumb.jpg",
           
        ],
        features: [""]
    },
    {
        id: 7,
        title: "12:34",
        category: "",
        description: "",
        images: [
            "images/projects/1234/thumb.jpg",
            
        ],
        features: []
    },
    {
        id: 8,
        title: "PEACE",
        category: "",
        description: "",
        images: [
            "images/projects/peace/thumb.jpg",
           
        ],
        features: []
    },
    {
        id: 9,
        title: "NORDIC",
        category: "",
        description: "",
        images: [
            "images/projects/nordic/thumb.jpg",
            "images/projects/nordic/img1.jpg",
            "images/projects/nordic/img2.jpg",
            "images/projects/nordic/img3.jpg"
        ],
        features: []
    }
];

// Portfolio Manager
class PortfolioManager {
    constructor() {
        this.grid = document.getElementById('portfolio-grid');
        this.filters = document.querySelectorAll('.filter-btn');
        this.currentFilter = 'all';
        this.currentProject = null;
        this.currentImageIndex = 0;
        
        this.init();
    }

    init() {
        this.renderProjects();
        this.setupFilters();
        this.setupLightbox();
    }

    renderProjects() {
        this.grid.innerHTML = '';
        
        const filteredProjects = this.currentFilter === 'all' 
            ? portfolioData 
            : portfolioData.filter(project => project.category === this.currentFilter);

        filteredProjects.forEach(project => {
            const projectElement = this.createProjectElement(project);
            this.grid.appendChild(projectElement);
        });
    }

    createProjectElement(project) {
        const div = document.createElement('div');
        div.className = 'portfolio-item';
        div.setAttribute('data-category', project.category);
        
        div.innerHTML = `
            <div class="portfolio-item-inner">
                <div class="portfolio-item-front">
                    <img src="${project.images[0]}" alt="${project.title}" loading="lazy">
                    <div class="project-overlay">
                        <div class="project-info">
                            <h3>${project.title}</h3>
                            <span class="project-category">${project.category}</span>
                        </div>
                    </div>
                </div>
                <div class="portfolio-item-back">
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                    <div class="project-features">
                        ${project.features.map(feature => `<span class="feature-tag">${feature}</span>`).join('')}
                    </div>
                    <button class="btn-view-project" data-project="${project.id}">
                        Ver Projeto Completo
                    </button>
                </div>
            </div>
        `;

        return div;
    }

    setupFilters() {
        this.filters.forEach(btn => {
            btn.addEventListener('click', () => {
                this.filters.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.currentFilter = btn.getAttribute('data-filter');
                this.renderProjects();
            });
        });
    }

    setupLightbox() {
        this.lightbox = document.getElementById('lightbox');
        this.lightboxImage = document.getElementById('lightbox-image');
        this.lightboxTitle = document.getElementById('lightbox-title');
        this.lightboxDescription = document.getElementById('lightbox-description');
        this.lightboxClose = document.getElementById('lightbox-close');
        this.lightboxPrev = document.getElementById('lightbox-prev');
        this.lightboxNext = document.getElementById('lightbox-next');

        // Event delegation for project buttons
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('btn-view-project')) {
                const projectId = parseInt(e.target.getAttribute('data-project'));
                this.openProject(projectId);
            }
        });

        // Lightbox controls
        this.lightboxClose.addEventListener('click', () => this.closeLightbox());
        this.lightboxPrev.addEventListener('click', () => this.prevImage());
        this.lightboxNext.addEventListener('click', () => this.nextImage());

        // Close lightbox on background click
        this.lightbox.addEventListener('click', (e) => {
            if (e.target === this.lightbox) {
                this.closeLightbox();
            }
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (!this.lightbox.classList.contains('active')) return;
            
            switch(e.key) {
                case 'Escape':
                    this.closeLightbox();
                    break;
                case 'ArrowLeft':
                    this.prevImage();
                    break;
                case 'ArrowRight':
                    this.nextImage();
                    break;
            }
        });
    }

    openProject(projectId) {
        this.currentProject = portfolioData.find(p => p.id === projectId);
        this.currentImageIndex = 0;
        
        if (this.currentProject) {
            this.updateLightbox();
            this.lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    closeLightbox() {
        this.lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
        this.currentProject = null;
    }

    prevImage() {
        if (!this.currentProject) return;
        
        this.currentImageIndex--;
        if (this.currentImageIndex < 0) {
            this.currentImageIndex = this.currentProject.images.length - 1;
        }
        this.updateLightbox();
    }

    nextImage() {
        if (!this.currentProject) return;
        
        this.currentImageIndex++;
        if (this.currentImageIndex >= this.currentProject.images.length) {
            this.currentImageIndex = 0;
        }
        this.updateLightbox();
    }

    updateLightbox() {
        if (!this.currentProject) return;
        
        this.lightboxImage.src = this.currentProject.images[this.currentImageIndex];
        this.lightboxTitle.textContent = this.currentProject.title;
        this.lightboxDescription.textContent = this.currentProject.description;
        
        // Preload next and previous images
        this.preloadImages();
    }

    preloadImages() {
        if (!this.currentProject) return;
        
        const nextIndex = (this.currentImageIndex + 1) % this.currentProject.images.length;
        const prevIndex = (this.currentImageIndex - 1 + this.currentProject.images.length) % this.currentProject.images.length;
        
        const nextImage = new Image();
        nextImage.src = this.currentProject.images[nextIndex];
        
        const prevImage = new Image();
        prevImage.src = this.currentProject.images[prevIndex];
    }
}

// Initialize Portfolio Manager
document.addEventListener('DOMContentLoaded', () => {
    new PortfolioManager();
});