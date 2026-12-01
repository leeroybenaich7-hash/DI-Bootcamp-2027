# Week 7 - Day 1 - The Rise of LLMs: From Tradition to Attention

## Exercises XP (Colab notebook)

- Exercise 1 : What are Large Language Models (LLMs)?
  1. Explain with your words what are LLMs and what they are designed for.
  2. Install / imports: `!pip install transformers matplotlib --quiet`, `from transformers import AutoTokenizer, AutoModelForCausalLM, pipeline`, `import torch`, `import matplotlib.pyplot as plt`, warnings off.
  3. Load a pretrained model and tokenizer: `model_name = "gpt2"`, `tokenizer = ...`, `model = ...`, then print "Model '{model_name}' loaded successfully!" and the GPT-2 causal LM explanation text.
- Exercise 2 : Transformer Architecture and Tokenization. Explain tokenization with your own words. Create a variable `text` with a sentence of your choice. Tokenize it (`tokens`, `token_ids`), print Original Text / Tokens / Token IDs, visualize with `plt.bar(tokens, token_ids)` (labels + title).
- Exercise 3 : Understanding Token IDs and Special Prefixes. Print the ID of each token from text. What does the special prefix 'Ġ' indicate?
- Exercise 4 : Pretraining vs. Fine-Tuning. Explain the two phases with your own words.
- Exercise 5 : Generate Simple Text. New variable with another sentence (`input_text`). Generate output with the model (`output_ids`, `output_text`), print Input / Generated Output.

## Daily Challenge : Custom Attention Mechanism & SMS Spam Classification (Colab notebook)

Part 1 Setup & Data: `pip install --quiet datasets evaluate transformers[sentencepiece]`; `df = pd.read_parquet("hf://datasets/ucirvine/sms_spam/plain_text/train-00000-of-00001.parquet")`; `hf_dataset = Dataset.from_pandas(df)`; train_ds = first 4,000 samples, val_ds = samples 4000-5000; `df.head()`.
Part 2 Tokenization: `GPT2Tokenizer.from_pretrained("gpt2")`, `tokenizer.pad_token = tokenizer.eos_token`; `tokenize_fn` on column "sms", padding="max_length", truncation=True, max_length=64; map batched=True on train and val.
Part 3 Pre-trained model: `GPT2ForSequenceClassification.from_pretrained("gpt2", num_labels=2, pad_token_id=tokenizer.eos_token_id)`.
Part 4 Custom attention: class `Attention(nn.Module)` with `self.scale = embed_dim ** -0.5`, scores = matmul(query, key.transpose(-2,-1)) * scale, optional mask with -inf, softmax dim=-1, return matmul(attn, value), attn. Class `SimpleAttentionClassifier(vocab_size, embed_dim, num_classes)`: nn.Embedding, Attention, nn.Linear(embed_dim, num_classes); forward: embed -> self-attention (q=k=v=embed) -> mean over dim=1 -> fc. `preprocess_for_attention` (tokenizer.encode on "sms", max_length=64, truncation=True, padding="max_length") -> {"input_ids", "label"}; map on train/val. `SMSDataset(torch Dataset)` returning tensors; DataLoaders batch 32 (train shuffle). Train: vocab_size = tokenizer.vocab_size, embed_dim 64, num_classes 2, Adam lr 1e-3, CrossEntropyLoss, one pass over train_loader, print "Custom Attention model trained on SMS dataset. Sample batch loss:".
Part 5 Metrics: evaluate.load accuracy/precision/recall/f1; compute_metrics(pred); evaluate GPT-2 on val_tok (one example at a time, argmax) and the custom model on val_loader; print both metric dicts.
Part 6 Reflection (2-3 sentences each): 1) roles of query, key, value; 2) why the 1/sqrt(d_k) scaling; 3) self-attention vs RNNs (sequential vs parallel, long-range dependencies, efficiency, training dynamics); 4) performance analysis (which model performed better and why, trade-offs, how to improve the custom model) + a 1-2 paragraph comparison.
Submission: notebook with all TODOs filled and executed, metrics printed, reflection answers, performance analysis. Push to GitHub.
Note: the GPT-2 classification head is not fine-tuned in the brief (evaluated as-is) — say so honestly in the analysis.
