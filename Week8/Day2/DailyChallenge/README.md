# Week 8 Day 2 - Daily Challenge: Pinecone Serverless Reranking

Notebook: `daily_challenge.ipynb` (executed, outputs included).

All the Pinecone code of the challenge is written. Without a Pinecone API key, the notebook runs a local
equivalent: same reranker model (BAAI/bge-reranker-v2-m3) and a small in-memory cosine index with the same
384-dim medical notes. With `PINECONE_API_KEY` set, it uses Pinecone serverless.
