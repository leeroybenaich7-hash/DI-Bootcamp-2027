# Week 7 - Day 3 - Daily Challenge : Preprocess & fine-tune transformer-based models

Notebook: `daily_challenge.ipynb` (made for Google Colab, already executed with its outputs).

- **Data:** "Basics of BERT and XLM-RoBERTa - PyTorch" (12,120 premise / hypothesis pairs in 15 languages, 3 labels: entailment / neutral / contradiction). The notebook downloads it into `data/` (not committed).
- **1-3:** `BertTokenizer` vs `XLMRobertaTokenizer`: vocab, special tokens (`[CLS] [SEP]` vs `<s> </s>`), single and two-sentence tokenization, padding / truncation to `max_length`, attention mask, `decode()`.
- **4:** dataset exploration with pandas (shape, labels, languages, tokenized lengths).
- **5:** 5 stratified folds with `StratifiedKFold(shuffle=True)` stored in `train_folds` / `valid_folds`.
- **6:** fine-tuning of `xlm-roberta-base` on fold 0 (reduced budget on a laptop: 3,000 pairs, 2 epochs), classification report, accuracy per language, `submission.csv` for the test set.

Note: `tokenizer.encode_plus()` was removed in transformers 5, so the notebook uses a small `encode_plus()` helper that calls the tokenizer directly when needed.

## Run

Open the notebook in Google Colab (GPU recommended, set `FAST_RUN = False` for the full folds) and run all cells.
Locally: `pip install torch transformers sentencepiece scikit-learn pandas`.

## Result (fold 0, reduced budget, Apple MPS)

| Epoch | Train loss | Valid accuracy |
|---|---|---|
| 1 | 1.104 | 0.397 |
| 2 | 1.080 | 0.427 |

Random guess = 0.333. The model starts to learn (entailment / neutral) but still misses most contradictions: it needs the full folds, more epochs and a GPU.
