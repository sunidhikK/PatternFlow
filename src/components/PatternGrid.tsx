import { patterns } from '@/data/patterns';
import PatternCard from './PatternCard';

const PatternGrid = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Core <span className="gradient-text">Patterns</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Master these fundamental patterns and you'll be able to recognize and solve 
            the majority of coding interview problems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {patterns.map((pattern, index) => (
            <PatternCard key={pattern.id} pattern={pattern} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PatternGrid;
