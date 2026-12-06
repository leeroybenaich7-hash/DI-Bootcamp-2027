# Week 7 - Day 5 - Mini Project: Sentiment Assistant with BERT Fine-Tuning

Notebook: `mini_project.ipynb` (executed, outputs included).

- Model: google-bert/bert-base-uncased, dataset: stanfordnlp/imdb
- Run on a MacBook (Apple MPS): random subset of 3,000 train reviews / 1,000 test reviews, 2 epochs, lr 2e-5, MAX_LENGTH 256, batch 16
- Test accuracy: 0.886
- `predict_sentiment()` helper + reflection questions answered at the end
