# Week 7 - Day 4 - Exercises XP: LoRA (Parameter-Efficient Fine-Tuning)

Notebook: `exercises_xp.ipynb` (executed, outputs included).

- Ex 1: `LoRALayer` (A random, B zeros, alpha scaling)
- Ex 2: `LinearWithLoRA` (Linear + LoRA)
- Ex 3: single Linear layer, same output after adding LoRA
- Ex 4: `LinearWithLoRAMerged`, equivalence checked with non-zero B
- Ex 5: 3-layer MLP on MNIST, Linear layers replaced by LoRA layers
- Ex 6: original Linear layers frozen, only A and B trained (4.4% of the parameters)
