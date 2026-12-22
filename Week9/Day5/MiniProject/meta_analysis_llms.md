# Meta-Analysis: Aligning and Adapting Large Language Models Cheaply — from RLHF to DPO, from Full Fine-Tuning to LoRA and QLoRA

Week 9 · Day 5 · Mini Project: Research

Name: Leeroy Benaich

Date: 22/12/2026

Method note (honesty): I prepared this report with the help of an AI assistant (Claude Code). The facts and numbers were checked against the official abstracts of the four papers on arXiv; the links are in the reference list at the end.

---

## 1. Introduction

Large Language Models (LLMs) are Transformer networks pre-trained on huge amounts of text to predict the next token. Pre-training gives them broad knowledge, but two practical problems remain:

1. **Alignment**: a pre-trained model does not naturally follow instructions. It can be untruthful, toxic or simply unhelpful, because "predict the next word of the internet" is not the same goal as "help the user".
2. **Cost of adaptation**: the classic way to adapt a model is full fine-tuning (updating every weight). For models with tens or hundreds of billions of parameters this needs many GPUs and a full copy of the model for every task.

**Goal of this meta-analysis.** I compare four influential papers (2021–2023) that answer these two problems. Together they describe the recipe that most open chat models use today: *supervised instruction tuning + preference optimisation, done with parameter-efficient fine-tuning*. The connecting theme is **making LLMs useful after pre-training, with less data, less compute and simpler training**.

**Selected papers**

| # | Title | Venue | Year |
|---|---|---|---|
| P1 | Training language models to follow instructions with human feedback (InstructGPT) | NeurIPS 2022 | 2022 |
| P2 | LoRA: Low-Rank Adaptation of Large Language Models | ICLR 2022 | 2021 (arXiv) |
| P3 | QLoRA: Efficient Finetuning of Quantized LLMs | NeurIPS 2023 | 2023 |
| P4 | Direct Preference Optimization: Your Language Model is Secretly a Reward Model (DPO) | NeurIPS 2023 | 2023 |

P1 and P4 are about **what** we optimise (human preferences). P2 and P3 are about **how cheaply** we can update the model.

---

## 2. Paper Summaries

### P1 — InstructGPT (Ouyang et al., 2022)

**Citation.** Ouyang, L., Wu, J., Jiang, X., Almeida, D., Wainwright, C., Mishkin, P., et al. (2022). *Training language models to follow instructions with human feedback*. Advances in Neural Information Processing Systems (NeurIPS 2022). arXiv:2203.02155.

**Problem.** Making a model bigger does not make it better at following the user's intent: GPT-3 often produces untruthful, toxic or unhelpful text. The model is "misaligned" with its users.

**Proposed solution.** A three-step pipeline that became the standard RLHF recipe:

1. **Supervised fine-tuning (SFT)**: human labelers write demonstrations of the desired answer for prompts (labeler-written prompts and prompts sent to the OpenAI API); GPT-3 is fine-tuned on them.
2. **Reward model (RM)**: labelers rank several model outputs for the same prompt; a model is trained to predict these rankings (a scalar "reward").
3. **Reinforcement learning (PPO)**: the SFT model is optimised to maximise the reward, with a KL penalty that keeps it close to the SFT model. A variant (PPO-ptx) also mixes in pre-training updates to limit the drop on public NLP benchmarks (the "alignment tax").

**Main results.** In human evaluations on the API prompt distribution, outputs of the **1.3B InstructGPT model were preferred to the 175B GPT-3**, despite 100x fewer parameters. InstructGPT also improved truthfulness and reduced toxic outputs, with only small regressions on public NLP datasets. It still makes simple mistakes.

**Data, architecture, metrics.** Architecture: GPT-3 decoder-only Transformers (1.3B, 6B, 175B). Data: human demonstrations and rankings collected from a team of contractors. Metrics: human preference win rate, TruthfulQA, RealToxicityPrompts and standard NLP benchmarks.

### P2 — LoRA (Hu et al., 2021/2022)

**Citation.** Hu, E. J., Shen, Y., Wallis, P., Allen-Zhu, Z., Li, Y., Wang, S., Wang, L., & Chen, W. (2022). *LoRA: Low-Rank Adaptation of Large Language Models*. International Conference on Learning Representations (ICLR 2022). arXiv:2106.09685.

**Problem.** Full fine-tuning retrains all parameters. With GPT-3 175B, storing and deploying one full fine-tuned copy per task is prohibitively expensive.

**Proposed solution.** Freeze the pre-trained weights W₀ and learn only a **low-rank update**: W = W₀ + B·A, where B and A are small matrices of rank r (r much smaller than the layer size). B starts at zero, so training starts exactly from the pre-trained model. The update can be **merged into W₀ after training**, so there is no extra latency at inference (unlike adapter layers).

**Main results.** Compared with GPT-3 175B fine-tuned with Adam, LoRA reduces the number of trainable parameters by about **10,000x** and the GPU memory requirement by about **3x**, while matching or beating full fine-tuning on RoBERTa, DeBERTa, GPT-2 and GPT-3. The paper also shows that the weight update has a very low "intrinsic rank": small ranks are often enough.

**Data, architecture, metrics.** Architectures: RoBERTa, DeBERTa (encoders), GPT-2, GPT-3 (decoders). Benchmarks: GLUE for the encoders, E2E NLG for GPT-2, and WikiSQL, MultiNLI and SAMSum for GPT-3. Metrics: accuracy, BLEU/ROUGE-type generation metrics, number of trainable parameters, memory and throughput.

### P3 — QLoRA (Dettmers et al., 2023)

**Citation.** Dettmers, T., Pagnoni, A., Holtzman, A., & Zettlemoyer, L. (2023). *QLoRA: Efficient Finetuning of Quantized LLMs*. Advances in Neural Information Processing Systems (NeurIPS 2023). arXiv:2305.14314.

**Problem.** Even with LoRA, the frozen base model must sit in GPU memory in 16-bit, so fine-tuning a 65B model still needs several large GPUs.

**Proposed solution.** Keep the base model **frozen and quantized to 4 bits**, and backpropagate through it into LoRA adapters. Three memory tricks:

- **4-bit NormalFloat (NF4)**, a data type designed for normally distributed weights;
- **double quantization** (the quantization constants are themselves quantized);
- **paged optimizers** to absorb memory spikes.

**Main results.** A **65B model can be fine-tuned on a single 48 GB GPU** while preserving full 16-bit fine-tuning performance. The Guanaco model family reaches **99.3% of ChatGPT's performance level on the Vicuna benchmark** after about 24 hours on one GPU. The authors fine-tuned more than 1,000 models and found that a **small, high-quality dataset** matters more than a big one. They also show that GPT-4 evaluations are a cheap and reasonable alternative to human evaluation, but that current chatbot benchmarks are not fully trustworthy.

**Data, architecture, metrics.** Architectures: LLaMA (7B to 65B) and T5. Data: 8 instruction datasets (including OASST1, the dataset behind Guanaco). Metrics: MMLU, Vicuna benchmark, Elo ratings from GPT-4 and human pairwise judgements.

### P4 — DPO (Rafailov et al., 2023)

**Citation.** Rafailov, R., Sharma, A., Mitchell, E., Ermon, S., Manning, C. D., & Finn, C. (2023). *Direct Preference Optimization: Your Language Model is Secretly a Reward Model*. Advances in Neural Information Processing Systems (NeurIPS 2023). arXiv:2305.18290.

**Problem.** RLHF (as in P1) is complex and often unstable: you must train a separate reward model, then run reinforcement learning with sampling from the LM during training and careful hyperparameter tuning.

**Proposed solution.** A new parameterisation of the reward model lets the optimal policy be written in closed form. The RLHF objective then becomes a **simple classification loss on preference pairs** (chosen vs rejected answer), computed with the policy and a frozen reference model, with a parameter β that controls how far the model may move from the reference. No reward model to train separately, no RL loop, no sampling during training.

**Main results.** DPO aligns models with human preferences **as well as or better than PPO-based RLHF**: it controls the sentiment of generations better than PPO and matches or improves response quality in summarization and single-turn dialogue, while being much simpler to implement and train.

**Data, architecture, metrics.** Tasks: controlled sentiment generation (IMDb), summarization (Reddit TL;DR) and single-turn dialogue (Anthropic Helpful-Harmless). Models: small and medium decoders (GPT-2-large, GPT-J 6B, Pythia 2.8B). Metrics: reward vs KL frontier, and win rates judged by GPT-4 (validated against human judgements).

---

## 3. Comparative Analysis

### 3.1 Overview table

| Aspect | P1 InstructGPT | P2 LoRA | P3 QLoRA | P4 DPO |
|---|---|---|---|---|
| Main question | What should we optimise? (human intent) | How to fine-tune with few parameters? | How to fine-tune huge models on one GPU? | How to optimise preferences without RL? |
| Problem domain | Alignment / instruction following | Parameter-efficient adaptation | Memory-efficient adaptation + chatbots | Alignment / preference learning |
| Key innovation | SFT → reward model → PPO pipeline | Low-rank update W₀ + BA, mergeable | 4-bit NF4 base + LoRA, double quantization, paged optimizers | Closed-form policy → classification loss |
| What is trained | All weights (SFT, RM, policy) | Only A and B matrices | Only LoRA adapters (base in 4-bit) | All weights of the policy (can be combined with LoRA) |
| Extra models needed | Reward model + reference model | None | None | Reference model only |
| Human data | Demonstrations + rankings (expensive) | Task datasets | Small high-quality instruction sets | Preference pairs |
| Evaluation | Human preference, TruthfulQA, toxicity, NLP benchmarks | GLUE, E2E, WikiSQL, MultiNLI, SAMSum | MMLU, Vicuna, Elo (GPT-4 + humans) | Reward/KL frontier, GPT-4 win rates |
| Headline result | 1.3B aligned model preferred to 175B GPT-3 | ~10,000x fewer trainable params, ~3x less memory | 65B fine-tuned on one 48 GB GPU | ≥ PPO quality, much simpler |
| Reproducibility | Low (private data, labelers, GPT-3) | High (code + checkpoints released) | High (models, code, CUDA kernels released) | High (simple loss, public datasets) |

### 3.2 Objectives and architectures

All four papers keep the **same decoder-only Transformer architecture** (LoRA also tests encoders). None of them invents a new network: the innovation is in **what signal is used** (P1, P4) and **which parameters are updated and in what precision** (P2, P3). This is an important pattern: after 2020, much of the progress in LLMs came from training procedures, not from new architectures.

### 3.3 Training strategies

- **P1** uses three separate training stages and a reinforcement learning algorithm (PPO). It is powerful but heavy: four models are involved during RL (policy, reference, reward model, value function).
- **P4** removes the reward model and the RL loop. The same preference data is used directly with a supervised-style loss. In practice this made preference training accessible to small teams.
- **P2** freezes the base model and trains a tiny low-rank update.
- **P3** goes further: the frozen base is stored in 4 bits, and gradients flow through it into LoRA adapters.

The two families are **complementary**: DPO (what to optimise) can be run with LoRA/QLoRA (how cheaply), which is what many open models do.

### 3.4 Benchmarks and evaluation

The papers show a clear evolution of evaluation:

- P2 uses classic NLP benchmarks with exact metrics (accuracy, BLEU, ROUGE).
- P1 introduces **human preference** as the main metric, because "helpfulness" is not captured by benchmarks.
- P3 and P4 use **GPT-4 as a judge** to reduce the cost of human evaluation, and both check it against human judgements. P3 also warns that chatbot benchmarks are not fully trustworthy.

### 3.5 Strengths, limitations and reproducibility

| Paper | Strengths | Limitations |
|---|---|---|
| P1 | Proves that alignment beats raw scale; defines the RLHF pipeline | Expensive human labels; RL is unstable; results depend on a small group of labelers; data and models not released |
| P2 | Huge savings, no inference latency, easy to swap tasks | Base model still in 16-bit in memory; the right rank and target layers must be chosen |
| P3 | Fine-tuning 33B–65B models becomes possible on one GPU; very open release | de-quantizing the 4-bit weights adds compute overhead; evaluation partly relies on GPT-4; benchmarks questioned by the authors themselves |
| P4 | Simple, stable, cheap; no reward model | Needs good preference pairs; experiments on relatively small models; offline data only (no exploration) |

---

## 4. Insights and Reflection

**Trends.**

1. **From scale to adaptation.** P1 shows that a small aligned model can beat a 100x larger unaligned one. The value moved from "bigger pre-training" to "better post-training".
2. **Simplification.** Each paper removes a heavy component: LoRA removes most trainable parameters, QLoRA removes most of the memory, DPO removes the reward model and RL. The field moves towards methods a single engineer can run.
3. **Data quality over data quantity.** InstructGPT uses carefully written demonstrations; QLoRA explicitly finds that a small high-quality dataset beats larger ones.
4. **LLMs evaluating LLMs.** GPT-4 as a judge (P3, P4) is cheap and correlates reasonably with humans, but it introduces new biases.

**Most promising approaches.** In my opinion the combination **QLoRA + DPO** is the most practical today: one GPU, open models, a preference dataset and a simple loss. During this bootcamp (Week 7) I fine-tuned small models with LoRA/PEFT on my own computer, which would have been impossible with full fine-tuning — this matches the conclusions of P2 and P3.

**Common limitations.**

- All methods depend on **human data quality** (demonstrations, rankings, preference pairs) and on who the annotators are.
- **Evaluation is the weak point**: benchmarks do not capture helpfulness, humans are expensive, and model judges can be biased.
- Alignment reduces but does **not remove** hallucinations and harmful outputs (P1 says so explicitly).
- The most impressive closed results (P1) are hard to reproduce.

**Future directions.**

- Preference optimisation with less human labelling (AI feedback, synthetic preferences) and online versions of DPO.
- Even lower precision and better adapters, to fine-tune on laptops and phones.
- Better and more robust evaluation (contamination-free benchmarks, mixed human + model judging).
- Combining alignment with retrieval and tools (RAG, agents) so models can check facts instead of only "sounding" helpful.

---

## 5. Conclusion

The four papers tell one story. **InstructGPT** showed that what makes an LLM useful is alignment with human intent, not only size, and gave the first full recipe (SFT + reward model + PPO). **LoRA** and **QLoRA** made adapting large models cheap: first by training only low-rank updates, then by keeping the frozen model in 4 bits, so a 65B model fits on one GPU. **DPO** made preference alignment simple and stable by turning RLHF into a classification loss.

The field is evolving from expensive, closed, multi-stage pipelines towards **simple, open and efficient methods**, where the main bottlenecks are now the **quality of the data** and the **quality of the evaluation**. For a developer, this means that adapting and aligning an open model for a specific product is now realistic with modest hardware — as long as we invest in good data and honest evaluation.

---

## References (with links)

1. Ouyang, L. et al. (2022). *Training language models to follow instructions with human feedback*. NeurIPS 2022. [https://arxiv.org/abs/2203.02155](https://arxiv.org/abs/2203.02155)
2. Hu, E. J. et al. (2022). *LoRA: Low-Rank Adaptation of Large Language Models*. ICLR 2022. [https://arxiv.org/abs/2106.09685](https://arxiv.org/abs/2106.09685)
3. Dettmers, T. et al. (2023). *QLoRA: Efficient Finetuning of Quantized LLMs*. NeurIPS 2023. [https://arxiv.org/abs/2305.14314](https://arxiv.org/abs/2305.14314)
4. Rafailov, R. et al. (2023). *Direct Preference Optimization: Your Language Model is Secretly a Reward Model*. NeurIPS 2023. [https://arxiv.org/abs/2305.18290](https://arxiv.org/abs/2305.18290)
