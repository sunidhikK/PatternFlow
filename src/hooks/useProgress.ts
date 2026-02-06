import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

export interface PatternProgress {
  id: string;
  pattern_id: string;
  status: 'not_started' | 'in_progress' | 'completed';
  problems_solved: number;
  last_practiced_at: string | null;
  notes: string | null;
}

export const useProgress = () => {
  const [progress, setProgress] = useState<PatternProgress[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { toast } = useToast();

  const fetchProgress = async () => {
    if (!user) {
      setProgress([]);
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from('pattern_progress')
        .select('*')
        .eq('user_id', user.id);

      if (error) throw error;
      setProgress(data as PatternProgress[]);
    } catch (error) {
      console.error('Error fetching progress:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProgress();
  }, [user]);

  const updateProgress = async (
    patternId: string, 
    updates: Partial<Omit<PatternProgress, 'id' | 'pattern_id'>>
  ) => {
    if (!user) {
      toast({
        title: "Sign in required",
        description: "Please sign in to track your progress.",
        variant: "destructive",
      });
      return;
    }

    try {
      const existing = progress.find(p => p.pattern_id === patternId);

      if (existing) {
        const { error } = await supabase
          .from('pattern_progress')
          .update({
            ...updates,
            last_practiced_at: new Date().toISOString(),
          })
          .eq('id', existing.id);

        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('pattern_progress')
          .insert({
            user_id: user.id,
            pattern_id: patternId,
            status: updates.status || 'in_progress',
            problems_solved: updates.problems_solved || 0,
            last_practiced_at: new Date().toISOString(),
            notes: updates.notes || null,
          });

        if (error) throw error;
      }

      await fetchProgress();
      
      toast({
        title: "Progress saved!",
        description: "Your learning progress has been updated.",
      });
    } catch (error) {
      console.error('Error updating progress:', error);
      toast({
        title: "Error",
        description: "Failed to update progress. Please try again.",
        variant: "destructive",
      });
    }
  };

  const getPatternProgress = (patternId: string): PatternProgress | undefined => {
    return progress.find(p => p.pattern_id === patternId);
  };

  const getOverallStats = () => {
    const completed = progress.filter(p => p.status === 'completed').length;
    const inProgress = progress.filter(p => p.status === 'in_progress').length;
    const totalProblems = progress.reduce((sum, p) => sum + p.problems_solved, 0);

    return { completed, inProgress, totalProblems };
  };

  return {
    progress,
    loading,
    updateProgress,
    getPatternProgress,
    getOverallStats,
    refetch: fetchProgress,
  };
};
