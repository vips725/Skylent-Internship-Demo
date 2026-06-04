import { useState } from "react";
import { mockQuizzes, Quiz } from "../data/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Clock, HelpCircle, Target, ArrowRight, ArrowLeft, CheckCircle2, XCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Quizzes() {
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleStartQuiz = (quiz: Quiz) => {
    setActiveQuiz(quiz);
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setIsSubmitted(false);
  };

  const handleAnswerSelect = (optionIndex: number) => {
    if (isSubmitted) return;
    setSelectedAnswers(prev => ({ ...prev, [currentQuestionIndex]: optionIndex }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < (activeQuiz?.questions.length || 0) - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
  };

  const exitQuiz = () => {
    setActiveQuiz(null);
  };

  if (activeQuiz) {
    // If it's a dummy quiz without actual questions in mockData
    if (activeQuiz.questions.length === 0) {
      return (
        <div className="max-w-2xl mx-auto mt-20 text-center space-y-6">
          <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <Target className="w-10 h-10 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-bold">Quiz content under construction</h2>
          <p className="text-muted-foreground">This quiz doesn't have interactive questions loaded yet.</p>
          <Button onClick={exitQuiz}>Back to Quizzes</Button>
        </div>
      );
    }

    const question = activeQuiz.questions[currentQuestionIndex];
    const isLastQuestion = currentQuestionIndex === activeQuiz.questions.length - 1;
    const progress = ((currentQuestionIndex + 1) / activeQuiz.questions.length) * 100;

    let score = 0;
    if (isSubmitted) {
      activeQuiz.questions.forEach((q, idx) => {
        if (selectedAnswers[idx] === q.correctAnswerIndex) score++;
      });
    }

    return (
      <div className="max-w-3xl mx-auto animate-in fade-in duration-300">
        <Button variant="ghost" className="mb-6 -ml-4 text-muted-foreground" onClick={exitQuiz}>
          <ArrowLeft className="w-4 h-4 mr-2" /> Exit Quiz
        </Button>

        {isSubmitted ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-card border rounded-2xl p-8 text-center"
          >
            <div className="w-24 h-24 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <Target className="w-12 h-12" />
            </div>
            <h2 className="text-3xl font-bold mb-2">Quiz Complete!</h2>
            <p className="text-muted-foreground mb-8">You've successfully finished {activeQuiz.title}.</p>
            
            <div className="flex justify-center items-center gap-8 mb-8">
              <div className="text-center">
                <div className="text-5xl font-bold text-primary mb-1">{score}</div>
                <div className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Correct</div>
              </div>
              <div className="text-3xl text-muted-foreground font-light">/</div>
              <div className="text-center">
                <div className="text-5xl font-bold text-foreground mb-1">{activeQuiz.questions.length}</div>
                <div className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Total</div>
              </div>
            </div>

            <Button onClick={exitQuiz} className="h-12 px-8 text-base">View All Quizzes</Button>
          </motion.div>
        ) : (
          <div className="space-y-8">
            <div>
              <div className="flex justify-between text-sm font-medium mb-3 text-muted-foreground">
                <span>Question {currentQuestionIndex + 1} of {activeQuiz.questions.length}</span>
                <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {activeQuiz.timeLimit} min remaining</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuestionIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="bg-card border rounded-2xl p-6 sm:p-10 shadow-sm"
              >
                <h3 className="text-2xl font-semibold mb-8 leading-tight">{question.question}</h3>

                <div className="space-y-3">
                  {question.options.map((opt, oIdx) => {
                    const isSelected = selectedAnswers[currentQuestionIndex] === oIdx;
                    return (
                      <button
                        key={oIdx}
                        onClick={() => handleAnswerSelect(oIdx)}
                        className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-center justify-between ${
                          isSelected 
                            ? "border-primary bg-primary/5 shadow-sm" 
                            : "border-transparent bg-muted/50 hover:bg-muted"
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center font-medium ${
                            isSelected ? "bg-primary text-primary-foreground" : "bg-background text-muted-foreground"
                          }`}>
                            {String.fromCharCode(65 + oIdx)}
                          </div>
                          <span className={isSelected ? "font-medium" : ""}>{opt}</span>
                        </div>
                        {isSelected && <div className="w-3 h-3 rounded-full bg-primary" />}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-between items-center">
              <Button variant="outline" onClick={handlePrev} disabled={currentQuestionIndex === 0} className="h-12 px-6">
                Previous
              </Button>
              
              {isLastQuestion ? (
                <Button 
                  onClick={handleSubmit} 
                  className="h-12 px-8 font-medium"
                  disabled={selectedAnswers[currentQuestionIndex] === undefined}
                >
                  Submit Quiz
                </Button>
              ) : (
                <Button 
                  onClick={handleNext} 
                  className="h-12 px-8"
                  disabled={selectedAnswers[currentQuestionIndex] === undefined}
                >
                  Next Question <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Quiz Listing View
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Quizzes & Assessments</h1>
        <p className="text-muted-foreground">Test your knowledge and earn badges to show off your skills.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockQuizzes.map(quiz => (
          <Card key={quiz.id} className="flex flex-col border-border/50 hover:border-primary/50 transition-colors shadow-sm">
            <CardContent className="p-6 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <Badge variant={quiz.difficulty === 'Hard' ? 'destructive' : quiz.difficulty === 'Medium' ? 'default' : 'secondary'}>
                  {quiz.difficulty}
                </Badge>
                <Badge variant="outline" className="text-muted-foreground">{quiz.subject}</Badge>
              </div>
              
              <h3 className="text-xl font-semibold mb-6 flex-1">{quiz.title}</h3>
              
              <div className="space-y-4">
                <div className="flex justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4" />
                    <span>{quiz.questionsCount} Questions</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{quiz.timeLimit} mins</span>
                  </div>
                </div>
                
                <Button className="w-full group" onClick={() => handleStartQuiz(quiz)}>
                  Start Quiz
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
