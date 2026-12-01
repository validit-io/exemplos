// Node 18 ou mais novo. Chave de teste em VALIDIT_API_KEY.
const res = await fetch("https://api.validit.io/v1/verifications", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${process.env.VALIDIT_API_KEY}`,
    "Content-Type": "application/json",
    "Idempotency-Key": "pedido-1001",
  },
  body: JSON.stringify({
    external_user_id: "cliente-42",
    sandbox_scenario: "approved",
  }),
});
const verification = await res.json();
if (!res.ok) throw new Error(`HTTP ${res.status}: ${JSON.stringify(verification)}`);
console.log(verification.capture_url);
