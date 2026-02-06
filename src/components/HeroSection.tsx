import { ArrowRight, Brain, Code2, Sparkles, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
      </div>

      {/* Grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px),
                           linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-fade-in">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Stop memorizing. Start understanding.</span>
          </div>

          {/* Main heading */}
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 animate-fade-in" style={{ animationDelay: '100ms' }}>
            Master LeetCode
            <br />
            <span className="gradient-text">Through Patterns</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in" style={{ animationDelay: '200ms' }}>
            Learn the fundamental patterns behind coding problems. Two Pointers, 
            Sliding Window, Dynamic Programming — understand once, solve hundreds.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-in" style={{ animationDelay: '300ms' }}>
            <Link to="/patterns">
              <Button size="lg" className="glow-button text-base px-8 h-12">
                Explore Patterns
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link to="/assistant">
              <Button size="lg" variant="outline" className="text-base px-8 h-12">
                <Brain className="mr-2 h-4 w-4" />
                Try AI Assistant
              </Button>
            </Link>
          </div>

          {/* Feature pills */}
          <div className="flex flex-wrap items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: '400ms' }}>
            <FeaturePill icon={<Code2 className="h-4 w-4" />} text="8+ Core Patterns" />
            <FeaturePill icon={<Zap className="h-4 w-4" />} text="200+ Problems" />
            <FeaturePill icon={<Brain className="h-4 w-4" />} text="AI-Powered Hints" />
          </div>
        </div>

        {/* Floating code preview */}
        <div className="mt-20 max-w-3xl mx-auto animate-fade-in" style={{ animationDelay: '500ms' }}>
          <div className="glass-card p-1 animate-float">
            <div className="bg-secondary/50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-3 h-3 rounded-full bg-destructive/60" />
                <div className="w-3 h-3 rounded-full bg-pattern-binary-search/60" />
                <div className="w-3 h-3 rounded-full bg-pattern-greedy/60" />
                <span className="ml-2 text-xs text-muted-foreground font-mono">two_pointers.py</span>
              </div>
              <pre className="text-sm font-mono text-muted-foreground overflow-x-auto">
                <code>{`def two_sum(nums, target):
    left, right = 0, len(nums) - 1
    
    while left < right:
        current_sum = nums[left] + nums[right]
        if current_sum == target:
            return [left, right]
        elif current_sum < target:
            left += 1
        else:
            right -= 1`}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FeaturePill = ({ icon, text }: { icon: React.ReactNode; text: string }) => (
  <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border/50 text-sm text-muted-foreground">
    {icon}
    <span>{text}</span>
  </div>
);

export default HeroSection;
