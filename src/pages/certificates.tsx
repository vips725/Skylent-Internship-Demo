import { mockCertificates } from "../data/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Award, Download, Lock, CheckCircle2 } from "lucide-react";

export default function Certificates() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">My Certificates</h1>
        <p className="text-muted-foreground">Download and share your earned course certificates.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {mockCertificates.map(cert => (
          <Card key={cert.id} className={`overflow-hidden border-border/50 transition-all ${
            cert.locked ? "opacity-75 grayscale hover:grayscale-0" : "hover:shadow-md"
          }`}>
            <CardContent className="p-0">
              <div className="flex flex-col sm:flex-row">
                
                {/* Visual Certificate Representation */}
                <div className={`h-48 sm:h-auto sm:w-1/3 p-6 flex flex-col items-center justify-center relative shrink-0 ${
                  cert.locked ? "bg-muted" : "bg-gradient-to-br from-primary/80 to-primary text-primary-foreground"
                }`}>
                  {cert.locked ? (
                    <Lock className="w-12 h-12 text-muted-foreground/50 mb-3" />
                  ) : (
                    <Award className="w-16 h-16 mb-3 opacity-90" />
                  )}
                  
                  {!cert.locked && (
                    <div className="text-center">
                      <div className="text-[10px] uppercase tracking-widest opacity-80 font-medium">Certificate of</div>
                      <div className="text-sm font-bold tracking-wide">Completion</div>
                    </div>
                  )}

                  {/* Decorative Elements */}
                  {!cert.locked && (
                    <>
                      <div className="absolute top-2 left-2 w-2 h-2 rounded-full bg-white/20" />
                      <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-white/20" />
                      <div className="absolute bottom-2 left-2 w-2 h-2 rounded-full bg-white/20" />
                      <div className="absolute bottom-2 right-2 w-2 h-2 rounded-full bg-white/20" />
                      <div className="absolute inset-2 border border-white/10 rounded-sm pointer-events-none" />
                    </>
                  )}
                </div>

                {/* Details Area */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <Badge variant={cert.locked ? "outline" : "default"} className={cert.locked ? "text-muted-foreground" : "bg-green-500/10 text-green-600 dark:text-green-400 hover:bg-green-500/20 border-none"}>
                        {cert.locked ? "Locked" : "Earned"}
                      </Badge>
                      {!cert.locked && (
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                      )}
                    </div>
                    
                    <h3 className="text-xl font-bold leading-tight mt-3 mb-2">{cert.title}</h3>
                    
                    {cert.locked ? (
                      <p className="text-sm text-muted-foreground">
                        Complete all modules and pass the final assessment to unlock this certificate.
                      </p>
                    ) : (
                      <p className="text-sm text-muted-foreground">
                        Issued on {new Date(cert.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                      </p>
                    )}
                  </div>

                  <div className="mt-6 pt-4 border-t border-border/50">
                    <Button 
                      variant={cert.locked ? "secondary" : "default"} 
                      className="w-full gap-2"
                      disabled={cert.locked}
                    >
                      {cert.locked ? (
                        <>
                          <Lock className="w-4 h-4" /> Locked
                        </>
                      ) : (
                        <>
                          <Download className="w-4 h-4" /> Download PDF
                        </>
                      )}
                    </Button>
                  </div>
                </div>

              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
