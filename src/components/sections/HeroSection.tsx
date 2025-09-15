import { Button } from "@/components/ui/button";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, CarouselPills } from "@/components/ui/carousel";

export const HeroSection = () => {
  const scrollToProjects = () => {
    const element = document.getElementById("projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero opacity-5 pointer-events-none"></div>
      <div className="mx-auto max-w-[1400px] px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1" data-aos="fade-right">
            <div className="inline-block px-4 py-2 bg-accent/20 rounded-full text-sm font-medium text-primary mb-6">
              👋 Welcome to my portfolio
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Hi, I'm{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Dixit Ramani
              </span>
            </h1>
            <h2 className="text-xl md:text-2xl text-muted-foreground mb-8">
              Front-End Developer
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl">
              I create beautiful, responsive web applications using modern technologies. 
              Passionate about clean code, user experience, and bringing ideas to life through technology.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-8" data-aos="fade-up" data-aos-delay="150">
              <Button 
                onClick={scrollToProjects}
                className="bg-gradient-primary hover:shadow-glow transition-all duration-300"
              >
                View My Work
                <ArrowDown className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline" onClick={scrollToContact}>
                Get In Touch
              </Button>
            </div>

            <div className="flex gap-4" data-aos="fade-up" data-aos-delay="250">
              <Button variant="ghost" size="sm" asChild>
                <a href="https://github.com/99793ram" target="_blank" rel="noopener noreferrer">
                  <Github className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="https://www.linkedin.com/in/dixit-ramani-7b1761228/" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="mailto:dixitcodelab@gmail.com">
                  <Mail className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>

          <div className="order-1 lg:order-2 flex justify-center" data-aos="fade-left">
            <div className="relative w-full max-w-[24rem]">
              <div className="absolute inset-0 bg-gradient-primary rounded-2xl blur-2xl opacity-20 scale-110"></div>
              <Carousel className="relative">
                <CarouselContent className="rounded-2xl shadow-card bg-card">
                  {[
                    "Build today. Better tomorrow.",
                    "Craft delightful experiences, one commit at a time.",
                    "Clean code. Clear UX. Compelling products.",
                    "Small steps. Big impact.",
                  ].map((quote, idx) => (
                    <CarouselItem key={idx} className="flex items-center justify-center h-72 p-8">
                      <p className="text-center text-xl md:text-2xl font-semibold leading-relaxed text-foreground">
                        {quote}
                      </p>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPills className="absolute bottom-4 left-1/2 -translate-x-1/2" />
              </Carousel>
            </div>
          </div>
        </div>

        {/* Skills preview */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center" data-aos="fade-up" data-aos-delay="200">
          <div className="space-y-2">
            <div className="text-3xl font-bold text-primary">3+</div>
            <div className="text-sm text-muted-foreground">Years Experience</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-primary">10+</div>
            <div className="text-sm text-muted-foreground">Projects Completed</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-primary">5+</div>
            <div className="text-sm text-muted-foreground">Happy Clients</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-primary">3+</div>
            <div className="text-sm text-muted-foreground">Technologies</div>
          </div>
        </div>
      </div>
    </section>
  );
};