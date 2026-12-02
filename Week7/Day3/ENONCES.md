# Week 7 - Day 3 - BERT

## Exercises XP (pre-filled Colab notebook "Exercises_XP_Day3_Student.ipynb")

What you'll learn: tokenize text with BERT and understand special tokens; run a pretrained sentiment pipeline; build custom BERT-based sentiment and NER analyzers; compare encoder (BERT) vs decoder (GPT) families; how BERT supplies retrieval power inside a RAG stack.

- Exercise 1 : Tokenization with BERT. Load the `bert-base-uncased` tokenizer, craft a sample sentence, encode it with padding plus truncation (`max_length`), print tokens next to their IDs and flag the special tokens ([CLS]/[SEP]/[PAD]), inspect the attention mask. Document the padding choice. Reflection: how [CLS] and [SEP] behave inside the encoder; how the attention mask hides padded positions from self-attention.
- Exercise 2 : Sentiment analysis pipeline with `distilbert-base-uncased-finetuned-sst-2-english`. Record the sentence tested, the label and confidence score, interpret the result. Reflection: does the label match your expectation? How confident is the model?
- Exercise 3 : Custom sentiment analyzer class `BERTSentimentAnalyzer` (AutoTokenizer + AutoModelForSequenceClassification) with `__init__`, `preprocess`, `predict` (keep a `max_length`, use `torch.softmax`, return label + probability). Test with several sentences.
- Exercise 4 : BERT for Named Entity Recognition. Class `BERTNamedEntityRecognizer` (AutoTokenizer + AutoModelForTokenClassification, `dslim/bert-base-NER`) with `__init__` and `recognize`. Return a list of `{text, entity, start, end}`. Explain how subword tokens starting with `##` are handled.
- Exercise 5 : Comparing BERT and GPT. Table: Architecture, Primary purpose, Typical use cases, Strengths, Weaknesses.
- Exercise 6 : BERT inside Retrieval-Augmented Generation: how BERT encodes queries and documents; how embeddings are stored and searched in a vector database; how retrieved passages are handed to a generative model like GPT; a concrete application example.

Submission: public Google Colab link (or the notebook saved on GitHub).

## Daily Challenge : Preprocess & fine-tune transformer-based models

Dataset: https://github.com/devtlv/Datasets-GEN-AI-Bootcamp/raw/refs/heads/main/Week%206/W6D1%20GenAi%20France/Basics%20of%20BERT%20and%20XLM-RoBERTa%20-%20PyTorch%20-%202.zip (train.csv / test.csv / sample_submission.csv : premise, hypothesis, lang_abv, language, label 0/1/2).

1. Understanding BERT and XLM-RoBERTa: read the descriptions, how they tokenize, pre-trained versions. `from transformers import BertTokenizer, XLMRobertaTokenizer`
2. Tokenizing text: use both tokenizers, explore `input_ids`, `attention_mask`, labels; single-sentence and two-sentence tokenization. `tokenizer.encode_plus()`, `tokenizer.decode()`
3. Preparing input data: padding / truncation to `max_length`, special tokens such as `<s>` and `</s>`, attention_mask. `tokenizer.special_tokens_map`, `tokenizer.vocab_size`
4. Loading and exploring the dataset: `pd.read_csv()`, `df.head()`, `df.shape`, identify the columns needed for training.
5. Creating cross-validation folds: `StratifiedKFold(n_splits=5, shuffle=True)`, same label distribution in each fold, store training and validation splits in lists.

What you will create: a fine-tuned transformer model (BERT or XLM-RoBERTa) able to classify text, with data structured for training and validated with cross-validation.
