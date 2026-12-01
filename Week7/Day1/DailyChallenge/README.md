# Week 7 - Day 1 - Daily Challenge : Custom Attention & SMS Spam Classification

Notebook: `daily_challenge.ipynb` (made for Google Colab, already executed with its outputs).

- **Data:** `ucirvine/sms_spam` - 4,000 SMS for training, 1,000 for validation (13.9% spam in validation).
- **Model 1:** `GPT2ForSequenceClassification`, evaluated as-is (its classification head is not fine-tuned, as in the brief).
- **Model 2:** a custom scaled dot-product attention classifier (embedding -> self-attention -> mean -> linear), trained for 1 epoch.
- **Metrics:** accuracy, precision, recall, F1 with `evaluate`, plus reflection questions and a performance analysis.

## Results (validation, 1,000 SMS)

| Model | Accuracy | Precision | Recall | F1 |
|-------|----------|-----------|--------|----|
| GPT-2 (head not fine-tuned) | 0.858 | 0.000 | 0.000 | 0.000 |
| Custom attention (1 epoch) | 0.862 | 0.524 | 0.079 | 0.138 |
| Always "ham" baseline | 0.861 | 0.000 | 0.000 | 0.000 |

Both models are close to the "always ham" baseline: the GPT-2 head is random (never trained) and the custom model
only learned a weak signal in one epoch. The notebook explains why and how to improve it (mask the padding, more epochs, class weights, fine-tune GPT-2).

## Run

Open the notebook in Google Colab and run all cells (the `pip install` cell only runs on Colab).
Seeds are fixed (42) so the results are reproducible on CPU.
