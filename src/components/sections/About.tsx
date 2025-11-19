import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Code2, Palette, Zap } from "lucide-react";

export const About = () => {
  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            I'm a passionate developer who loves creating digital experiences that make a difference.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Bio Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="glass p-8 rounded-2xl">
              <h3 className="text-2xl font-semibold mb-4">My Journey</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
              I'm a passionate full-stack developer with 3+ years of experience 
              building scalable and user-friendly web applications. I work with JavaScript, 
              TypeScript, Node.js, Express.js, GraphQL, PostgreSQL, and modern web technologies.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
              My journey in web development began in high school, and since then, 
              I've been fascinated by how code can turn ideas into real, functional solutions. 
              I enjoy solving complex problems and designing clean, efficient systems.
              </p>
              <p className="text-muted-foreground leading-relaxed">
              When I'm not coding, I spend my time exploring new technologies, 
              experimenting with projects, and playing football. I'm always 
              looking for opportunities to grow as a developer and contribute to meaningful projects.
              </p>
            </div>
          </motion.div>

          {/* Skills Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <Card className="card-hover glass-dark">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 rounded-lg bg-primary/20">
                    <Code2 className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">Clean Code</h3>
                </div>
                <p className="text-muted-foreground">
                  Writing maintainable, scalable code following best practices and modern patterns.
                </p>
              </CardContent>
            </Card>

            <Card className="card-hover glass-dark">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 rounded-lg bg-accent/20">
                    <Palette className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold">UI/UX Design</h3>
                </div>
                <p className="text-muted-foreground">
                  Creating intuitive, beautiful interfaces that provide exceptional user experiences.
                </p>
              </CardContent>
            </Card>

            <Card className="card-hover glass-dark">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 rounded-lg bg-neon-cyan/20">
                    <Zap className="w-6 h-6 text-neon-cyan" />
                  </div>
                  <h3 className="text-xl font-semibold">Performance</h3>
                </div>
                <p className="text-muted-foreground">
                  Optimizing applications for speed, accessibility, and seamless user interactions.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};