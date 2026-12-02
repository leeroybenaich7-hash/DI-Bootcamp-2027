# Week 7 - Day 3 - Exercises XP : BERT in Practice

Notebook: `exercises_xp.ipynb` (made from the pre-filled Colab "Exercises_XP_Day3_Student.ipynb", already executed with its outputs).

| Exercise | Content |
|----------|---------|
| 1 | `bert-base-uncased` tokenizer: tokens + IDs with [CLS] / [SEP] / [PAD] flagged, attention mask, padding choice |
| 2 | Sentiment pipeline `distilbert-base-uncased-finetuned-sst-2-english` (label + score, interpretation) |
| 3 | `BERTSentimentAnalyzer` class (preprocess / predict with `torch.softmax`), tested on several sentences |
| 4 | `BERTNamedEntityRecognizer` class (`dslim/bert-base-NER`): BIO labels merged into `{text, entity, start, end}`, `##` word pieces handled |
| 5 | BERT vs GPT comparison table + reflection |
| 6 | BERT in a RAG system (encoding, vector database, prompt to GPT, example) + small retrieval demo with a BERT sentence encoder |

## Run

Open the notebook in Google Colab and run all cells.
Locally: `pip install torch transformers` then run it with Jupyter.
