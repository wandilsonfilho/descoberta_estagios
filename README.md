# descoberta_estagios
tive essa ideia com meus amigos da universidade e decidimos criar um site de descoberta de estagios codando e usando IA

## Vagas via API

A página `html/DescobertaDeVagas.html` carrega as vagas do banco de dados
pela API de estágios:

- `GET https://estagios-api.onrender.com/vagas`
- Filtros usados pela interface: `busca`, `area`, `modalidade`, `page` e
  `page_size`.
- A URL da API fica na meta `estagios-api-url` do HTML. Também é possível
  sobrescrever pela URL: `?api=http://127.0.0.1:8000`.
- Para desenvolvimento local, rode o site em `http://localhost:3000` e a API
  em `http://127.0.0.1:8000`.

### CORS

O site é publicado no GitHub Pages em
`https://wandilsonfilho.github.io/descoberta_estagios/`. Para que o navegador
consiga ler as vagas, a API precisa liberar essa origem em `CORS_ORIGINS`:

```env
CORS_ORIGINS=http://localhost:3000,https://wandilsonfilho.github.io
```

No Render, essa variável fica em **Environment** e a alteração dispara um novo
deploy.
