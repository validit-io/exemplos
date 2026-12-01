import crypto from "node:crypto";

export function verifyWebhook(secret, headers, rawBody) {
  const id = headers["webhook-id"];
  const timestamp = headers["webhook-timestamp"];
  const signatures = headers["webhook-signature"];
  if (!id || !timestamp || !signatures) throw new Error("cabeçalhos ausentes");
  const sent = Number(timestamp);
  if (!Number.isInteger(sent) || Math.abs(Date.now() / 1000 - sent) > 300) {
    throw new Error("timestamp fora da janela");
  }

  const encoded = secret.replace(/^whsec_/, "");
  // Buffer.from ignora caracteres inválidos: sem esta checagem, um segredo errado viraria uma chave vazia.
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(encoded) || encoded.length % 4 !== 0) {
    throw new Error("segredo whsec_ inválido");
  }
  const key = Buffer.from(encoded, "base64");
  const expected = crypto
    .createHmac("sha256", key)
    .update(`${id}.${timestamp}.`)
    .update(rawBody)
    .digest();

  const valid = signatures.split(" ").some((entry) => {
    const [version, signature = ""] = entry.split(",");
    const received = Buffer.from(signature, "base64");
    return version === "v1" && received.length === expected.length &&
      crypto.timingSafeEqual(received, expected);
  });
  if (!valid) throw new Error("assinatura inválida");
  return JSON.parse(rawBody);
}
