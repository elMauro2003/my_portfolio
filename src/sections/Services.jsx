import { Code2, Rocket, MonitorCog, Wrench, Cog, Bot, Cloudy, Database } from "lucide-react";
import { BlueStars, GreenDots } from "../components/ParticlesVariants";

const highlights = [
    {
      icon: MonitorCog,
      title: "Automatización",
      description:
        "Digitalizamos y automatizamos flujos de trabajo para máxima eficiencia.",
    },
    {
        icon: Bot,
        title: "Inteligencia Artificial",
        description:
          "Integraciones prácticas de IA para análisis, automatización y optimización de procesos.",
      },
    {
        icon: Cog,
        title: "DevOps",
        description:
          "Herramientas para desarrollo, testing y despliegue automatizados.",
      },
    {
      icon: Cloudy,
      title: "Arquitectura en la Nube",
      description: "Diseño e implementación de infraestructura escalable y mantenible en la nube.",
    },
    {
      icon: Database,
      title: "Gestión de Datos",
      description:
        "Diseño, administración y optimización de bases de datos y almacenes de datos.",
    },
    {
        icon: Wrench,
        title: "Mantenimiento de Software",
        description:
          "Actualizaciones, parches y optimización continua de sistemas en producción.",
      },
];

export const Services = () => {
    return (
        <section id="services" className="py-25 relative overflow-hidden">
            <GreenDots />
            <BlueStars />
            {/* Section Header */}
            <div className="text-center mx-auto max-w-3xl mb-16">
                  <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">Servicios</span>
                  <h2 className="text-4xl md:5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
                      Qué
                      <span className="font-serif italic font-normal text-white"> ofrecemos?</span>
                  </h2>
              </div>

            
            <div className="container mx-auto px-6 relative z-10">
                
                <div className="grid sm:grid-cols-3 gap-6 text-center">
                    {highlights.map((item, idx) => (
                        <div 
                            key={idx} 
                            className=" animate-fade-in glass p-6 rounded-2xl border border-primary/30 hover:border-primary/50 transition-all duration-500"
                            style={{animationDelay: `${(idx+1)*100}ms`}}
                        >
                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20 mx-auto">
                                {<item.icon className="w-6 h-6 text-primary"/>}
                            </div>
                            <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                        </div>
                    ))}
                </div>

            </div>

        </section>
    );
};