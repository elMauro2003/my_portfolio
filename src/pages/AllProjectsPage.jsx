// sections/AllProjectsPage.jsx
import { useState, useEffect } from "react";
import { ArrowLeft, ExternalLink, Github, ChevronLeft, ChevronRight, X } from "lucide-react";
import { Link } from "react-router-dom";
import { BlueStars, GreenDots } from "@/components/ParticlesVariants";
import { Navbar } from "@/layout/Navbar";
import { Footer } from "@/layout/Footer";

const allProjects = [
  {
    title: "Fintech Dashboard",
    description: "Plataforma integral de análisis financiero",
    longDescription: "Dashboard que proporciona a instituciones financieras y traders una visión completa de sus operaciones. Incluye paneles personalizables, alertas en tiempo real, y herramientas de análisis predictivo para la toma de decisiones informadas.",
    images: [
      "/projects/project1.png",
      "/projects/project2.png",
      "/projects/project3.png"
    ],
    features: [
      "Visualización en tiempo real con gráficos interactivos",
      "Gestión de múltiples carteras de inversión",
      "Análisis predictivo con modelos de machine learning",
      "Integración con APIs de mercado financiero",
      "Reportes automatizados y exportables",
      "Autenticación de dos factores y seguridad bancaria"
    ],
    tags: ["React", "TypeScript", "Node.js", "D3.js", "PostgreSQL", "Redis"],
    link: "#",
    github: "#",
    year: "2024"
  },
  {
    title: "E-Commerce Platform",
    description: "Solución de comercio electrónico completa",
    longDescription: "Plataforma B2C y B2B construida para escalar desde startups hasta grandes retailers. Incluye sistema de recomendaciones personalizadas, gestión de múltiples proveedores y logística integrada.",
    images: [
      "/projects/project2-1.png",
      "/projects/project2-2.png",
      "/projects/project2-3.png",
      "/projects/project2-4.png"
    ],
    features: [
      "Carrito de compras y checkout optimizado",
      "Sistema de gestión de inventario multicanal",
      "Integración con múltiples pasarelas de pago",
      "Panel de análisis de ventas y clientes",
      "Sistema de reseñas y calificaciones",
      "Motor de búsqueda avanzado con filtros"
    ],
    tags: ["Next.js", "Stripe", "PostgreSQL", "Tailwind", "Prisma", "Cloudinary"],
    link: "#",
    github: "#",
    year: "2023"
  },
  {
    title: "AI Writing Assistant",
    description: "Herramienta de escritura inteligente potenciada por IA",
    longDescription: "Asistente de escritura que aprende del estilo del usuario y sugiere mejoras en tiempo real. Ideal para creadores de contenido, marketers y profesionales que necesitan producir texto de alta calidad.",
    images: [
      "/projects/project3-1.png",
      "/projects/project3-2.png",
      "/projects/project3-3.png"
    ],
    features: [
      "Corrección gramatical y de estilo en tiempo real",
      "Generación de contenido con múltiples tonos y estilos",
      "Análisis de SEO integrado",
      "Templates para diferentes tipos de contenido",
      "Historial de versiones y comparación",
      "Integración con herramientas de productividad"
    ],
    tags: ["React", "OpenAI API", "Python", "FastAPI", "MongoDB", "Vercel"],
    link: "#",
    github: "#",
    year: "2024"
  },
  {
    title: "Project Management Tool",
    description: "Herramienta de gestión de proyectos colaborativa",
    longDescription: "Sistema diseñado para equipos ágiles y remotos. Facilita la colaboración, el seguimiento del progreso y la comunicación entre todos los stakeholders del proyecto.",
    images: [
      "/projects/project4-1.png",
      "/projects/project4-2.png",
      "/projects/project4-3.png",
      "/projects/project4-4.png"
    ],
    features: [
      "Tableros Kanban personalizables",
      "Chat en tiempo real con archivos adjuntos",
      "Seguimiento de tiempo y reportes de productividad",
      "Integración con GitHub, Slack y Google Calendar",
      "Diagramas Gantt y roadmaps",
      "Notificaciones inteligentes y recordatorios"
    ],
    tags: ["Next.js", "Socket.io", "MongoDB", "Redis", "Tailwind", "Docker"],
    link: "#",
    github: "#",
    year: "2023"
  }
];

// Componente para el carrusel de imágenes
const ProjectImageCarousel = ({ images, projectTitle }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const openLightbox = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = 'auto';
  };

  const nextLightboxImage = () => {
    setLightboxIndex((prev) => (prev + 1) % images.length);
  };

  const prevLightboxImage = () => {
    setLightboxIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!lightboxOpen) return;
      
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextLightboxImage();
      if (e.key === 'ArrowLeft') prevLightboxImage();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen]);

  return (
    <>
      {/* Carrusel Principal */}
      <div className="relative group">
        <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-transparent rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Imagen Principal */}
        <div className="relative glass rounded-2xl overflow-hidden glow-border">
          <img 
            src={images[currentIndex]} 
            alt={`${projectTitle} - Imagen ${currentIndex + 1}`}
            className="w-full h-auto aspect-video object-cover transition-transform duration-700 group-hover:scale-105 cursor-zoom-in"
            onClick={() => openLightbox(currentIndex)}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent opacity-60" />
          
          {/* Contador de Imágenes */}
          <div className="absolute top-4 right-4 glass rounded-full px-3 py-1 text-xs font-medium backdrop-blur-sm">
            {currentIndex + 1} / {images.length}
          </div>
          
          {/* Controles del Carrusel */}
          {images.length > 1 && (
            <>
              <button 
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 glass rounded-full p-2 backdrop-blur-sm hover:bg-primary hover:text-primary-foreground transition-all opacity-0 group-hover:opacity-100"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 glass rounded-full p-2 backdrop-blur-sm hover:bg-primary hover:text-primary-foreground transition-all opacity-0 group-hover:opacity-100"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
          
          {/* Miniaturas */}
          {images.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all ${idx === currentIndex ? 'bg-primary w-8' : 'bg-white/50 hover:bg-white/80'}`}
                />
              ))}
            </div>
          )}
          
          {/* Botón Ver Todas */}
          <div className="absolute bottom-6 left-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="flex justify-between items-center">
              <button 
                onClick={() => openLightbox(0)}
                className="glass rounded-xl px-4 py-2 backdrop-blur-sm hover:bg-surface transition-all text-sm font-medium"
              >
                Ver todas las imágenes ({images.length})
              </button>
              <button className="glass rounded-full p-3 backdrop-blur-sm hover:bg-primary hover:text-primary-foreground transition-all">
                <ExternalLink className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
        
        {/* Badge de Proyecto Destacado */}
        <div className="absolute -top-4 -right-4 glass rounded-xl px-4 py-2 animate-float">
          <div className="text-sm font-medium">Múltiples Vistas</div>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md">
          <button 
            onClick={closeLightbox}
            className="absolute top-6 right-6 glass rounded-full p-3 hover:bg-primary hover:text-primary-foreground transition-all"
          >
            <X className="w-6 h-6" />
          </button>
          
          <button 
            onClick={prevLightboxImage}
            className="absolute left-6 glass rounded-full p-3 hover:bg-primary hover:text-primary-foreground transition-all"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
          
          <div className="relative max-w-4xl max-h-[80vh] mx-16">
            <img 
              src={images[lightboxIndex]} 
              alt={`${projectTitle} - Vista ampliada ${lightboxIndex + 1}`}
              className="w-full h-full object-contain rounded-lg"
            />
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 glass rounded-full px-4 py-2 backdrop-blur-sm">
              <span className="text-sm">{lightboxIndex + 1} / {images.length}</span>
            </div>
          </div>
          
          <button 
            onClick={nextLightboxImage}
            className="absolute right-6 glass rounded-full p-3 hover:bg-primary hover:text-primary-foreground transition-all"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
          
          {/* Miniaturas en Lightbox */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setLightboxIndex(idx)}
                className={`w-16 h-12 rounded-lg overflow-hidden border-2 transition-all ${idx === lightboxIndex ? 'border-primary' : 'border-transparent opacity-50 hover:opacity-80'}`}
              >
                <img 
                  src={img} 
                  alt={`Miniatura ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export const AllProjectsPage = () => {
  // Efecto para asegurar que carga desde el top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden">
      <section id="all-projects" className="min-h-screen relative overflow-hidden">
        <GreenDots />
        <BlueStars />
        
        {/* Background Glows */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          {/* Header con botón de regreso */}
          <div className="mb-12 mt-5 animate-fade-in">
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Volver al inicio
            </Link>
            
            <div className="text-center mb-12">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                Portafolio Completo
              </span>
              <h1 className="text-4xl md:text-6xl font-bold mt-4 mb-6">
                Todos los
                <span className="font-serif italic font-normal text-primary ml-3">proyectos.</span>
              </h1>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Una colección completa de mi trabajo, desde aplicaciones web hasta soluciones empresariales. 
                Cada proyecto representa un desafío único y una solución innovadora.
              </p>
            </div>
            
            {/* Filtros */}
            <div className="flex flex-wrap gap-3 justify-center mb-12">
              <button className="px-4 py-2 rounded-full glass text-sm hover:bg-surface transition-all">
                Todos ({allProjects.length})
              </button>
              <button className="px-4 py-2 rounded-full bg-surface text-sm hover:bg-surface/80 transition-all">
                Web Apps
              </button>
              <button className="px-4 py-2 rounded-full bg-surface text-sm hover:bg-surface/80 transition-all">
                Mobile
              </button>
              <button className="px-4 py-2 rounded-full bg-surface text-sm hover:bg-surface/80 transition-all">
                AI/ML
              </button>
              <button className="px-4 py-2 rounded-full bg-surface text-sm hover:bg-surface/80 transition-all">
                E-commerce
              </button>
            </div>
          </div>

          {/* Grid de Proyectos */}
          <div className="space-y-32">
            {allProjects.map((project, idx) => (
              <div 
                key={idx}
                className={`grid lg:grid-cols-2 gap-12 items-center animate-fade-in ${
                  idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
                style={{ animationDelay: `${idx * 100}ms` }}
                id={`project-${idx}`}
              >
                {/* Columna Izquierda - Información del Proyecto */}
                <div className="space-y-6">
                  {/* Año y Categoría */}
                  <div className="flex items-center gap-4 mb-4">
                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                      {project.year}
                    </span>
                    <span className="text-muted-foreground text-sm">• Desarrollo Fullstack</span>
                  </div>
                  
                  {/* Título del Proyecto */}
                  <h2 className="text-3xl md:text-4xl font-bold leading-tight">
                    {project.title}
                    <span className="block text-primary text-xl mt-2">{project.description}</span>
                  </h2>
                  
                  {/* Descripción Larga */}
                  <p className="text-muted-foreground leading-relaxed">
                    {project.longDescription}
                  </p>
                  
                  {/* Lista de Características */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Características principales:</h3>
                    <ul className="space-y-2">
                      {project.features.map((feature, featureIdx) => (
                        <li key={featureIdx} className="flex items-start gap-3">
                          <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 pt-4">
                    {project.tags.map((tag, tagIdx) => (
                      <span 
                        key={tagIdx}
                        className="px-3 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  {/* Botones de Acción */}
                  <div className="flex gap-4 pt-6">
                    <a 
                      href={project.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass hover:bg-surface transition-all group"
                    >
                      <span>Ver Proyecto</span>
                      <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-surface hover:bg-surface/80 transition-all group"
                    >
                      <Github className="w-4 h-4" />
                      <span>Código</span>
                    </a>
                  </div>
                </div>
                
                {/* Columna Derecha - Carrusel de Imágenes */}
                <ProjectImageCarousel 
                  images={project.images} 
                  projectTitle={project.title}
                />
              </div>
            ))}
          </div>
          
          {/* Footer con Estadísticas */}
          <div className="mt-32 pb-12 pt-12 border-t border-border/50 animate-fade-in animation-delay-800">
            <div className="flex items-center justify-around gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">{allProjects.length}+</div>
                <div className="text-muted-foreground">Proyectos Completados</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">50+</div>
                <div className="text-muted-foreground">Tecnologías Utilizadas</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">100%</div>
                <div className="text-muted-foreground">Satisfacción del Cliente</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};