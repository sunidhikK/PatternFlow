import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AIAssistantPreview from '@/components/AIAssistantPreview';
import Footer from '@/components/Footer';
import { Brain, Target, TrendingUp, Users } from 'lucide-react';

const whyItWorks = [
  {
    icon: Target,
    title: "Pattern Recognition",
    description: "Instead of memorizing 500+ problems, learn 8-10 core patterns that cover 90% of interview questions."
  },
  {
    icon: Brain,
    title: "Deep Understanding",
    description: "We explain the 'why' behind each pattern, so you can adapt solutions to new problems."
  },
  {
    icon: TrendingUp,
    title: "Track Your Growth",
    description: "Monitor which patterns you've mastered and where you need more practice."
  },
  {
    icon: Users,
    title: "Built by Students",
    description: "Created by CSE students who went through the same struggle and found a better way."
  }
];

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      
      {/* Why It Works Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why <span className="gradient-text">PatternFlow</span> Works
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We've been through the grind. Solving random problems didn't work for us either. 
              Here's what actually does.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {whyItWorks.map((item, index) => (
              <div 
                key={index}
                className="glass-card p-6 text-center group hover:border-primary/30 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AIAssistantPreview />
      <Footer />
    </div>
  );
};

export default Index;
