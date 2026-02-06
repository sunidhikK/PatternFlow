import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Pattern } from '@/data/patterns';
import { Badge } from '@/components/ui/badge';

interface PatternCardProps {
  pattern: Pattern;
  index: number;
}

const difficultyColors = {
  Beginner: 'bg-green-500/10 text-green-400 border-green-500/20',
  Intermediate: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  Advanced: 'bg-red-500/10 text-red-400 border-red-500/20',
};

const PatternCard = ({ pattern, index }: PatternCardProps) => {
  return (
    <Link
      to={`/pattern/${pattern.id}`}
      className="group glass-card-hover p-6 block"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{pattern.icon}</span>
          <div>
            <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
              {pattern.name}
            </h3>
            <Badge 
              variant="outline" 
              className={`mt-1 text-xs ${difficultyColors[pattern.difficulty]}`}
            >
              {pattern.difficulty}
            </Badge>
          </div>
        </div>
        <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
      </div>
      
      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
        {pattern.description}
      </p>
      
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <span className="inline-block w-2 h-2 rounded-full bg-primary/50"></span>
          {pattern.problemCount} problems
        </span>
        <span className="font-mono">{pattern.timeComplexity}</span>
      </div>
    </Link>
  );
};

export default PatternCard;
