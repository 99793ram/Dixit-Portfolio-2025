import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, CarouselPills } from "@/components/ui/carousel";
import { ExternalLink, Github } from "lucide-react";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";

const projects = [
  {
    id: 1,
    title: "Modern Dashboard App",
    description: "A comprehensive analytics dashboard built with React and TypeScript. Features real-time data visualization, user management, and responsive design.",
    image: project1,
    technologies: ["React", "TypeScript", "Tailwind CSS", "Chart.js", "Node.js"],
    liveUrl: "https://dashboard-demo.vercel.app",
    githubUrl: "https://github.com/alexjohnson/dashboard",
    featured: true,
  },
  {
    id: 2,
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce solution with payment integration, inventory management, and admin panel. Built for scalability and performance.",
    image: project2,
    technologies: ["Next.js", "Prisma", "PostgreSQL", "Stripe", "Tailwind CSS"],
    liveUrl: "https://shop-demo.vercel.app",
    githubUrl: "https://github.com/alexjohnson/ecommerce",
    featured: true,
  },
  {
    id: 3,
    title: "Mobile Fitness App",
    description: "React Native fitness tracking application with workout plans, progress tracking, and social features. Available on iOS and Android.",
    image: project3,
    technologies: ["React Native", "Firebase", "TypeScript", "Redux", "Expo"],
    liveUrl: "https://fitness-app-demo.com",
    githubUrl: "https://github.com/alexjohnson/fitness-app",
    featured: false,
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 bg-gradient-card scroll-mt-20" data-aos="fade-up">
      <div className="max-w-4xl mx-auto px-4 py-20">
        <div className="text-center mb-16" data-aos="fade-up">
          <div className="inline-block px-4 py-2 bg-accent/20 rounded-full text-sm font-medium text-primary mb-4">
            🚀 My Work
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills in full-stack development, 
            UI/UX design, and modern web technologies.
          </p>
        </div>

        <div className="relative" data-aos="fade-up" data-aos-delay="100">
          <Carousel className="relative overflow-hidden">
            <CarouselContent className="rounded-2xl mb-8">
              {projects.map((project, index) => (
                <CarouselItem key={project.id} className="p-2">
                  <Card 
                    className={`overflow-hidden shadow-card hover:shadow-glow transition-all duration-300 ${
                      project.featured ? 'border-primary/20' : ''
                    }`}
                  >
                    <CardContent className="p-0">
                      <div className="grid lg:grid-cols-2 gap-0">
                        <div className="order-1">
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-72 lg:h-full object-cover"
                          />
                        </div>
                        <div className="p-8 flex flex-col justify-center order-2">
                          <div className="flex items-center gap-2 mb-4">
                            {project.featured && (
                              <Badge variant="secondary" className="text-xs">Featured</Badge>
                            )}
                          </div>
                          <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                          <p className="text-muted-foreground mb-6">{project.description}</p>
                          <div className="flex flex-wrap gap-2 mb-6">
                            {project.technologies.map((tech) => (
                              <Badge key={tech} variant="outline" className="text-xs">
                                {tech}
                              </Badge>
                            ))}
                          </div>
                          <div className="md:flex gap-4">
                            <Button className="bg-gradient-primary mb-3" disabled title="Coming soon">
                              <ExternalLink className="w-4 h-4 mr-2" />
                              Live Demo — Coming Soon
                            </Button>
                            <Button variant="outline" disabled title="Coming soon">
                              <Github className="w-4 h-4 mr-2" />
                              Code — Coming Soon
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPills className="absolute bottom-4 left-1/2 -translate-x-1/2" />
          </Carousel>
        </div>

        <div className="text-center mt-12" data-aos="fade-up" data-aos-delay="100">
          <Button variant="outline" size="lg" disabled title="Coming soon">
            View All Projects — Coming Soon
          </Button>
        </div>
      </div>
    </section>
  );
};