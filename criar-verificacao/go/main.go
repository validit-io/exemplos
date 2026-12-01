// Chave de teste em VALIDIT_API_KEY.
package main

import (
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"os"
	"strings"
	"time"
)

func main() {
	if err := run(); err != nil {
		log.Fatal(err)
	}
}

func run() error {
	http.DefaultClient.Timeout = 10 * time.Second
	body := strings.NewReader(`{
	  "external_user_id": "cliente-42",
	  "sandbox_scenario": "approved"
	}`)
	url := "https://api.validit.io/v1/verifications"
	req, err := http.NewRequest("POST", url, body)
	if err != nil {
		return err
	}
	req.Header.Set("Authorization", "Bearer "+os.Getenv("VALIDIT_API_KEY"))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Idempotency-Key", "pedido-1001")
	res, err := http.DefaultClient.Do(req)
	if err != nil {
		return err
	}
	defer res.Body.Close()
	if res.StatusCode != http.StatusCreated {
		return fmt.Errorf("HTTP %d", res.StatusCode)
	}
	var verification struct {
		CaptureURL string `json:"capture_url"`
	}
	if err := json.NewDecoder(res.Body).Decode(&verification); err != nil {
		return err
	}
	fmt.Println(verification.CaptureURL)
	return nil
}
