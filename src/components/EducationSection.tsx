import { useState } from 'react';
import { GraduationCap, Code, ExternalLink, Eye } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

type Certificate = {
  title: string;
  provider: string;
  icon: typeof Code;
  color: string;
  image?: string;     // optional: path to the certificate image in /public
  verifyUrl?: string; // optional: the Verify button only shows if this is filled in
};

export default function EducationSection() {
  const [selected, setSelected] = useState<Certificate | null>(null);

  const education = [
    {
      institution: "Arsi University – asella, Ethiopia",
      years: "2024 - 2027(expected)",
      degree: "Bachelor Degree In Computer Science (B.Sc. In CS)",
      icon: GraduationCap
    },
  ];
//the button for the certificate will only show if the verifyUrl is filled in. If the verifyUrl is not provided, the button will not be displayed.
  const certificates: Certificate[] = [
   
    {
      title: "Programming Fundamentals",
      provider: "Udacity",
      icon: Code,
      color: "bg-sky-100 dark:bg-sky-900/30 text-sky-600",
      image: "certificates/programming_Fundamental.png",
      verifyUrl: "",
    },
    {
      title: "javascript development",
      provider: "freeCodeCamp",
      icon: Code,
      color: "bg-purple-100 dark:bg-purple-900/30 text-purple-600",
      image: "/certificates/fcc.jpg",
      verifyUrl: "https://freecodecamp.org/certification/kalidxcode/javascript-v9",
    },
  ];

  return (
    <section id="education" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Education</h2>
          <div className="h-1 w-24 bg-gradient-to-r from-purple-600 to-blue-500 mx-auto rounded"></div>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">My academic background and ongoing learning journey</p>
        </div>

        {/* Education Timeline */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-8 text-center">Academic Background</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {education.map((item, index) => (
              <Card key={index} className="overflow-hidden transition-all duration-300 hover:shadow-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600">
                      <item.icon size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">{item.institution}</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{item.years}</p>
                      <p className="mt-2 font-medium">{item.degree}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Certificates */}
        <div>
          <h3 className="text-2xl font-bold mb-8 text-center">Professional Certificates</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certificates.map((cert, index) => {
              const clickable = Boolean(cert.image);
              return (
                <Card
                  key={index}
                  role={clickable ? "button" : undefined}
                  tabIndex={clickable ? 0 : undefined}
                  onClick={clickable ? () => setSelected(cert) : undefined}
                  onKeyDown={
                    clickable
                      ? (e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setSelected(cert);
                          }
                        }
                      : undefined
                  }
                  className={`transition-all duration-300 hover:scale-105 hover:shadow-md bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 ${
                    clickable ? "cursor-pointer" : ""
                  }`}
                >
                  <CardContent className="p-4">
                    <div className="flex flex-col items-center text-center">
                      <div className={`w-12 h-12 flex items-center justify-center rounded-full ${cert.color} mb-3`}>
                        <cert.icon size={22} />
                      </div>
                      <h4 className="font-medium">{cert.title}</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{cert.provider}</p>
                      {clickable && (
                        <span className="mt-3 inline-flex items-center text-xs font-medium text-emerald-600 dark:text-emerald-400">
                          <Eye className="h-3.5 w-3.5 mr-1" />
                          View certificate
                        </span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>

      {/* Certificate pop-up */}
      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{selected?.title}</DialogTitle>
            <DialogDescription>{selected?.provider}</DialogDescription>
          </DialogHeader>
          {selected?.image && (
            <img
              src={selected.image}
              alt={`${selected.title} certificate from ${selected.provider}`}
              className="w-full h-auto rounded-md border"
            />
          )}
          {selected?.verifyUrl && (
            <Button asChild className="w-full sm:w-auto sm:self-end">
              <a href={selected.verifyUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4 mr-2" />
                Verify certificate
              </a>
            </Button>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}