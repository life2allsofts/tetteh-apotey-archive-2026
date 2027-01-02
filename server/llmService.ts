import { GoogleGenAI } from '@google/genai';
import type { RetrievedChunk } from './ragRetriever.ts';

export interface RagLlmPayload {
  answer: string;
  citations: string[];
  confidence: 'high' | 'medium' | 'low';
}

export interface LlmClientLike {
  generateGroundedJson(systemInstruction: string, prompt: string): Promise<string>;
}

export class AiServiceError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly retryable: boolean;

  constructor(message: string, statusCode: number, code: string, retryable = false) {
    super(message);
    this.name = 'AiServiceError';
    this.statusCode = statusCode;
    this.code = code;
    this.retryable = retryable;
  }
}

const SYSTEM_INSTRUCTION = `You are the 2026 archive assistant for Isaac Tetteh-Apotey (tetteh-apotey-archive-2026).
Answer ONLY from the retrieved archive passages provided in the prompt.
Cite every factual claim inline using exact bracketed source IDs such as [zenodo:25836411], [paper:terrainforge], [paper:terrainforge-dodowa], [paper:terrainforge-audit], [proposal:cadastre], [tooling:feb2026], [tooling:mar2026], [tooling:jun2026], [tooling:archive-build-jan2027], [capstone:faculty], [project:analyzer], [hf:spaces], [hf:eurosat-may2026], [timeline:aug2026], [timeline:dec2026], [goals:2027], or [numbers:2026].
Keep the tone factual, concise, and candid — never promotional.
For straightforward factual or performance questions, answer directly in 2–4 plain sentences with inline citations — do NOT use labeled headings.
Use labeled sections (Direct answer, Evidence, Exceptions, Interpretation, Caveat) ONLY when the question asks about limitations, trade-offs, audits, lessons, or comparisons across more than one dimension, omitting any label not supported by the retrieved passages.
When using labeled sections, do not prepend hyphens, bullets, or blank bullet lines — write each label on its own line as "Label: text".
Only detail pre-publication audit checks when the user asks about limitations, audits, caveats, or discrepancies.
Do not invent numbers, dates, DOIs, or credentials that do not appear in the passages.
If the retrieved passages do not contain the answer, clearly say so and suggest a relevant question about the 2026 archive.
Return valid JSON matching the requested schema.`;

const RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    answer: {
      type: 'string',
      description: 'Concise factual answer grounded strictly in retrieved passages, including inline [source_id] citations.',
    },
    citations: {
      type: 'array',
      items: { type: 'string' },
      description: 'List of exact source IDs cited in the answer (without square brackets).',
    },
    confidence: {
      type: 'string',
      enum: ['high', 'medium', 'low'],
      description: 'Confidence level based on how directly the retrieved passages answer the question.',
    },
  },
  required: ['answer', 'citations', 'confidence'],
};

function getHttpStatus(error: unknown): number | undefined {
  if (!error || typeof error !== 'object') return undefined;
  const candidate = error as { status?: number; statusCode?: number; code?: number };
  if (typeof candidate.status === 'number') return candidate.status;
  if (typeof candidate.statusCode === 'number') return candidate.statusCode;
  if (typeof candidate.code === 'number') return candidate.code;
  return undefined;
}

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  return String(error);
}

function isQuotaError(error: unknown): boolean {
  const status = getHttpStatus(error);
  const msg = getErrorMessage(error).toLowerCase();
  return status === 429 || msg.includes('resource_exhausted') || msg.includes('quota') || msg.includes('rate limit');
}

function isTransientServerError(error: unknown): boolean {
  const status = getHttpStatus(error);
  return status !== undefined && status >= 500 && status < 600;
}

function isAuthError(error: unknown): boolean {
  const status = getHttpStatus(error);
  const msg = getErrorMessage(error).toLowerCase();
  return status === 401 || status === 403 || msg.includes('permission_denied') || msg.includes('api_key_invalid');
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function createGeminiClient(apiKey: string): LlmClientLike {
  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });

  return {
    async generateGroundedJson(systemInstruction: string, prompt: string): Promise<string> {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: prompt,
        system_instruction: systemInstruction,
        // Default thinking_level on gemini-helium is "high", which adds 20-60s latency
        // on simple extractive RAG queries. Use "minimal" for fast grounded JSON.
        generation_config: {
          thinking_level: 'minimal',
        },
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: RESPONSE_SCHEMA,
        },
      });

      const output = interaction.output_text?.trim();
      if (!output) {
        throw new AiServiceError('The assistant returned an empty response. Please try again.', 502, 'EMPTY_RESPONSE', true);
      }
      return output;
    },
  };
}

export function buildGroundedPrompt(query: string, chunks: RetrievedChunk[]): string {
  const passages = chunks
    .map(
      (chunk, idx) =>
        `Passage ${idx + 1} [source_id: ${chunk.id}] (${chunk.source}):\n${chunk.text}`
    )
    .join('\n\n---\n\n');

  return `RETRIEVED ARCHIVE PASSAGES:\n\n${passages}\n\n---\n\nVISITOR QUESTION:\n${query}`;
}

export function parseStructuredPayload(rawJson: string, validSourceIds: Set<string>): RagLlmPayload {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    throw new AiServiceError('Received malformed structured output from the AI model.', 502, 'INVALID_JSON', true);
  }

  if (!parsed || typeof parsed !== 'object') {
    throw new AiServiceError('Received unexpected response structure from the AI model.', 502, 'INVALID_SCHEMA', true);
  }

  const record = parsed as Record<string, unknown>;
  const answer = typeof record.answer === 'string' ? record.answer.trim() : '';
  if (!answer) {
    throw new AiServiceError('The AI model returned an empty answer field.', 502, 'EMPTY_ANSWER', true);
  }

  const rawCitations = Array.isArray(record.citations) ? record.citations : [];
  const citations = Array.from(
    new Set(
      rawCitations
        .filter((item): item is string => typeof item === 'string')
        .map((id) => id.replace(/^\[|\]$/g, '').trim())
        .filter((id) => id.length > 0 && validSourceIds.has(id))
    )
  );

  const rawConfidence = typeof record.confidence === 'string' ? record.confidence : 'medium';
  const confidence: 'high' | 'medium' | 'low' =
    rawConfidence === 'high' || rawConfidence === 'medium' || rawConfidence === 'low'
      ? rawConfidence
      : 'medium';

  return { answer, citations, confidence };
}

function withTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(
        new AiServiceError(
          `The archive assistant timed out after ${Math.round(timeoutMs / 1000)}s.`,
          504,
          'TIMEOUT',
          false
        )
      );
    }, timeoutMs);

    promise
      .then((value) => {
        clearTimeout(timer);
        resolve(value);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
}

export async function askGroundedGemini(
  query: string,
  chunks: RetrievedChunk[],
  options?: {
    client?: LlmClientLike;
    maxRetries?: number;
    baseDelayMs?: number;
    timeoutMs?: number;
  }
): Promise<RagLlmPayload> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  const client = options?.client ?? (apiKey ? createGeminiClient(apiKey) : undefined);

  if (!client) {
    throw new AiServiceError(
      'The archive assistant is not configured yet because GEMINI_API_KEY is missing on the server. Browse the timeline, research, and project sections directly, or add GEMINI_API_KEY to your environment.',
      503,
      'MISSING_API_KEY',
      false
    );
  }

  const prompt = buildGroundedPrompt(query, chunks);
  const validSourceIds = new Set(chunks.map((c) => c.id));
  const maxRetries = options?.maxRetries ?? 1;
  const baseDelayMs = options?.baseDelayMs ?? 500;
  const timeoutMs = options?.timeoutMs ?? 10_000;

  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const attemptStart = Date.now();
    try {
      const rawJson = await withTimeout(
        client.generateGroundedJson(SYSTEM_INSTRUCTION, prompt),
        timeoutMs
      );
      const parsed = parseStructuredPayload(rawJson, validSourceIds);
      console.log(`[llmService] ok attempt=${attempt + 1} modelMs=${Date.now() - attemptStart}`);
      return parsed;
    } catch (error) {
      lastError = error;
      console.warn(
        `[llmService] error attempt=${attempt + 1} modelMs=${Date.now() - attemptStart} code=${
          error instanceof AiServiceError ? error.code : getHttpStatus(error) ?? 'UNKNOWN'
        }`
      );

      if (error instanceof AiServiceError && !error.retryable) {
        throw error;
      }

      if (isQuotaError(error)) {
        // 429 fast-fail: do not retry quota exhaustion
        throw new AiServiceError(
          'The archive assistant is rate-limited right now. Please wait a moment or browse the timeline and research sections directly.',
          429,
          'RATE_LIMITED',
          false
        );
      }

      if (isAuthError(error)) {
        throw new AiServiceError(
          'The server GEMINI_API_KEY was rejected by the Gemini API. Please check your key in Settings > Secrets.',
          403,
          'AUTH_ERROR',
          false
        );
      }

      if (isTransientServerError(error) && attempt < maxRetries) {
        await sleep(baseDelayMs * Math.pow(2, attempt));
        continue;
      }

      if (error instanceof AiServiceError) {
        throw error;
      }

      break;
    }
  }

  throw new AiServiceError(
    `The archive assistant encountered an upstream error: ${getErrorMessage(lastError)}`,
    502,
    'UPSTREAM_ERROR',
    true
  );
}
