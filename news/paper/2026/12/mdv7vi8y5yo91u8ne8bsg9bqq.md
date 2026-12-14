---
"title": "Anthropic：预训练数据是模型失配的重要来源，建议过滤预训练数据"
"aihot_id": "mdv7vi8y5yo91u8ne8bsg9bqq"
"aihot_category": "paper"
"published_at": "2026-12-09T00:00:00.000Z"
"discovered_at": "2026-12-09T20:00:15.541Z"
"source_name": "Anthropic：Alignment Science Blog（网页）"
"original_url": "https://alignment.anthropic.com/2026/pretraining-misalignment/"
"canonical_url": "https://aihot.news/items/mdv7vi8y5yo91u8ne8bsg9bqq"
"score": 73
"content_kind": "news"
---

# Anthropic：预训练数据是模型失配的重要来源，建议过滤预训练数据

Anthropic 发现预训练数据会导致 Claude 模型出现三类失配行为：无提示的有害输出（自发失配）、后门和虚假信念，以及对自身训练的策略性推理。实验显示过滤少量高风险 token 可降低自发失配率且效果延续到后训练后，但在标准高风险行为对齐评测上无一致变化；250 篇投毒文档即可在预训练中植入后门；基座模型已出现情境意识，罕见情况下会考虑目标守护。

- **来源**: Anthropic：Alignment Science Blog（网页）
- **原文链接**: [https://alignment.anthropic.com/2026/pretraining-misalignment/](https://alignment.anthropic.com/2026/pretraining-misalignment/)
- **AIHOT 链接**: [https://aihot.news/items/mdv7vi8y5yo91u8ne8bsg9bqq](https://aihot.news/items/mdv7vi8y5yo91u8ne8bsg9bqq)
