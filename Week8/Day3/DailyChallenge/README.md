# Week 8 Day 3 - Daily Challenge: Build a RAG System

Notebook: `daily_challenge.ipynb` (executed, outputs included).

- Dataset databricks/databricks-dolly-15k loaded with HuggingFaceDatasetLoader (context column, empty contexts removed)
- RecursiveCharacterTextSplitter 1000 / 150, embeddings all-MiniLM-l6-v2, FAISS vector store
- Intel/dynamic_tinybert (extractive QA): LangChain's HuggingFacePipeline refuses it, so it is used directly on the retrieved chunks
- RetrievalQA chain (refine) with google/flan-t5-base, tested on "What is cheesemaking?" and 4 more questions, with an honest reading of the results
