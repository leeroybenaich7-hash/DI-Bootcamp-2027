# Week 7 - Day 5 - Daily Challenge: Building Trustworthy Insights with BERT

Notebook: `daily_challenge.ipynb` (executed, outputs included).

- Model: distilbert/distilbert-base-uncased, dataset: cardiffnlp/tweet_eval (sentiment, 3 labels)
- Run on a MacBook (Apple MPS): 6,000 train tweets, full validation (2,000), 2,000 test tweets; 3 epochs, batch 32, lr 5e-5, best checkpoint by macro F1
- Validation: accuracy 0.700, macro F1 0.686 / Test subset: accuracy 0.674, macro F1 0.668
- Confidence histogram (bins of 0.1), [CLS] attention of the last layer averaged over heads, `analyze_text()` helper
- The saved model folder is not pushed (size); it is rebuilt by running the notebook
