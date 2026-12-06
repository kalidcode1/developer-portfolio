import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Github, Code2 } from 'lucide-react';

type Project = {
  title: string;
  description: string;
  technologies: string[];
  image?: string;      // optional, e.g. "/projects/nahi-team.png" (file in public/projects/)
  demoUrl?: string;    // optional, the Live Site button is hidden if empty
  githubUrl?: string;  // optional, the GitHub button is hidden if empty
  status?: string;     // optional, e.g. "In progress"
};

// ADD NEW PROJECTS HERE
const projects: Project[] = [
  {
    title: 'Nahi Business Center: Team Website',
    description:
      'A rental management website for a real business. Visitors browse available spaces, and tenants have accounts to track rent status and message the owner. I built the backend and database and collaborated with a teammate through Git branches and pull requests.',
    technologies: ['Node.js', 'Express', 'MongoDB', 'Git'],
    image: '/projects/nahi-team.png',
    demoUrl: 'https://kifaya-sultann.github.io/nahi-business-center/',
    githubUrl: 'https://github.com/kalidcode1/rental-backend', 
    
  },
  {
    title: 'Nahi Business Center: Custom Frontend',
    description:
      'My own frontend for the Nahi Business Center backend. It connects to the existing API for accounts, rent tracking, and owner messaging, showing that I can build on an existing system without breaking it.',
    technologies: ['React', 'JavaScript', 'REST API'], // adjust to what you use
    image: '/projects/nahiabt.png',
    demoUrl: '', // add the link after you deploy it
    githubUrl: '', 
    status: 'In progress',
  },
  {
    title: 'Subscription Tracker: Backend API',
    description:
      'The backend of a subscription tracker app, built to store and manage users\' subscriptions through an API. Source code is available on GitHub.',
    technologies: ['Node.js', 'Express', 'MongoDB','upstash','arcjet'], // adjust to match the repo
    image: '',
    demoUrl: '',
    githubUrl: 'https://github.com/kalidcode1/subscription-tracker', 
  },
];

const techColors = [
  'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
  'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
  'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
  'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300',
  'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-300',
  'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300',
  'bg-rose-100 text-rose-800 dark:bg-rose-900 dark:text-rose-300',
  'bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-300',
  'bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-300',
];

const getTechColor = (tech: string, index: number) =>
  techColors[(tech.length + index) % techColors.length];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Projects</h2>
          <div className="h-1 w-24 bg-gradient-to-r from-emerald-600 to-indigo-500 mx-auto rounded"></div>
          <p className="text-lg mt-6 max-w-3xl mx-auto">
            Explore my latest projects showcasing my skills in full-stack web development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Card
              key={project.title}
              className="group overflow-hidden rounded-xl border-0 shadow-lg hover:shadow-2xl transition-all duration-300 bg-gradient-to-tr from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 flex flex-col"
            >
              <div className="relative overflow-hidden h-52">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                ) : (
                  <div className="h-full w-full flex items-center justify-center bg-gradient-to-br from-emerald-600 to-indigo-600">
                    <Code2 className="h-16 w-16 text-white/80" />
                  </div>
                )}
                {project.status && (
                  <Badge className="absolute top-3 right-3 bg-black/70 text-white border-0">
                    {project.status}
                  </Badge>
                )}
              </div>

              <CardContent className="p-6 flex-1">
                <h3 className="text-xl font-bold mb-3 bg-gradient-to-r from-primary to-violet-500 bg-clip-text text-transparent">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-5 line-clamp-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap justify-center gap-2">
                  {project.technologies.map((tech, index) => (
                    <Badge
                      key={tech}
                      className={`${getTechColor(tech, index)} border-0 font-medium px-3 py-1`}
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>

              {(project.demoUrl || project.githubUrl) && (
                <CardFooter className="px-6 pb-6 pt-0 flex justify-between gap-4">
                  {project.demoUrl && (
                    <Button
                      variant="default"
                      size="sm"
                      className="flex-1 bg-gradient-to-r from-emerald-500 to-emerald-700 hover:from-emerald-600 hover:to-emerald-800 transition-all duration-300"
                      asChild
                    >
                      <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Live Site
                      </a>
                    </Button>
                  )}
                  {project.githubUrl && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 border-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300"
                      asChild
                    >
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center">
                        <Github className="h-4 w-4 mr-2" />
                        GitHub
                      </a>
                    </Button>
                  )}
                </CardFooter>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}