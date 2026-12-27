---
"title": "Addy Osmani 分享让智能体 shift left 修正出错流程的方法与提示词"
"aihot_id": "jpn8ed6cf833qc6c9c329g4a9"
"aihot_category": "tip"
"published_at": "2026-12-27T06:21:54.000Z"
"discovered_at": "2026-12-27T06:25:02.574Z"
"source_name": "X：Addy Osmani (@addyosmani)"
"original_url": "https://x.com/addyosmani/status/2137071457217786299"
"canonical_url": "https://aihot.news/items/jpn8ed6cf833qc6c9c329g4a9"
"score": 77
"content_kind": "news"
---

# Addy Osmani 分享让智能体 shift left 修正出错流程的方法与提示词

Addy Osmani 提出，发现智能体出错时让它 shift left，把检查尽量前移到错误最早可被捕获的环节。例如智能体漏写权限检查时，让它写一个对缺少权限检查的 endpoint 必然失败的测试并接入 CI，下次智能体会在 review 前自行修复；类型或 lint 规则比测试更早暴露问题，复杂并发可用 TLA+ 在写代码前检查设计。

- **来源**: X：Addy Osmani (@addyosmani)
- **原文链接**: [https://x.com/addyosmani/status/2137071457217786299](https://x.com/addyosmani/status/2137071457217786299)
- **AIHOT 链接**: [https://aihot.news/items/jpn8ed6cf833qc6c9c329g4a9](https://aihot.news/items/jpn8ed6cf833qc6c9c329g4a9)
