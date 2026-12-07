# Week 8 - Day 1 - Daily Challenge: Text Analysis of books using word cloud

Notebook: `daily_challenge.ipynb` (executed, outputs included).

- Corpus: 3 Lewis Carroll books from Project Gutenberg, loaded with `load_texts()` (requests + regex, credits removed between START / END)
- Tokens, stopwords check with `count()`, PorterStemmer vs spaCy lemmas, NLTK POS tags and named entities
- Word clouds, Bag of Words (top words: say, alice, one, go, get) and pie plots
- TF-IDF (`min_df=1, max_df=2`): gryphon / humpty, dumpty / balbus, clara come out as the most relevant words of each book
