# Exemplos de integração da validit

[validit](https://validit.io) é uma plataforma brasileira de verificação de identidade (KYC): documento, selfie com prova de vida, CPF, PEP e sanções em uma API, com decisão e motivo.

> A API v1 está em **prévia fechada**. O sandbox é grátis e o acesso é liberado pelo time: [fale conosco](https://validit.io/contato/). Endpoints e campos podem mudar até o lançamento.

[Documentação](https://validit.io/docs/) · [Preços](https://validit.io/precos/) · [Blog](https://validit.io/blog/)

## O que há aqui

| Pasta | Conteúdo |
| --- | --- |
| [`criar-verificacao/`](criar-verificacao/) | Criar uma verificação no sandbox com cURL, Node, Python e Go |
| [`webhooks/`](webhooks/) | Conferir a assinatura dos webhooks (Standard Webhooks 1.0) em Node, Python e Go, só com a biblioteca padrão, com testes |

## Criar uma verificação

1. No console, crie uma **chave de teste** em Desenvolvedores › Chaves de API.
2. Guarde a chave numa variável de ambiente. Nunca a coloque no código, no navegador ou no aplicativo.
3. Rode um dos exemplos. Sem `flow_id` nem `steps`, a verificação pede documento e selfie; para usar um fluxo seu, acrescente `"flow_id"` com o identificador (UUID) dele:

```sh
export VALIDIT_API_KEY=...   # sua chave de teste
sh criar-verificacao/curl.sh
node criar-verificacao/node.mjs
python3 criar-verificacao/python.py   # pip install requests
go run ./criar-verificacao/go
```

A resposta traz o `capture_url`, a página onde a pessoa faz a captura. Para repetir o mesmo pedido com segurança, mantenha a mesma `Idempotency-Key`; para um pedido novo, use outra.

## Conferir um webhook

Passe à função o segredo do endpoint (`whsec_…`), os cabeçalhos e o **corpo bruto**, como chegou. Só confie no corpo depois da conferência, e guarde o `webhook-id` para ignorar repetições. Detalhes em [Assinatura](https://validit.io/docs/#wh-assinatura).

## Testar

```sh
node --test webhooks/node/*.test.mjs
python3 -m unittest discover -s webhooks/python
go test ./...
```

## Segurança

Achou uma falha? Veja [SECURITY.md](SECURITY.md). Não abra issue com detalhes.

## Licença

Os exemplos deste repositório usam a licença [MIT](LICENSE). A plataforma validit é proprietária, e o nome e a marca validit não são licenciados.
