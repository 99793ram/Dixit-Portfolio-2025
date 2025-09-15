import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Briefcase, GraduationCap, Award } from "lucide-react";
import resumePdf from "@/assets/Doc/Dixit-Ramani-CV-2025.pdf";
import { toast } from "@/components/ui/use-toast";

const experience = [
  {
    title: "Senior Front-End Developer",
    company: "Panva Technology Pvt Ltd",
    period: "2022 - 2025 (3.8 Years)",
    description: "Lead front-end development of modern web applications using React.js, TypeScript, and responsive design frameworks. Built scalable user interfaces and collaborated with design teams to deliver exceptional user experiences.",
    skills: ["React.js", " HTML/CSS", "JavaScript", "Node.js", "Tailwind CSS", "Boostrap 5", "TypeScript", "jQ"]
  },
];

const education = [
  {
    degree: "Bachelor of Commerce",
    school: "Maharaja Sayajirao University - Vadodara",
    period: "2018 - 2021",
    description: "Graduated with honors. Comprehensive study of business fundamentals, accounting, economics, and management principles.",
  },
];

const certifications = [
  "AWS Certified Developer Associate",
  "Google Cloud Professional Developer",
  "React Developer Certification",
  "Scrum Master Certified",
];

const skills = {
  "Frontend": ["React", "TypeScript", "Next.js", "Vue.js", "Tailwind CSS", "SASS"],
  "Backend": ["Node.js", "Python", "Express.js", "FastAPI", "PostgreSQL", "MongoDB"],
  "Tools & Technologies": ["Git", "Docker", "AWS", "Vercel", "Figma", "Jest"],
  "Soft Skills": ["Team Leadership", "Problem Solving", "Communication", "Agile/Scrum"],
};

export const ResumeSection = () => {
  const downloadResume = () => {
    const link = document.createElement("a");
    link.href = resumePdf;
    link.download = "Dixit-Ramani-CV-2025.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast({
      title: "Download successful",
      description: "Your resume has started downloading.",
    });
  };

  return (
    <section id="resume" className="min-h-screen flex items-center relative overflow-hidden" data-aos="fade-up">
      <div className="absolute inset-0 bg-gradient-hero opacity-5 pointer-events-none"></div>
      <div className="max-w-4xl mx-auto px-4 py-20">
        <div className="text-center mb-16" data-aos="fade-up">
          <div className="inline-block px-4 py-2 bg-accent/20 rounded-full text-sm font-medium text-primary mb-4">
            📄 My Background
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Resume</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            My professional journey, skills, and achievements in software development.
          </p>
          <Button onClick={downloadResume} className="bg-gradient-primary" data-aos="zoom-in" data-aos-delay="100">
            <Download className="w-4 h-4 mr-2" />
            Download PDF Resume
          </Button>
        </div>

        <div className="grid gap-8">
          {/* Experience */}
          <div className="space-y-6" data-aos="fade-up">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Briefcase className="w-5 h-5 text-primary" />
                <h3 className="text-2xl font-bold">Work Experience</h3>
              </div>
              <div className="space-y-6">
                {experience.map((job, index) => (
                  <Card key={index} className="shadow-card" data-aos="fade-up" data-aos-delay={String(100 + index * 100)}>
                    <CardHeader>
                      <CardTitle className="text-lg">{job.title}</CardTitle>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <span className="font-medium text-primary">{job.company}</span>
                        <span className="text-sm text-muted-foreground">{job.period}</span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4">{job.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {job.skills.map((skill) => (
                          <Badge key={skill} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Education */}
            <div data-aos="fade-up">
              <div className="flex items-center gap-2 mb-6">
                <GraduationCap className="w-5 h-5 text-primary" />
                <h3 className="text-2xl font-bold">Education</h3>
              </div>
              <div className="space-y-4">
                {education.map((edu, index) => (
                  <Card key={index} className="shadow-card" data-aos="fade-up" data-aos-delay={String(100 + index * 100)}>
                    <CardHeader>
                      <CardTitle className="text-lg">{edu.degree}</CardTitle>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <span className="font-medium text-primary">{edu.school}</span>
                        <span className="text-sm text-muted-foreground">{edu.period}</span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{edu.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          
        </div>
      </div>
    </section>
  );
};