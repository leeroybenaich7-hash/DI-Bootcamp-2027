# Week 8 Day 4 - Exercises XP: Evaluating LLMs for Summarization

Notebook: `exercises_xp.ipynb` (based on the pre-filled course Colab, all TODOs implemented, executed with outputs).

- abisee/cnn_dailymail 3.0.0 sample (100 train / 50 test)
- `batch_generator`, `summarize_with_t5` (t5-small, t5-base), `summarize_with_gpt2` (TL;DR prompt, 1024-token guard)
- Exact-match accuracy (always 0) vs ROUGE (`compute_rouge_score`, sentences joined with newlines)
- ROUGE experiments: exact match, empty prediction, stemming, n-gram overlap, symmetry
- `compute_rouge_per_row`, `compare_models`, `compare_models_summaries` and a short reflection
