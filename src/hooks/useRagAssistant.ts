import { useCallback, useState } from 'react';
import type { AssistantResponse, ChatMessage } from '../types';

export function useRagAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const ask = useCallback(async (rawQuery: string) => {
    const query = rawQuery.trim();
    if (!query || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      });

      const data = (await response.json()) as Partial<AssistantResponse> & { error?: string };

      if (!response.ok) {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: 'assistant',
            text: '',
            error:
              data.error ??
              'Unable to reach the archive assistant right now. You can browse the timeline and research sections directly.',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `asst-${Date.now()}`,
          role: 'assistant',
          text: data.answer ?? '',
          citations: data.citations ?? [],
          retrievedSources: data.retrievedSources ?? [],
          confidence: data.confidence ?? 'medium',
          cached: Boolean(data.cached),
          degraded: Boolean(data.degraded),
          elapsedMs: typeof data.elapsedMs === 'number' ? data.elapsedMs : undefined,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `net-${Date.now()}`,
          role: 'assistant',
          text: '',
          error:
            'Network error while contacting /api/ask. Check that the server is running and try again.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading]);

  const clear = useCallback(() => {
    setMessages([]);
  }, []);

  return { messages, isLoading, ask, clear };
}
