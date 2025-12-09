import { StudentLayout } from '@/components/layouts/StudentLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkles, BookOpen, FileText, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function StudentRecommendations() {
  // Placeholder data - these would come from an API or context in a real implementation
  const recommendedQuizzes = [
    { id: 1, title: 'JavaScript Fundamentals Quiz', difficulty: 'Beginner', questions: 10 },
    { id: 2, title: 'React Hooks Practice', difficulty: 'Intermediate', questions: 15 },
    { id: 3, title: 'TypeScript Advanced Concepts', difficulty: 'Advanced', questions: 20 },
    { id: 4, title: 'CSS Grid Mastery', difficulty: 'Intermediate', questions: 12 },
    { id: 5, title: 'Node.js Basics', difficulty: 'Beginner', questions: 8 },
  ];

  const recommendedMaterials = [
    { id: 1, title: 'Web Development Best Practices', type: 'PDF', size: '2.4 MB' },
    { id: 2, title: 'React Performance Optimization Guide', type: 'Article', size: '15 min read' },
    { id: 3, title: 'TypeScript Handbook', type: 'E-book', size: '5.1 MB' },
    { id: 4, title: 'CSS Animations Tutorial', type: 'Video', size: '25 min' },
    { id: 5, title: 'API Design Principles', type: 'PDF', size: '1.8 MB' },
    { id: 6, title: 'Database Design Patterns', type: 'Article', size: '20 min read' },
  ];

  const recommendedCourses = [
    { id: 1, name: 'Advanced React Patterns', category: 'Frontend', duration: '6 weeks', students: 245 },
    { id: 2, name: 'Full Stack Development', category: 'Full Stack', duration: '12 weeks', students: 189 },
    { id: 3, name: 'Machine Learning Basics', category: 'Data Science', duration: '8 weeks', students: 312 },
    { id: 4, name: 'DevOps Fundamentals', category: 'DevOps', duration: '5 weeks', students: 156 },
    { id: 5, name: 'Mobile App Development', category: 'Mobile', duration: '10 weeks', students: 278 },
    { id: 6, name: 'Cloud Architecture', category: 'Cloud', duration: '7 weeks', students: 201 },
  ];

  return (
    <StudentLayout>
      <div className="space-y-8">
        {/* Page Header */}
        <div>
          <h2 className="text-3xl font-bold mb-2">Recommendations</h2>
          <p className="text-muted-foreground">Personalized content tailored to your learning journey</p>
        </div>

        {/* Recommended Quizzes Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-semibold">Recommended Quizzes</h3>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/student/exams">View All</Link>
            </Button>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4">
            {recommendedQuizzes.map((quiz) => (
              <Card key={quiz.id} className="min-w-[280px] shadow-sm hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="h-24 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg mb-4 flex items-center justify-center">
                    <Sparkles className="h-10 w-10 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{quiz.title}</CardTitle>
                  <CardDescription>{quiz.difficulty} • {quiz.questions} questions</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild className="w-full">
                    <Link to={`/student/exam/${quiz.id}`}>
                      <Play className="h-4 w-4 mr-2" />
                      Start Quiz
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Recommended Materials Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-semibold">Recommended Materials</h3>
            <Button variant="ghost" size="sm">View All</Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recommendedMaterials.map((material) => (
              <Card key={material.id} className="shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center flex-shrink-0">
                      <FileText className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold mb-1 truncate">{material.title}</h4>
                      <p className="text-sm text-muted-foreground">{material.type}</p>
                      <p className="text-xs text-muted-foreground mt-1">{material.size}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Recommended Courses Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-semibold">Recommended Courses</h3>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/student/courses">View All</Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendedCourses.map((course) => (
              <Card key={course.id} className="shadow-sm hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="h-32 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg mb-4 flex items-center justify-center">
                    <BookOpen className="h-12 w-12 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{course.name}</CardTitle>
                  <CardDescription>{course.category} • {course.duration}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{course.students} students enrolled</span>
                  </div>
                  <Button asChild className="w-full">
                    <Link to={`/student/course/${course.id}`}>
                      <Play className="h-4 w-4 mr-2" />
                      Enroll Now
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </StudentLayout>
  );
}

