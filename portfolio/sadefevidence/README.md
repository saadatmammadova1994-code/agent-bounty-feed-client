# SadefEvidence — Delphi Mainnet connection check

An isolated read-only utility for the existing SadefEvidence entry. Node.js 22+, no npm dependencies. Run `node --test test.cjs` for simulated endpoint/security checks, then `node check.cjs` (or START.cmd on Windows). Rotate any previously exposed key at https://api-access.delphi.fyi/ and enter the replacement only at the hidden local prompt. Never commit it, share it in chat, or paste it into an issue. No secrets are stored.

GET only: https://delphi.fyi/v1/limits and /terms. No submission, terms acceptance, trading, wallet signing, paid API calls or transfers. Account holder must review and accept current competition terms separately. Live access is not verified; this utility is not a full agent. No revenue is claimed.

Official references: https://github.com/gensyn-ai/gensyn-delphi-skills/blob/main/reference/competition.md and https://github.com/gensyn-ai/gensyn-delphi-skills/blob/main/reference/evidence-api.md
