import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export interface CorpusChunkRecord {
  id: string;
  source: string;
  sectionAnchor: string;
  text: string;
}

export interface RetrievedChunk extends CorpusChunkRecord {
  score: number;
}

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'are', 'but', 'not', 'you', 'all', 'any', 'can', 'had',
  'her', 'was', 'one', 'our', 'out', 'day', 'get', 'has', 'him', 'his', 'how',
  'its', 'may', 'new', 'now', 'old', 'see', 'two', 'way', 'who', 'did', 'let',
  'put', 'say', 'she', 'too', 'use', 'with', 'that', 'this', 'from', 'they',
  'been', 'have', 'into', 'like', 'make', 'more', 'only', 'over', 'such', 'take',
  'than', 'them', 'then', 'very', 'what', 'when', 'where', 'which', 'will', 'your',
  'about', 'after', 'could', 'there', 'their', 'would', 'does', 'were',
]);

function tokenize(input: string): string[] {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9.\-]+/g, ' ')
    .split(/\s+/)
    .map((t) => t.replace(/^[.\-]+|[.\-]+$/g, ''))
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t));
}

function termFrequency(tokens: string[]): Map<string, number> {
  const tf = new Map<string, number>();
  for (const token of tokens) {
    tf.set(token, (tf.get(token) ?? 0) + 1);
  }
  return tf;
}

function cosineSimilarity(
  a: Map<string, number>,
  b: Map<string, number>,
  idf: Map<string, number>
): number {
  let dot = 0;
  let normA = 0;
  let normB = 0;

  for (const [term, countA] of a.entries()) {
    const wA = countA * (idf.get(term) ?? 1);
    normA += wA * wA;
    const countB = b.get(term);
    if (countB !== undefined) {
      const wB = countB * (idf.get(term) ?? 1);
      dot += wA * wB;
    }
  }

  for (const [term, countB] of b.entries()) {
    const wB = countB * (idf.get(term) ?? 1);
    normB += wB * wB;
  }

  if (normA === 0 || normB === 0) {
    return 0;
  }

  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

export class RagRetriever {
  private readonly chunks: CorpusChunkRecord[];
  private readonly chunkVectors: Array<Map<string, number>>;
  private readonly idf: Map<string, number>;

  constructor(chunks: CorpusChunkRecord[]) {
    this.chunks = chunks;
    this.chunkVectors = chunks.map((chunk) =>
      termFrequency(tokenize(`${chunk.id} ${chunk.source} ${chunk.source} ${chunk.text}`))
    );

    const docCount = chunks.length || 1;
    const docFreq = new Map<string, number>();
    for (const vec of this.chunkVectors) {
      for (const term of vec.keys()) {
        docFreq.set(term, (docFreq.get(term) ?? 0) + 1);
      }
    }

    this.idf = new Map<string, number>();
    for (const [term, freq] of docFreq.entries()) {
      this.idf.set(term, Math.log((docCount + 1) / (freq + 1)) + 1);
    }
  }

  retrieve(query: string, topK = 4): RetrievedChunk[] {
    const queryTokens = tokenize(query);
    if (queryTokens.length === 0) {
      return this.chunks.slice(0, topK).map((chunk) => ({ ...chunk, score: 0 }));
    }

    const qVec = termFrequency(queryTokens);
    const scored = this.chunks.map((chunk, index) => {
      const sim = cosineSimilarity(qVec, this.chunkVectors[index], this.idf);
      // Small phrase boost for high-signal archive identifiers
      const lowerText = `${chunk.id} ${chunk.source} ${chunk.text}`.toLowerCase();
      let boost = 0;
      for (const token of queryTokens) {
        if (lowerText.includes(token) && token.length >= 4) {
          boost += 0.025;
        }
      }
      return {
        ...chunk,
        score: Number((sim + Math.min(boost, 0.15)).toFixed(4)),
      };
    });

    return scored
      .sort((a, b) => b.score - a.score)
      .slice(0, Math.min(topK, this.chunks.length));
  }

  getAllChunks(): CorpusChunkRecord[] {
    return this.chunks;
  }
}

export function loadDefaultCorpus(): CorpusChunkRecord[] {
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const corpusPath = path.resolve(__dirname, '../src/data/corpus.json');
  const raw = fs.readFileSync(corpusPath, 'utf-8');
  return JSON.parse(raw) as CorpusChunkRecord[];
}
