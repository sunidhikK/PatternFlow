import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, Loader2, Lightbulb, Clock, Target, Code2, BookOpen, Zap, ChevronRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import ReactMarkdown from 'react-markdown';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const suggestedQuestions = [
  { icon: Target, text: "What pattern for Two Sum?" },
  { icon: Clock, text: "Explain time complexity of merge sort" },
  { icon: Code2, text: "When to use Dynamic Programming?" },
  { icon: Zap, text: "Optimize my brute force solution" },
];

const capabilities = [
  {
    icon: Target,
    title: "Pattern Recognition",
    description: "Identify the right algorithmic pattern for any problem"
  },
  {
    icon: Clock,
    title: "Complexity Analysis",
    description: "Understand time & space complexity with clear explanations"
  },
  {
    icon: Lightbulb,
    title: "Optimization Tips",
    description: "Transform brute force into optimal solutions"
  },
  {
    icon: BookOpen,
    title: "Concept Clarity",
    description: "Deep dive into DSA concepts with examples"
  },
];

const AIAssistant = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  }, [input]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Simulate AI response (placeholder - will be replaced with actual AI integration)
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: generateResponse(userMessage.content),
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 1200);
  };

  const generateResponse = (query: string): string => {
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes('two sum') || lowerQuery.includes('two pointer')) {
      return `## Two Pointers Pattern

**When to use:** Problems involving pairs in sorted arrays or finding elements that satisfy a condition.

### Approach for Two Sum:
1. **Brute Force:** O(n²) - Check every pair
2. **Hash Map:** O(n) - Store complements
3. **Two Pointers:** O(n) - If array is sorted

\`\`\`python
def two_sum_sorted(nums, target):
    left, right = 0, len(nums) - 1
    while left < right:
        curr_sum = nums[left] + nums[right]
        if curr_sum == target:
            return [left, right]
        elif curr_sum < target:
            left += 1
        else:
            right -= 1
\`\`\`

**Time:** O(n) | **Space:** O(1)`;
    }
    
    if (lowerQuery.includes('dynamic programming') || lowerQuery.includes('dp')) {
      return `## Dynamic Programming

**Core Concept:** Break complex problems into overlapping subproblems and store solutions.

### When to Use DP:
- ✅ Optimal substructure exists
- ✅ Overlapping subproblems present
- ✅ "Count ways", "min/max", "possible or not" questions

### DP Framework:
1. **Define state** - What variables define a subproblem?
2. **Recurrence relation** - How do states connect?
3. **Base cases** - Starting points
4. **Order of computation** - Bottom-up or top-down?

**Common Patterns:** Fibonacci, Knapsack, LCS, Matrix Chain`;
    }

    if (lowerQuery.includes('time complexity') || lowerQuery.includes('complexity')) {
      return `## Time Complexity Analysis

### Common Complexities (Best to Worst):
| Complexity | Name | Example |
|------------|------|---------|
| O(1) | Constant | Array access |
| O(log n) | Logarithmic | Binary search |
| O(n) | Linear | Single loop |
| O(n log n) | Linearithmic | Merge sort |
| O(n²) | Quadratic | Nested loops |
| O(2ⁿ) | Exponential | Recursive subsets |

### Tips for Analysis:
1. Count the dominant operations
2. Consider worst-case scenarios
3. Drop constants and lower-order terms`;
    }

    return `## Let me help you with that!

Based on your question, here's my analysis:

### Key Points:
- **Understand the problem** - What's the input/output?
- **Identify patterns** - Does it match known techniques?
- **Analyze constraints** - They hint at expected complexity

### Recommended Approach:
1. Start with a brute force solution
2. Identify bottlenecks
3. Apply relevant patterns
4. Optimize step by step

Would you like me to dive deeper into any specific aspect? I can help with:
- Pattern identification
- Code walkthrough
- Complexity analysis`;
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSuggestionClick = (question: string) => {
    setInput(question);
    textareaRef.current?.focus();
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 pt-20 pb-6">
        <div className="container mx-auto px-4 h-full">
          <div className="grid lg:grid-cols-[1fr_320px] gap-6 h-full max-w-6xl mx-auto">
            
            {/* Main Chat Area */}
            <div className="flex flex-col min-h-[600px] lg:min-h-0">
              {/* Chat Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20">
                  <Bot className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h1 className="text-lg font-semibold">PatternFlow AI</h1>
                  <p className="text-xs text-muted-foreground">Your DSA learning companion</p>
                </div>
                <div className="ml-auto flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                  <span className="text-xs text-primary font-medium">Online</span>
                </div>
              </div>

              {/* Chat Container */}
              <div className="flex-1 glass-card flex flex-col overflow-hidden">
                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center px-4">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 flex items-center justify-center mb-4">
                        <Sparkles className="h-8 w-8 text-primary" />
                      </div>
                      <h2 className="text-xl font-semibold mb-2">How can I help you today?</h2>
                      <p className="text-sm text-muted-foreground max-w-md mb-6">
                        Ask me about any LeetCode problem, algorithm pattern, or DSA concept. 
                        I'm here to help you understand, not just solve.
                      </p>
                      
                      {/* Quick Suggestions */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full max-w-md">
                        {suggestedQuestions.map((q, i) => (
                          <button
                            key={i}
                            onClick={() => handleSuggestionClick(q.text)}
                            className="flex items-center gap-2 px-4 py-3 rounded-xl bg-secondary/50 hover:bg-secondary border border-border/50 hover:border-primary/30 transition-all text-left group"
                          >
                            <q.icon className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                            <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">{q.text}</span>
                            <ChevronRight className="h-3 w-3 text-muted-foreground/50 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <>
                      {messages.map((msg) => (
                        <div
                          key={msg.id}
                          className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                        >
                          <div
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                              msg.role === 'user' 
                                ? 'bg-primary' 
                                : 'bg-gradient-to-br from-secondary to-secondary/50 border border-border/50'
                            }`}
                          >
                            {msg.role === 'user' ? (
                              <User className="h-4 w-4 text-primary-foreground" />
                            ) : (
                              <Bot className="h-4 w-4 text-primary" />
                            )}
                          </div>
                          <div className={`flex flex-col gap-1 max-w-[85%] ${msg.role === 'user' ? 'items-end' : ''}`}>
                            <div
                              className={`rounded-2xl px-4 py-3 ${
                                msg.role === 'user'
                                  ? 'bg-primary text-primary-foreground rounded-tr-sm'
                                  : 'bg-secondary/30 border border-border/50 rounded-tl-sm'
                              }`}
                            >
                              {msg.role === 'assistant' ? (
                                <div className="prose prose-sm prose-invert max-w-none 
                                  prose-headings:text-foreground prose-headings:font-semibold prose-headings:mt-4 prose-headings:mb-2
                                  prose-p:text-foreground/90 prose-p:my-2
                                  prose-strong:text-primary prose-strong:font-semibold
                                  prose-code:text-primary prose-code:bg-primary/10 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-code:text-xs
                                  prose-pre:bg-background/50 prose-pre:border prose-pre:border-border/50 prose-pre:rounded-lg
                                  prose-ul:my-2 prose-li:text-foreground/90
                                  prose-table:text-sm prose-th:text-foreground prose-td:text-foreground/80">
                                  <ReactMarkdown>{msg.content}</ReactMarkdown>
                                </div>
                              ) : (
                                <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                              )}
                            </div>
                            <span className="text-[10px] text-muted-foreground/60 px-1">
                              {formatTime(msg.timestamp)}
                            </span>
                          </div>
                        </div>
                      ))}
                      
                      {isLoading && (
                        <div className="flex gap-3">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-secondary to-secondary/50 border border-border/50">
                            <Bot className="h-4 w-4 text-primary" />
                          </div>
                          <div className="bg-secondary/30 border border-border/50 rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-2">
                            <Loader2 className="h-4 w-4 animate-spin text-primary" />
                            <span className="text-sm text-muted-foreground">Analyzing...</span>
                          </div>
                        </div>
                      )}
                    </>
                  )}
                  
                  <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="border-t border-border/50 p-4 bg-card/30">
                  <div className="flex gap-3 items-end">
                    <div className="flex-1 relative">
                      <Textarea
                        ref={textareaRef}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Ask about any pattern, problem, or concept..."
                        className="min-h-[48px] max-h-[120px] resize-none bg-secondary/30 border-border/50 rounded-xl pr-4 focus:border-primary/50 transition-colors"
                        rows={1}
                      />
                    </div>
                    <Button 
                      onClick={handleSend} 
                      disabled={!input.trim() || isLoading}
                      size="icon"
                      className="h-12 w-12 rounded-xl shrink-0"
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                  <p className="text-[10px] text-muted-foreground/60 mt-2 text-center">
                    Enter to send • Shift+Enter for new line
                  </p>
                </div>
              </div>
            </div>

            {/* Sidebar - Info Panel */}
            <div className="hidden lg:flex flex-col gap-4">
              {/* Capabilities */}
              <div className="glass-card p-4">
                <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                  <Zap className="h-4 w-4 text-primary" />
                  Capabilities
                </h3>
                <div className="space-y-3">
                  {capabilities.map((cap, i) => (
                    <div key={i} className="flex gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-secondary/50">
                        <cap.icon className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{cap.title}</p>
                        <p className="text-xs text-muted-foreground">{cap.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tips */}
              <div className="glass-card p-4">
              <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                <Lightbulb className="h-4 w-4 text-primary" />
                Pro Tips
              </h3>
                <ul className="space-y-2 text-xs text-muted-foreground">
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    Be specific about the problem you're solving
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    Ask for step-by-step breakdowns
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    Request complexity analysis
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    Compare different approaches
                  </li>
                </ul>
              </div>

              {/* Project Info */}
              <div className="glass-card p-4 mt-auto">
                <div className="text-center">
                  <p className="text-xs text-muted-foreground mb-1">Built with 💻 by</p>
                  <p className="text-sm font-medium">CSE Students</p>
                  <p className="text-[10px] text-muted-foreground">B.Tech 3rd Year Project</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AIAssistant;
