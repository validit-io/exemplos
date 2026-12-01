#!/bin/sh
# Cria uma verificação no sandbox. Use uma chave de teste em VALIDIT_API_KEY.
set -eu
curl https://api.validit.io/v1/verifications \
  -H "Authorization: Bearer $VALIDIT_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: pedido-1001" \
  -d '{
    "external_user_id": "cliente-42",
    "sandbox_scenario": "approved"
  }'
