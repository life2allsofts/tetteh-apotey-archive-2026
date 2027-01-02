import assert from 'node:assert/strict';
import test from 'node:test';
import { RagRetriever, loadDefaultCorpus } from '../ragRetriever.ts';

const retriever = new RagRetriever(loadDefaultCorpus());

test('retrieves grid optimization chunk for false easting query', () => {
  const results = retriever.retrieve('What was the false easting discrepancy in Ghana Grid?', 3);
  assert.ok(results.length >= 1);
  assert.equal(results[0].id, 'zenodo:25836411');
});

test('retrieves TerrainForge chunk for MAE vs SRTM query', () => {
  const results = retriever.retrieve('How did TerrainForge outperform SRTM MAE?', 3);
  assert.equal(results[0].id, 'paper:terrainforge');
});

test('retrieves licence milestone for Licence 520 query', () => {
  const results = retriever.retrieve('When was Licence No. 520 issued?', 3);
  assert.equal(results[0].id, 'timeline:dec2026');
});

test('retrieves EuroSAT chunk for ResNet-18 query', () => {
  const results = retriever.retrieve('EuroSAT ResNet-18 PyTorch training pipeline', 3);
  assert.equal(results[0].id, 'hf:eurosat-may2026');
});

test('retrieves TerrainForge audit chunk for limitations and audit query', () => {
  const results = retriever.retrieve(
    'What are the known limitations or audit checks in the TerrainForge paper?',
    3
  );
  assert.equal(results[0].id, 'paper:terrainforge-audit');
});

test('retrieves archive tooling chunk for how the archive itself was built', () => {
  const results = retriever.retrieve('How was the archive itself built?', 3);
  assert.equal(results[0].id, 'tooling:archive-build-jan2027');
});
