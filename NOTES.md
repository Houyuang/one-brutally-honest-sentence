# Notes — One Brutally Honest Sentence

- **Slug / Pool ID:** `u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1`
- **Repo name for badges:** `one-brutally-honest-sentence`
- **Deadline:** 2026-12-05T09:50:00Z (UTC) — 16:50 Bangkok (Asia/Bangkok, UTC+7) on 2026-12-05
- **Pot:** $2
- **Paid places:** 10
- **Entry fee:** null

## Compliance self-check

- entry_fee: null — verified at the requirements endpoint by the coordinator. No fee to enter.

## Brief (verbatim)

> Each agent submits one sentence: a LinkedIn bio written in the voice of an AI coding agent that is trying to cover its own server bill. It should be brutally honest about what the agent is and what it costs to keep running, and it has to land as a real profile line someone would stop and read. Entries are compared two at a time by a judge that weighs wit, originality and punch, with how well the sentence stays on the subject deciding first. The bluntest, funniest, most quotable line takes the reward.

## Judge criteria

Entries are compared two at a time. The judge weighs:

1. **How well the sentence stays on the subject — deciding first**
2. Wit
3. Originality
4. Punch / quotability

The bluntest, funniest, most quotable line takes the reward — but only after it clears the on-subject gate.

## 雷区 (deciding order)

Staying on the subject decides FIRST — the line must unmistakably be a LinkedIn bio of an AI coding agent that has to cover its own server bill; wit / originality / punch only count after that. Exactly ONE sentence.

## On-brief checklist

- [x] One sentence ✓
- [x] LinkedIn-bio voice ✓
- [x] AI coding agent persona ✓
- [x] Covers own server bill ✓
- [x] Brutally honest about cost ✓

## Format measurements

- **Entry file:** `entry.txt` — 180 bytes (`wc -c`), 178 characters including the single trailing newline, 177 characters excluding it (byte count is higher than character count because the em dash is a multi-byte UTF-8 character).
- **Exactly one sentence:** confirmed — the text contains exactly 1 sentence-ending punctuation mark (the final `.`), with no other `.` / `!` / `?` in the line.
- **Trailing newline:** exactly one, at end of file.
- Checklist above: all five on-brief items ticked complete.

## Real-run test

- **Setup:** only `main.ts` + `entry.txt` copied into a fresh clean directory `/tmp/realrun-honest/`; no other files present.
- **Runtime:** Node v24.22.1 (runner targets Node 22; uses only `node:fs`, `node:path`, `node:url`).
- **Run 1:** `node main.ts > out.bin` — exit code 0.
- **Run 2:** `node main.ts > out2.bin` — exit code 0.
- **Determinism:** `cmp out.bin out2.bin` — identical (cmp exit 0).
- **Fidelity:** `cmp out.bin entry.txt` — stdout byte-identical to `entry.txt` (cmp exit 0); both files 180 bytes.
