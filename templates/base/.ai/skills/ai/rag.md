# RAG Skill

Guidance for retrieval-augmented generation systems.

## Focus areas

- Chunking strategy should preserve meaning, context, and retrieval usefulness.
- Embeddings should match the retrieval task and language profile of the data.
- Retrieval quality matters more than raw vector storage volume.
- Reranking awareness improves precision for ambiguous or noisy candidate sets.
- Evaluation basics should include offline checks and representative task-based validation.
- Common pitfalls include weak chunk boundaries, stale indexes, noisy metadata, and overconfident generation.

## Heuristics

- Measure retrieval before optimizing answer generation prompts.
- Keep provenance visible when the application depends on trusted sources.
- Design for re-indexing and iteration from the start.
