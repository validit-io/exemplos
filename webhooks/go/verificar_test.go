package webhook

import (
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"net/http"
	"strconv"
	"testing"
	"time"
)

func TestVerifyWebhook(t *testing.T) {
	// Segredo sorteado a cada execução: nada fixo no repositório.
	key := make([]byte, 24)
	if _, err := rand.Read(key); err != nil {
		t.Fatal(err)
	}
	secret := "whsec_" + base64.StdEncoding.EncodeToString(key)
	body := []byte(`{"type":"verification.decided","data":{"status":"approved","nota":"ação"}}`)
	headers := func(at time.Time, extra string) http.Header {
		ts := strconv.FormatInt(at.Unix(), 10)
		mac := hmac.New(sha256.New, key)
		mac.Write([]byte("evt_1." + ts + "."))
		mac.Write(body)
		h := http.Header{}
		h.Set("webhook-id", "evt_1")
		h.Set("webhook-timestamp", ts)
		h.Set("webhook-signature", extra+"v1,"+base64.StdEncoding.EncodeToString(mac.Sum(nil)))
		return h
	}
	for _, c := range []struct {
		name   string
		secret string
		h      http.Header
		body   []byte
		ok     bool
	}{
		{"certa", secret, headers(time.Now(), ""), body, true},
		{"uma de duas", secret, headers(time.Now(), "v1,AAAA "), body, true},
		{"corpo alterado", secret, headers(time.Now(), ""), append([]byte(" "), body...), false},
		{"timestamp antigo", secret, headers(time.Now().Add(-10*time.Minute), ""), body, false},
		{"segredo vazio", "whsec_", headers(time.Now(), ""), body, false},
		{"sem cabeçalhos", secret, http.Header{}, body, false},
	} {
		if err := VerifyWebhook(c.secret, c.h, c.body); (err == nil) != c.ok {
			t.Errorf("%s: %v", c.name, err)
		}
	}
}
