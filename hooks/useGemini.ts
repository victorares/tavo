import { useState, useCallback } from 'react';
import { getSuggestions, SuggestionContext } from '@/lib/gemini';

export function useGemini() {
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const fetchSuggestions = useCallback(async (ctx: SuggestionContext) => {
    if (ctx.recentTranscript.length === 0) return;
    setLoading(true);
    try {
      const result = await getSuggestions(ctx);
      setSuggestions(result);
    } finally {
      setLoading(false);
    }
  }, []);

  const clear = () => setSuggestions([]);

  return { suggestions, loading, fetchSuggestions, clear };
}
