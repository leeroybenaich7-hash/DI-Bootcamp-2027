# Week 7 - Day 2 - Daily Challenge: Multi-Attention & Transformer Comparisons

Notebook: `daily_challenge.ipynb` (executed, outputs saved).

## What it does

1. **Single-head attention** (`Attention`): Q/K/V `nn.Linear` projections, scaled dot-product, optional padding mask, shape checks on dummy tensors, attention weights printed.
2. **Multi-head attention** (`MultiHeadAttention`): split into heads with `reshape`, attention per head, concatenation, output projection, dropout, residual + LayerNorm. Also works as **cross-attention** (`key_value=` another sequence).
3. **Custom encoder** trained from scratch: embeddings (token + position + segment) -> 2 x [multi-head attention + feed-forward, each with residual + LayerNorm] -> mean pooling -> classifier. AdamW, DataLoader, train loss and validation accuracy logged each epoch.
4. **DistilBERT baseline**: `distilbert-base-uncased` fine-tuned on the same task.
5. **Attention heatmaps** (matplotlib) for 2 validation pairs, custom encoder and DistilBERT (`output_attentions=True`).
6. **Results table and written reflection** (single vs multi-head vs cross-attention, trade-offs).

## Data

NLI dataset from the bootcamp repo (Kaggle "Contradictory, My Dear Watson"): `premise`, `hypothesis`, `label` (0 = entailment, 1 = neutral, 2 = contradiction), 12,120 pairs in 15 languages.
The notebook downloads the zip itself into `data_cache/` (ignored by git) and reads `train.csv` from the nested zip.

- English rows only (6,870), because DistilBERT is an English model.
- Validation: 500 pairs (stratified, same for both models).
- Custom encoder: trained on the other 6,370 pairs. DistilBERT: 2,000-pair subsample (CPU time).

## Results (CPU, seed 42)

| Model | Parameters | Train pairs | Epochs | Time | Val accuracy |
|---|---|---|---|---|---|
| Majority class | - | - | - | - | 35.2% |
| Custom encoder (2 layers, 4 heads) | 4.2M | 6,370 | 10 (best epoch 5) | ~1 min | 45.2% |
| DistilBERT fine-tuned | 67M | 2,000 | 2 | ~2 min | 58.6% |

## Run

```bash
pip install torch transformers scikit-learn pandas matplotlib numpy jupyter
jupyter notebook daily_challenge.ipynb
```

Runs on CPU in about 4-5 minutes (the first run also downloads the dataset and the DistilBERT weights).
