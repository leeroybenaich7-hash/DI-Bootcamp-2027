# Week 7 - Day 4 - Daily Challenge: How to Finetune LLMs with LoRA

Notebook: `daily_challenge.ipynb` (executed, outputs included).

- Model: bigscience/bloomz-560m, dataset: Abirate/english_quotes (10% of train = 251 quotes)
- LoRA r=1, alpha=1, target `query_key_value` -> 98,304 trainable parameters (0.018%)
- Trainer on CPU, 1 epoch, learning rate 3e-3 (3e-2 from the hint diverged in my runs)
- Adapter saved, reloaded with `PeftModel.from_pretrained`, then used to generate quotes
