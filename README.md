# descoberta_estagios
tive essa ideia com meus amigos da universidade e decidimos criar um site de descoberta de estagios codando e usando IA

## Vagas via API

A página `html/DescobertaDeVagas.html` carrega as vagas do banco de dados
pela API de estágios:

- `GET https://estagios-api.onrender.com/vagas`
- A API retorna vagas presenciais/híbridas de João Pessoa/PB e remotas de todo o Brasil.
- Filtros usados pela interface: `busca`, `area`, `modalidade`, `page` e
  `page_size`.
- A URL da API fica na meta `estagios-api-url` do HTML. Também é possível
  sobrescrever pela URL: `?api=http://127.0.0.1:8000`.
- Para desenvolvimento local, rode o site em `http://localhost:3000` e a API
  em `http://127.0.0.1:8000`.

### CORS

O site é publicado no GitHub Pages em
`https://wandilsonfilho.github.io/descoberta_estagios/`. A configuração da API
inclui a origem `https://wandilsonfilho.github.io`; o serviço do Render precisa
estar redeployado com essa versão. A variável também pode ser configurada
explicitamente:

```env
CORS_ORIGINS=http://localhost:3000,https://wandilsonfilho.github.io
```

No Render, essa variável fica em **Environment** e a alteração dispara um novo
deploy.

## Perfil único

O botão **Salvar Grade e Buscar Vagas Compatíveis** salva o perfil atual no
`localStorage` deste navegador e abre a descoberta com `?perfil=1`. A área do
curso é mapeada para a área de vagas e a preferência do switch aplica o filtro
de modalidade remota. O link de descoberta no menu não inclui `perfil=1` e
sempre mostra todas as vagas disponíveis.
