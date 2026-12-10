# Week 8 Day 3 - Exercises XP: RAG with LangChain

Notebook: `exercises_xp.ipynb` (based on the pre-filled course Colab, executed, outputs included).

- m-ric/huggingface_doc (train[:200]) converted to LangChain Documents with the source in metadata
- Two chunking settings compared (500/50 and 1000/150)
- FAISS (cosine) + all-MiniLM-L6-v2, retriever k=4, comparison k=2/4/6, retrieval sanity check
- RetrievalQA with google/flan-t5-small, RAG vs no-RAG, several questions with their sources
