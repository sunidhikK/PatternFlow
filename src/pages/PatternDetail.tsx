import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Clock, HardDrive, Lightbulb } from 'lucide-react';
import { getPatternById } from '@/data/patterns';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const difficultyColors = {
  Easy: 'bg-green-500/10 text-green-400 border-green-500/20',
  Medium: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  Hard: 'bg-red-500/10 text-red-400 border-red-500/20',
};

const PatternDetail = () => {
  const { id } = useParams<{ id: string }>();
  const pattern = getPatternById(id || '');

  if (!pattern) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 pt-32 text-center">
          <h1 className="text-2xl font-bold mb-4">Pattern not found</h1>
          <Link to="/patterns">
            <Button variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Patterns
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <Link 
            to="/patterns" 
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Patterns
          </Link>

          {/* Header */}
          <div className="flex items-start gap-4 mb-8">
            <span className="text-5xl">{pattern.icon}</span>
            <div>
              <h1 className="text-4xl font-bold mb-2">{pattern.name}</h1>
              <p className="text-xl text-muted-foreground">{pattern.description}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Overview */}
              <section className="glass-card p-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-primary" />
                  Overview
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {pattern.overview}
                </p>
              </section>

              {/* When to use */}
              <section className="glass-card p-6">
                <h2 className="text-xl font-semibold mb-4">When to Use</h2>
                <ul className="space-y-2">
                  {pattern.whenToUse.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-muted-foreground">
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              {/* Code template */}
              <section className="glass-card p-6">
                <h2 className="text-xl font-semibold mb-4">Code Template</h2>
                <div className="bg-secondary/50 rounded-lg p-4 overflow-x-auto">
                  <pre className="text-sm font-mono text-muted-foreground">
                    <code>{pattern.template}</code>
                  </pre>
                </div>
              </section>

              {/* Practice Problems */}
              <section className="glass-card p-6">
                <h2 className="text-xl font-semibold mb-4">Practice Problems</h2>
                <div className="space-y-3">
                  {pattern.problems.map((problem) => (
                    <a
                      key={problem.id}
                      href={problem.leetcodeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors group"
                    >
                      <span className="font-medium group-hover:text-primary transition-colors">
                        {problem.title}
                      </span>
                      <div className="flex items-center gap-3">
                        <Badge 
                          variant="outline" 
                          className={difficultyColors[problem.difficulty]}
                        >
                          {problem.difficulty}
                        </Badge>
                        <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                    </a>
                  ))}
                </div>
              </section>
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              {/* Complexity card */}
              <div className="glass-card p-6">
                <h3 className="font-semibold mb-4">Complexity</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Time</p>
                      <p className="font-mono font-medium">{pattern.timeComplexity}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <HardDrive className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Space</p>
                      <p className="font-mono font-medium">{pattern.spaceComplexity}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats card */}
              <div className="glass-card p-6">
                <h3 className="font-semibold mb-4">Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Problems</span>
                    <span className="font-medium">{pattern.problemCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Difficulty</span>
                    <Badge variant="outline">{pattern.difficulty}</Badge>
                  </div>
                </div>
              </div>

              {/* AI Help CTA */}
              <div className="glass-card p-6 border-primary/20">
                <h3 className="font-semibold mb-2">Need Help?</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Ask our AI assistant for hints, explanations, or optimization tips.
                </p>
                <Link to="/assistant">
                  <Button className="w-full">Ask AI Assistant</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PatternDetail;
