import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Github, Linkedin, MessageCircle } from "lucide-react";

export const ContactSection = () => {

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "dixitcodelab@gmail.com",
      href: "mailto:dixitcodelab@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 (720) 101-0800",
      href: "tel:+917201010800",
    },

  ];

  const socialLinks = [
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com/99793ram",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/dixit-ramani-7b1761228/",
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      href: "https://wa.me/917201010800",
    },
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-card relative overflow-hidden" data-aos="fade-up">
      <div className="mx-auto max-w-[1400px] px-4">
        <div className="text-center mb-16" data-aos="fade-up">
          <div className="relative inline-block mb-6">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 blur-xl rounded-full"></div>
            <div className="relative px-8 py-4 bg-gradient-to-r from-primary/10 to-secondary/10 backdrop-blur-sm border border-primary/20 rounded-2xl">
              <span className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Let's Connect
              </span>
            </div>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Ready to bring your ideas to life? Whether you have a project in mind or just want to say hello,
            I'm here to help you create something extraordinary.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="shadow-card" data-aos="fade-right">
                <CardHeader>
                  <CardTitle className="text-xl">Contact Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {contactInfo.map((item, index) => (
                      <a
                        key={index}
                        href={item.href}
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent/20 transition-colors"
                      >
                        <item.icon className="w-5 h-5 text-primary" />
                        <div>
                          <div className="text-sm text-muted-foreground">{item.label}</div>
                          <div className="font-medium">{item.value}</div>
                        </div>
                      </a>
                    ))}
                  </div>
                </CardContent>
              </Card>
              <div data-aos="fade-left">

                <Card className="shadow-card mb-2">
                  <CardHeader>
                    <CardTitle className="text-xl">Follow Me</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-4">
                      {socialLinks.map((social, index) => (
                        <Button
                          key={index}
                          variant="outline"
                          size="sm"
                          asChild
                          className="flex-1"
                        >
                          <a href={social.href} target="_blank" rel="noopener noreferrer">
                            <social.icon className="w-4 h-4" />
                          </a>
                        </Button>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-card bg-gradient-primary text-primary-foreground" data-aos="zoom-in" data-aos-delay="100">
                  <CardContent className="p-6">
                    <h3 className="font-bold text-lg mb-2">Let's Work Together!</h3>
                    <p className="text-sm opacity-90">
                      I'm always interested in new opportunities and exciting projects.
                      Whether you need a website, web application, or just want to say hello,
                      feel free to reach out!
                    </p>
                  </CardContent>
                </Card>
              </div>

            </div>



          </div>
        </div>
      </div>
    </section>
  );
};