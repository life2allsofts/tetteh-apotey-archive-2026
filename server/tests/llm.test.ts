import assert from 'node:assert/strict';
import test from 'node:test';
import { AiServiceError, askGroundedGemini, parseStructuredPayload } from '../llmService.ts';
import type { LlmClientLike } from '../llmService.ts';
import type { RetrievedChunk } from '../ragRetriever.ts';

const sampleChunks: RetrievedChunk[] = [
  {
    id: 'paper:terrainforge',
    source: 'TerrainForge Nationwide Validation Paper',
    sectionAnchor: 'research',
    text: 'TerrainForge achieved MAE 0.542 m vs SRTM 10.120 m across 34 independent SMD benchmarks in 7 regions.',
    score: 0.9,
  },
];

test('parseStructuredPayload filters invalid citations and validates schema', () => {
  const parsed = parseStructuredPayload(
    JSON.stringify({
      answer: 'TerrainForge achieved 0.542 m MAE [paper:terrainforge].',
      citations: ['[paper:terrainforge]', 'nonexistent:id'],
      confidence: 'high',
    }),
    new Set(['paper:terrainforge'])
  );

  assert.equal(parsed.confidence, 'high');
  assert.deepEqual(parsed.citations, ['paper:terrainforge']);
});

test('retries once on transient 503 and succeeds', async () => {
  let calls = 0;
  const mockClient: LlmClientLike = {
    async generateGroundedJson() {
      calls += 1;
      if (calls === 1) {
        const err = new Error('Service unavailable') as Error & { status: number };
        err.status = 503;
        throw err;
      }
      return JSON.stringify({
        answer: 'MAE was 0.542 m [paper:terrainforge].',
        citations: ['paper:terrainforge'],
        confidence: 'high',
      });
    },
  };

  const result = await askGroundedGemini('TerrainForge MAE?', sampleChunks, {
    client: mockClient,
    maxRetries: 2,
    baseDelayMs: 5,
  });

  assert.equal(calls, 2);
  assert.equal(result.confidence, 'high');
});

test('fast-fails without retry on 429 quota error', async () => {
  let calls = 0;
  const mockClient: LlmClientLike = {
    async generateGroundedJson() {
      calls += 1;
      const err = new Error('RESOURCE_EXHAUSTED') as Error & { status: number };
      err.status = 429;
      throw err;
    },
  };

  await assert.rejects(
    () =>
      askGroundedGemini('TerrainForge MAE?', sampleChunks, {
        client: mockClient,
        maxRetries: 2,
        baseDelayMs: 5,
      }),
    (err: unknown) => err instanceof AiServiceError && err.statusCode === 429 && err.code === 'RATE_LIMITED'
  );

  assert.equal(calls, 1);
});

test('throws structured MISSING_API_KEY error when no key or mock client provided', async () => {
  const prev = process.env.GEMINI_API_KEY;
  delete process.env.GEMINI_API_KEY;
  try {
    await assert.rejects(
      () => askGroundedGemini('TerrainForge MAE?', sampleChunks),
      (err: unknown) => err instanceof AiServiceError && err.code === 'MISSING_API_KEY'
    );
  } finally {
    if (prev !== undefined) {
      process.env.GEMINI_API_KEY = prev;
    }
  }
});

test('times out cleanly without retrying when upstream call stalls', async () => {
  let calls = 0;
  const slowClient: LlmClientLike = {
    async generateGroundedJson() {
      calls += 1;
      await new Promise((resolve) => setTimeout(resolve, 120));
      return JSON.stringify({ answer: 'late', citations: [], confidence: 'low' });
    },
  };

  await assert.rejects(
    () =>
      askGroundedGemini('TerrainForge MAE?', sampleChunks, {
        client: slowClient,
        timeoutMs: 25,
        maxRetries: 2,
      }),
    (err: unknown) => err instanceof AiServiceError && err.statusCode === 504 && err.code === 'TIMEOUT'
  );

  assert.equal(calls, 1);
});
