# OP-034 Lead Generation API Proof

Runnable proof for the n8n Community paid requirement:

https://community.n8n.io/t/paid-project-senior-n8n-developer-for-automated-lead-generation-api-integration/203316

This proof targets the buyer's named technical challenge: dynamic ZIP generation from HTML/JSON/assets and base64 upload to an external API as part of a lead-generation automation system.

## What It Proves

- Intake contract for a lead-generation package request.
- Validation for HTML, metadata, and generated asset payloads.
- Dry-run ZIP manifest showing the exact package file list.
- Base64 upload payload scaffold with manifest logging and retry policy.
- Blocker path before any API upload if inputs are incomplete.

## Proposed Paid Starter Milestone

Prove the package contract and upload payload first, then connect Apify, OpenAI, n8n orchestration, and the buyer's real API after acceptance.

Acceptance criteria:

- A sample package request produces a deterministic ZIP manifest.
- Missing HTML, metadata, or asset content blocks before API upload.
- The dry-run payload includes request id, source list, manifest, and upload mode.
- No live API upload happens during proof review.

## Validation

Run: \`node scripts/validate-proof.mjs\`

