# Unhas da Vitória — site da manicure

Site estático feito com **Astro**, publicado na **Vercel**, com conteúdo guardado em arquivos neste repositório (sem banco de dados) e editado por um painel visual, o **Pages CMS**.

## Como a manicure edita (sem código)

1. Acessar <https://app.pagescms.org> e entrar com a conta do GitHub.
2. Escolher o repositório `unhas-vitoria`.
3. Editar **Informações do site**, **Serviços**, **Galeria** ou **Depoimentos** e clicar em **Salvar**.
4. Em cerca de 1 a 2 minutos a Vercel publica a mudança automaticamente.

Dicas: use fotos em JPG de até 5 MB (o painel recusa arquivos maiores). Fotos recebidas pelo WhatsApp já vêm leves. Para esconder um serviço sem apagar, desmarque **Mostrar no site?**.

## Colocar no ar (uma vez só)

1. Na Vercel: **Add New → Project** → importar `sennaricarte/unhas-vitoria` (o Astro é detectado sozinho).
2. Em **Settings → Domains** dá para trocar o endereço `.vercel.app`.
3. No Pages CMS, autorizar o acesso ao repositório (instalar o GitHub App pedindo acesso só a este repo).

## Desenvolvimento

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera dist/
npm run check    # verifica tipos
```

## Estrutura

| Pasta/arquivo | Conteúdo |
|---|---|
| `.pages.yml` | Configuração do painel (campos em português) |
| `src/content/site/site.json` | Nome, logo, textos, contatos e horários |
| `src/content/servicos/*.json` | Um arquivo por serviço |
| `src/content/galeria/*.json` | Um arquivo por foto da galeria |
| `src/content/depoimentos/*.json` | Um arquivo por depoimento |
| `src/assets/uploads/` | Fotos enviadas pelo painel (otimizadas no build) |
| `src/styles/global.css` | Cores e visual (variáveis no topo do arquivo) |

As fotos `exemplo-*.jpg` são apenas ilustrativas: substitua pelas reais.
