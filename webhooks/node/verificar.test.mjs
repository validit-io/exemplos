import assert from "node:assert/strict";
import crypto from "node:crypto";
import test from "node:test";
import { verifyWebhook } from "./verificar.mjs";

// Segredo sorteado a cada execução: nada fixo no repositório.
const secret = "whsec_" + crypto.randomBytes(24).toString("base64");
const body = Buffer.from('{"type":"verification.decided","data":{"status":"approved","nota":"ação"}}');
const now = () => String(Math.floor(Date.now() / 1000));
const sign = (key, id, ts, raw) =>
  "v1," + crypto.createHmac("sha256", Buffer.from(key.slice(6), "base64")).update(`${id}.${ts}.`).update(raw).digest("base64");
const headers = (ts = now(), signature = sign(secret, "evt_1", ts, body)) => ({ "webhook-id": "evt_1", "webhook-timestamp": ts, "webhook-signature": signature });

test("aceita a assinatura certa", () => assert.equal(verifyWebhook(secret, headers(), body).data.status, "approved"));
test("aceita uma de duas assinaturas (troca de segredo)", () => {
  const ts = now();
  verifyWebhook(secret, headers(ts, "v1,AAAA " + sign(secret, "evt_1", ts, body)), body);
});
test("recusa corpo alterado", () => assert.throws(() => verifyWebhook(secret, headers(), Buffer.concat([body, Buffer.from(" ")]))));
test("recusa timestamp antigo", () => {
  const old = String(Math.floor(Date.now() / 1000) - 600);
  assert.throws(() => verifyWebhook(secret, headers(old), body));
});
test("recusa segredo errado ou inválido", () => {
  assert.throws(() => verifyWebhook("whsec_" + crypto.randomBytes(24).toString("base64"), headers(), body));
  assert.throws(() => verifyWebhook("whsec_!!!", headers(), body));
});
test("recusa cabeçalhos ausentes", () => assert.throws(() => verifyWebhook(secret, {}, body)));
