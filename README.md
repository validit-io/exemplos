<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/banner-dark.svg">
    <img alt="validit: verificação de identidade, com decisão e motivo." src=".github/assets/banner-light.svg" width="100%">
  </picture>
</p>

<h1 align="center">Exemplos de integração da validit</h1>

<p align="center">
  <a href="https://validit.io">validit</a> é uma plataforma brasileira de verificação de identidade (KYC): documento, selfie com prova de vida, CPF, PEP e sanções em uma API, com decisão e motivo.
</p>

<p align="center">
  <a href="https://github.com/validit-io/exemplos/actions/workflows/testes.yml"><img alt="testes" src="https://github.com/validit-io/exemplos/actions/workflows/testes.yml/badge.svg"></a>
  &nbsp;·&nbsp; <a href="https://validit.io/docs/">Documentação</a>
  &nbsp;·&nbsp; <a href="https://validit.io/precos/">Preços</a>
  &nbsp;·&nbsp; <a href="https://validit.io/blog/">Blog</a>
  &nbsp;·&nbsp; <a href="https://validit.io/discord">Discord</a>
  &nbsp;·&nbsp; <a href="SECURITY.md">Segurança</a>
</p>

> [!NOTE]
> O cadastro é aberto e o sandbox é grátis: [crie a sua conta](https://console.validit.io/cadastro) e uma chave `sk_test_`. A API v1 está em prévia: nomes e campos ainda podem mudar.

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

Prefere um SDK? Use o [`validit-go`](https://github.com/validit-io/validit-go) (`go get github.com/validit-io/validit-go`) ou o [`validit-node`](https://github.com/validit-io/validit-node) (`npm install @validit/node`).

## Conferir um webhook

Passe à função o segredo do endpoint (`whsec_…`), os cabeçalhos e o **corpo bruto**, como chegou. Só confie no corpo depois da conferência, e guarde o `webhook-id` para ignorar repetições. Detalhes em [Assinatura](https://validit.io/docs/#wh-assinatura).

## Testar

```sh
node --test webhooks/node/*.test.mjs
python3 -m unittest discover -s webhooks/python
go test ./...
```

## Segurança

Achou uma falha? Veja a [política de segurança](SECURITY.md). Não abra issue pública com detalhes.

## Licença

Os exemplos são de **código disponível, não aberto**. Você pode executá-los no sandbox e **copiar e adaptar trechos** para a sua aplicação que se integra à validit. **Não é permitido** republicar os exemplos, vendê-los como produto ou curso, nem usá-los para criar serviço concorrente. O texto completo, em português e inglês, está em [LICENSE](LICENSE).

A plataforma validit é proprietária, e o nome e a marca validit pertencem ao titular e não são licenciados. Veja também [NOTICE](NOTICE) e [CONTRIBUTING.md](CONTRIBUTING.md).

<sub>© 2026 Cadu Bezerra ([@ocadubezerra](https://github.com/ocadubezerra)). Todos os direitos reservados. validit é marca de seu titular.</sub>
