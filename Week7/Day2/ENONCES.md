# Week 7 - Day 2 - Deep Dive into Advanced Transformer and LLM Concepts

## Exercises XP (written answers in a notebook / markdown)

- Exercise 1: Traditional vs. Modern NLP. Table comparing the two paradigms: Feature Engineering (manual vs automatic), Word Representations (static vs contextual), Model Architectures (shallow vs deep), Training Methodology (task-specific vs pre-training/fine-tuning), Key Examples (e.g. Naive Bayes, BERT), Advantages and Disadvantages. Then discuss how the evolution impacted scalability and efficiency of NLP applications.
- Exercise 2: For BERT, GPT, T5: core architectural differences (bidirectional vs unidirectional, MLM vs CLM...), a specific real-world application where it excels, and why it is well suited.
- Exercise 3: Explain the five key benefits of pre-trained models (improved generalization, reduced need for labeled data, faster fine-tuning, transfer learning, robustness). Ethical concerns of pre-training on massive datasets (bias, misinformation, misuse). Mitigation strategies.
- Exercise 4: Transformer deep dive.
  - Self-attention in detail; purpose/advantages of multi-head vs single-head; a concrete example sentence (different from the lesson) showing how multiple heads capture different relationships.
  - Pre-training objectives: compare MLM and CLM; one scenario for each; why early BERT used Next Sentence Prediction (NSP) and why modern models avoid it.
  - Model selection (Encoder-only / Decoder-only / Encoder-Decoder) with justification for: customer review sentiment (pos/neg/neutral); creative chatbot; English->Spanish technical document translation. Advantages of each choice.
  - Positional encoding: purpose and why important; an example of a problem without it.
- Exercise 5: BERT variations (RoBERTa, ALBERT, DistilBERT, ELECTRA, XLM-RoBERTa) for: 1) real-time sentiment on a mobile app with limited resources; 2) legal-document research needing high accuracy; 3) global multilingual customer support; 4) efficient pretraining and token replacement detection; 5) efficient NLP in resource-constrained environments. Plus a table comparing each variation: training data and methods, size/efficiency, optimizations/innovations, ideal use cases.
- Exercise 6: Softmax temperature. Output differences at T=0.2, 1.5, 1. Application design: children's bedtime stories generator; financial report summaries. Temperature and bias: how temperature may affect bias, with a practical example.

Ideally include a small code cell demonstrating softmax temperature on example logits (numpy) to illustrate Exercise 6.

## Daily Challenge : Multi-Attention & Transformer Comparisons

Dataset: the NLI dataset from https://github.com/devtlv/Datasets-GEN-AI-Bootcamp/blob/main/Week%206/W6D1%20GenAi%20France/Basics%20of%20BERT%20and%20XLM-RoBERTa%20-%20PyTorch%20-%202.zip (raw download: replace /blob/ with /raw/ or use https://raw.githubusercontent.com/...). Premise + hypothesis pairs with a label.

Tasks:
1. Single-Head Attention: PyTorch `Attention` module with nn.Linear projections for Q/K/V; validate shapes with dummy tensors (batch, seq_len, hidden_dim); log attention weights. Use torch.matmul, torch.softmax, nn.Linear.
2. Multi-Head Attention: `MultiHeadAttention` splitting embeddings into num_heads, attention per head, concatenation; dropout and residual connections; forward example printing input/output shapes. torch.reshape (einops optional), nn.Dropout.
3. (Optional) Custom encoder stack & training loop: multi-head attention + LayerNorm + feed-forward; tokenize NLI (premise + hypothesis); train a few epochs; log training loss and validation accuracy. nn.LayerNorm, torch.optim.AdamW, DataLoader.
Also expected by "What you will create": a fine-tuned transformer baseline (DistilBERT or BERT) on the same dataset, visualizations of attention weights for selected samples, and a reflection comparing both approaches (single vs multi-head vs cross-attention differences, trade-offs light custom stack vs large pretrained model).
