# pip install requests. Chave de teste em VALIDIT_API_KEY.
import os
import requests

res = requests.post(
    "https://api.validit.io/v1/verifications",
    headers={
        "Authorization": f"Bearer {os.environ['VALIDIT_API_KEY']}",
        "Idempotency-Key": "pedido-1001",
    },
    json={
        "external_user_id": "cliente-42",
        "sandbox_scenario": "approved",
    },
    timeout=10,
)
res.raise_for_status()
verification = res.json()
print(verification["capture_url"])
