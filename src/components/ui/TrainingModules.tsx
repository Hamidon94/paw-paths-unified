import React, { useState, useEffect } from 'react';
import { Header } from "@/components/ui/header";
import { Footer } from "@/components/ui/footer";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useNavigate } from 'react-router-dom';
import { supabase } from "@/integrations/supabase/client";
import { Award, BookOpen, CheckCircle, Lock } from 'lucide-react';

const TrainingModules = () => {
  const [user, setUser] = useState<any>(null);
  const [modules, setModules] = useState<any[]>([]);
  const [progress, setProgress] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate('/auth');
      } else {
        setUser(user);
        fetchModules(user.id);
      }
    };
    checkUser();
  }, [navigate]);

  const fetchModules = async (userId: string) => {
    // Fetch training modules
    const { data: modulesData } = await supabase
      .from('training_modules')
      .select('*')
      .order('id');

    if (modulesData) {
      setModules(modulesData);
    }

    // Fetch user progress
    const { data: progressData } = await supabase
      .from('walker_training_progress')
      .select('*')
      .eq('walker_id', userId);

    if (progressData) {
      setProgress(progressData);
    }
  };

  const getModuleProgress = (moduleId: number) => {
    return progress.find(p => p.module_id === moduleId);
  };

  const handleStartModule = (moduleId: number) => {
    navigate(`/training/module/${moduleId}`);
  };

  const completedModules = progress.filter(p => p.completed).length;
  const totalModules = modules.length;
  const overallProgress = totalModules > 0 ? (completedModules / totalModules) * 100 : 0;

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-background to-muted/20">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-24">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 bg-gradient-primary bg-clip-text text-transparent">
            Formation et Certification
          </h1>

          {/* Progress Overview */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Votre progression</CardTitle>
              <CardDescription>
                Complétez tous les modules pour obtenir des badges de spécialisation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">
                    {completedModules} / {totalModules} modules complétés
                  </span>
                  <span className="text-sm font-medium">{Math.round(overallProgress)}%</span>
                </div>
                <Progress value={overallProgress} className="h-3" />
              </div>
            </CardContent>
          </Card>

          {/* Modules List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {modules.map((module, index) => {
              const moduleProgress = getModuleProgress(module.id);
              const isCompleted = moduleProgress?.completed || false;
              const isLocked = index > 0 && !getModuleProgress(modules[index - 1].id)?.completed;

              return (
                <Card key={module.id} className={isLocked ? 'opacity-60' : ''}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <BookOpen className="h-5 w-5 text-primary" />
                          <CardTitle className="text-xl">{module.title}</CardTitle>
                        </div>
                        <CardDescription>{module.description}</CardDescription>
                      </div>
                      {isCompleted && (
                        <CheckCircle className="h-6 w-6 text-green-500" />
                      )}
                      {isLocked && (
                        <Lock className="h-6 w-6 text-muted-foreground" />
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {module.badge_name && (
                        <div className="flex items-center gap-2">
                          <Award className="h-4 w-4 text-primary" />
                          <span className="text-sm">
                            Badge: <strong>{module.badge_name}</strong>
                          </span>
                        </div>
                      )}

                      {isCompleted && moduleProgress?.quiz_score && (
                        <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                          <span className="text-sm font-medium text-green-700">
                            Score du quiz: {moduleProgress.quiz_score}%
                          </span>
                          <Badge variant="default">Complété</Badge>
                        </div>
                      )}

                      <Button
                        onClick={() => handleStartModule(module.id)}
                        disabled={isLocked}
                        className="w-full"
                        variant={isCompleted ? 'outline' : 'default'}
                      >
                        {isLocked && 'Verrouillé'}
                        {!isLocked && !isCompleted && 'Commencer'}
                        {!isLocked && isCompleted && 'Revoir'}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Earned Badges */}
          {completedModules > 0 && (
            <Card className="mt-8">
              <CardHeader>
                <CardTitle>Badges obtenus</CardTitle>
                <CardDescription>Vos certifications et spécialisations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-4">
                  {modules
                    .filter(m => getModuleProgress(m.id)?.completed)
                    .map(m => (
                      <div
                        key={m.id}
                        className="flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-lg"
                      >
                        <Award className="h-5 w-5 text-primary" />
                        <span className="font-medium">{m.badge_name}</span>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default TrainingModules;
