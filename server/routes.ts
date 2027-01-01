import express from 'express';
import { LruCache, normalizeQueryKey } from './cache.ts';
import { AiServiceError, askGroundedGemini } from './llmService.ts';
import type { LlmClientLike } from './llmService.ts';
import { RagRetriever, loadDefaultCorpus } from './ragRetriever.ts';

export interface AskApiResponse {
  answer: string;
  citations: string[];
  confidence: 'high' | 'medium' | 'low';
  retrievedSources: Array<{
    sourceId: string;
    label: string;
    sectionAnchor: string;
  }>;
  cached: boolean;
}

export function createArchiveRouter(options?: {
  retriever?: RagRetriever;
  llmClient?: LlmClientLike;
}) {
  const router = express.Router();
  const retriever = options?.retriever ?? new RagRetriever(loadDefaultCorpus());
  const cache = new LruCache<AskApiResponse>(100);

  router.get('/health', (_req, res) => {
    res.json({
      status: 'ok',
      corpusChunks: retriever.getAllChunks().length,
      cacheSize: cache.size,
      assistantConfigured: Boolean(process.env.GEMINI_API_KEY?.trim() || options?.llmClient),
    });
  });

  router.post('/ask', async (req, res) => {
    const rawQuery = (req.body as { query?: unknown } | undefined)?.query;
    if (typeof rawQuery !== 'string') {
      res.status(400).json({ error: 'Please provide a question as a text string.', code: 'INVALID_QUERY' });
      return;
    }

    const query = rawQuery.trim();
    if (query.length < 3) {
      res.status(400).json({ error: 'Please ask a slightly longer question (at least 3 characters).', code: 'QUERY_TOO_SHORT' });
      return;
    }

    if (query.length > 500) {
      res.status(400).json({ error: 'Questions must be 500 characters or fewer.', code: 'QUERY_TOO_LONG' });
      return;
    }

    const cacheKey = normalizeQueryKey(query);
    const cachedHit = cache.get(cacheKey);
    if (cachedHit) {
      res.json({ ...cachedHit, cached: true });
      return;
    }

    try {
      const retrieved = retriever.retrieve(query, 4);
      const llmResult = await askGroundedGemini(query, retrieved, {
        client: options?.llmClient,
      });

      const payload: AskApiResponse = {
        answer: llmResult.answer,
        citations: llmResult.citations,
        confidence: llmResult.confidence,
        retrievedSources: retrieved.map((chunk) => ({
          sourceId: chunk.id,
          label: chunk.source,
          sectionAnchor: chunk.sectionAnchor,
        })),
        cached: false,
      };

      cache.set(cacheKey, payload);
      res.json(payload);
    } catch (error) {
      if (error instanceof AiServiceError) {
        res.status(error.statusCode).json({
          error: error.message,
          code: error.code,
          retryable: error.retryable,
        });
        return;
      }

      res.status(500).json({
        error: 'An unexpected server error occurred while querying the archive assistant.',
        code: 'INTERNAL_ERROR',
        retryable: true,
      });
    }
  });

  return router;
}
