import { BlueStars, GreenDots } from "../components/ParticlesVariants";


export const About = () => {

    

    return (
        <section id="about" className="py-32 relative overflow-hidden">
            {/* Particles */}
            <GreenDots />
            <BlueStars />
            {/* Section Header */}
            <div className="text-center mx-auto max-w-3xl mb-5">
                  <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
                    Sobre Mi
                  </span>
            </div>

            {/* Content */}
            <div className="container mx-auto p-6 relative z-10">
                <div className="flex items-center justify-center mb-10 animate-fade-in">
                    <div className="px-4 py-2 rounded-full glass text-sm text-primary">
                        {/* Pulse en Badge */}
                        <span className="w-2 h-2 bg-primary rounded-full" />Lic. Ciencias de Computación - Especialista en Backend
                    </div>
                </div>
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Column */}
                    <div className="space-y-8">

                        {/* Headline */}
                        <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground ">
                            Construyendo el futuro
                            <span className="font-serif italic font-normal text-white"> línea por línea.</span>
                        </h2>
                        <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
                            <p>
                                Soy un desarrollador Fullstack especializado en construir aplicaciones web completas y de alto rendimiento. Mi mayor fortaleza reside en el backend, donde diseño la lógica robusta e invisible que impulsa sistemas escalables y seguros: creo APIs eficientes, modelo bases de datos optimizadas y desarrollo arquitecturas de servidor confiables con Python y entornos cloud.
                                <br />
                                <br />
                                En el frontend, me aseguro de que esta solidez técnica se traduzca en experiencias de usuario intuitivas, rápidas y atractivas, utilizando las mejores prácticas y tecnologías modernas. 
                            </p>
                        </div>
                        <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
                            <p className="text-lg font-medium italic">
                                "La mejor manera de predecir el futuro es crearlo"
                            </p>
                        </div>
                    </div>

                    {/* Righ Column - Hilights */}
                    <div className="relative animate-fade-in animation-delay-300">
                        {/* Profile Image */}
                        <div className="relative max-w-md mx-auto ">
                            <div 
                                className="absolute inset-0
                                rounded-3xl bg-gradient-to-br
                                from-primary/30 via-transparent
                                to-primary/10 blur-2xl animate-pulse" 
                            
                            />
                            <div className="relative glass rounded-3xl p-2 glow-border">
                                <img 
                                    src="/profile-photo.png" 
                                    alt="Mauricio Avalo" 
                                    className="w-full aspect-[4/5] object-cover rounded-2xl"
                                />
                                {/* Floating Badge */}
                                <div className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3 animate-float">
                                    <div className="flex items-center gap-3">
                                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"/>
                                        <span className="text-sm font-medium">Disponible para trabajo</span>
                                    </div>
                                </div>
                                {/* Starts Badge */}
                                <div className="absolute -top-4 -left-4 glass rounded-xl px-4 py-3 animate-float animation-delay-500">
                                    <div className="text-2xl font-bold text-primary">3+</div>
                                    <div className="text-xs text-muted-foreground">Years Exp</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};