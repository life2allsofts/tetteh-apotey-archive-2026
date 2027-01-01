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
  degraded?: boolean;
  elapsedMs?: number;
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
    const reqStart = Date.now();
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
      const elapsedMs = Date.now() - reqStart;
      console.log(`[api/ask] status=200 cached=true totalMs=${elapsedMs}`);
      res.json({ ...cachedHit, cached: true, elapsedMs });
      return;
    }

    const retrievalStart = Date.now();
    const retrieved = retriever.retrieve(query, 4);
    const retrievalMs = Date.now() - retrievalStart;
    const retrievedSources = retrieved.map((chunk) => ({
      sourceId: chunk.id,
      label: chunk.source,
      sectionAnchor: chunk.sectionAnchor,
    }));

    try {
      const modelStart = Date.now();
      const llmResult = await askGroundedGemini(query, retrieved, {
        client: options?.llmClient,
      });
      const modelMs = Date.now() - modelStart;
      const elapsedMs = Date.now() - reqStart;

      console.log(
        `[api/ask] status=200 cached=false retrievalMs=${retrievalMs} modelMs=${modelMs} totalMs=${elapsedMs}`
      );

      const payload: AskApiResponse = {
        answer: llmResult.answer,
        citations: llmResult.citations,
        confidence: llmResult.confidence,
        retrievedSources,
        cached: false,
        elapsedMs,
      };

      cache.set(cacheKey, payload);
      res.json(payload);
    } catch (error) {
      const elapsedMs = Date.now() - reqStart;
      if (error instanceof AiServiceError && error.code === 'TIMEOUT') {
        console.warn(
          `[api/ask] status=200 degraded=timeout retrievalMs=${retrievalMs} totalMs=${elapsedMs}`
        );
        const excerptList = retrieved
          .slice(0, 3)
          .map((chunk) => `• ${chunk.source} [${chunk.id}]: ${chunk.text.slice(0, 180)}…`)
          .join('\n');

        res.json({
          answer: `The archive assistant is slow right now (timed out after 20s). Here are the closest matching archive passages directly from the corpus:\n\n${excerptList}`,
          citations: retrieved.slice(0, 3).map((chunk) => chunk.id),
          confidence: 'low',
          retrievedSources,
          cached: false,
          degraded: true,
          elapsedMs,
        } satisfies AskApiResponse);
        return;
      }

      if (error instanceof AiServiceError) {
        console.warn(
          `[api/ask] status=${error.statusCode} code=${error.code} retrievalMs=${retrievalMs} totalMs=${elapsedMs}`
        );
        res.status(error.statusCode).json({
          error: error.message,
          code: error.code,
          retryable: error.retryable,
        });
        return;
      }

      console.error(`[api/ask] status=500 totalMs=${elapsedMs}`, error);
      res.status(500).json({
        error: 'An unexpected server error occurred while querying the archive assistant.',
        code: 'INTERNAL_ERROR',
        retryable: true,
      });
    }
  });

  return router;
}
