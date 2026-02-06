import { Bot, Send, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const AIAssistantPreview = () => {
  const sampleMessages = [
    { role: 'user', content: 'What pattern should I use for "Container With Most Water"?' },
    { role: 'assistant', content: 'This is a classic **Two Pointers** problem! Start with pointers at both ends of the array. The key insight is that moving the pointer at the shorter line might give us a taller line, potentially increasing the area.' },
    { role: 'user', content: 'What\'s the time complexity?' },
    { role: 'assistant', content: 'The time complexity is **O(n)** where n is the length of the array. We traverse the array once with two pointers moving towards each other. Space complexity is **O(1)** since we only use two pointer variables.' },
  ];

  return (
    <section className="py-24 relative">
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Bot className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">AI-Powered Learning</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Your Personal <span className="gradient-text">Coding Coach</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              No more switching to ChatGPT. Ask about patterns, time complexity, 
              optimization strategies — all within your learning flow.
            </p>
          </div>

          {/* Chat preview */}
          <div className="glass-card overflow-hidden">
            {/* Header */}
            <div className="flex items-center gap-3 p-4 border-b border-border/50">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Sparkles className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">PatternFlow AI</h3>
                <p className="text-xs text-muted-foreground">Your coding pattern expert</p>
              </div>
            </div>

            {/* Messages */}
            <div className="p-4 space-y-4 max-h-80 overflow-y-auto">
              {sampleMessages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                      msg.role === 'user'
                        ? 'bg-primary text-primary-foreground rounded-br-md'
                        : 'bg-secondary/50 text-foreground rounded-bl-md'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Input preview */}
            <div className="p-4 border-t border-border/50">
              <div className="flex items-center gap-2">
                <div className="flex-1 rounded-xl bg-secondary/50 px-4 py-3 text-sm text-muted-foreground">
                  Ask about any coding pattern or problem...
                </div>
                <Button size="icon" className="rounded-xl shrink-0">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link to="/assistant">
              <Button size="lg" className="glow-button">
                Try AI Assistant
                <Bot className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIAssistantPreview;
