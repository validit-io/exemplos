import base64
import hashlib
import hmac
import secrets
import time
import unittest

from verificar import verify_webhook

# Segredo sorteado a cada execução: nada fixo no repositório.
KEY = secrets.token_bytes(24)
SECRET = "whsec_" + base64.b64encode(KEY).decode()
BODY = '{"type":"verification.decided","data":{"status":"approved","nota":"ação"}}'.encode()


def sign(timestamp, body=BODY):
    digest = hmac.new(KEY, f"evt_1.{timestamp}.".encode() + body, hashlib.sha256).digest()
    return "v1," + base64.b64encode(digest).decode()


def headers(timestamp=None, signature=None):
    timestamp = timestamp or str(int(time.time()))
    return {"webhook-id": "evt_1", "webhook-timestamp": timestamp, "webhook-signature": signature or sign(timestamp)}


class VerificarTest(unittest.TestCase):
    def test_aceita_a_assinatura_certa(self):
        self.assertEqual(verify_webhook(SECRET, headers(), BODY)["data"]["status"], "approved")

    def test_aceita_uma_de_duas_assinaturas(self):
        ts = str(int(time.time()))
        verify_webhook(SECRET, headers(ts, "v1,AAAA " + sign(ts)), BODY)

    def test_recusa_corpo_alterado(self):
        with self.assertRaises(ValueError):
            verify_webhook(SECRET, headers(), BODY + b" ")

    def test_recusa_timestamp_antigo(self):
        with self.assertRaises(ValueError):
            verify_webhook(SECRET, headers(str(int(time.time()) - 600)), BODY)

    def test_recusa_segredo_errado(self):
        other = "whsec_" + base64.b64encode(secrets.token_bytes(24)).decode()
        with self.assertRaises(ValueError):
            verify_webhook(other, headers(), BODY)


if __name__ == "__main__":
    unittest.main()
