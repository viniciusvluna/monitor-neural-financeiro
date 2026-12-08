# Monitor Neural Financeiro — demonstração pública

Versão estática da interface do projeto acadêmico Monitor Neural Financeiro, baseada na Fase 14.20. Esta edição é inteiramente sintética, não é um serviço de cotações e não oferece recomendações de investimento.

## Executar

Abra `index.html` no navegador após extrair todos os arquivos juntos. Não é necessário instalar Python, Streamlit, Ollama, Node ou modelos neurais. Se preferir servir localmente, execute `python -m http.server 8000` na pasta e abra `http://localhost:8000`.

## Publicar no GitHub Pages

1. Crie um **novo** repositório público chamado `monitor-neural-financeiro` em https://github.com/new. Não reutilize o repositório privado ou a pasta do projeto original.
2. Extraia o ZIP público e envie apenas seu conteúdo para a raiz do repositório (`index.html` deve ficar na raiz). Confirme o commit na branch `main`.
3. Em **Settings → Pages**, selecione **Deploy from a branch**, branch `main`, pasta `/(root)` e salve.
4. Após a publicação indicada pelo GitHub, visite `https://SEU-USUARIO.github.io/monitor-neural-financeiro/` (substitua pelo seu nome de usuário). O endereço efetivo consta em Settings → Pages.

Documentação oficial: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

### Alternativa com Git (opcional)

Na pasta pública extraída, com Git instalado, depois de criar o repositório vazio:

```sh
git init -b main
git add index.html styles.css dados.js app.js glossario.js README.md .gitignore .nojekyll
git commit -m "Publica demonstracao sintetica do Monitor Neural Financeiro"
git remote add origin https://github.com/SEU-USUARIO/monitor-neural-financeiro.git
git push -u origin main
```

Use autenticação normal do GitHub/Git Credential Manager. Não coloque tokens na URL nem no código. Configure Pages como descrito acima.

## Funcionalidades

- Newsletter: destaques, manchetes claramente fictícias e navegação para os dossiês.
- Panorama: seleção de mercado, empresas, períodos e escalas, linhas/candlestick, indicadores, análise textual, ranking, correlação e cenários ilustrativos.
- Dossiê: OHLCV, médias móveis, tabela de cenários de sete sessões, análise editorial com rolagem, indicadores, linha do tempo e padrões históricos em 24, 64 e 128 sessões. Exportação CSV/TXT.
- Fontes e Radar: atualização seletiva de séries fictícias, radar, metodologia e glossário pesquisável.

## Metodologia da demonstração

As dez empresas conservam os nomes e tickers da interface original exclusivamente como referência de navegação. Cada uma tem 800 observações de OHLCV geradas de forma determinística a partir de uma semente e de preços iniciais arbitrários. Nenhum preço, volume, notícia ou resultado de modelo do projeto privado é reutilizado. Datas de segunda a sexta até 07/12/2026 são simuladas, não calendário oficial de bolsa. Retornos nominais; volatilidade de 20 retornos anualizada por raiz de 252; RSI simples de 14 variações, sem suavização de Wilder.

As três redes neurais **não são executadas** nesta versão:

- Chronos-2: extrapolação demonstrativa de tendência recente com faixas construídas a partir da volatilidade; não são quantis calibrados pelo modelo.
- MOMENT: erro quadrático de suavização local dos retornos, percentil comparado a janelas históricas e similaridade dos retornos padronizados; não são embeddings ou reconstruções neurais. A evolução é retrospectiva contra uma referência fixa, não um backtest.
- Qwen: textos determinísticos calculados a partir dos indicadores, sem LLM ou notícias reais.

A atualização seletiva usa novas sementes para regenerar **toda** a série dos ativos marcados e recalcular seus resultados. Não adiciona pregões reais nem altera a data-base. Não modifica outros ativos e não envia nada ao servidor. Cada visitante tem sua própria sessão; recarregar a página reinicia o estado. Os textos são demonstrativos, não equivalem à profundidade das análises do projeto privado.

## Segurança e privacidade

Este pacote é uma lista permitida de arquivos estáticos novos, mais o glossário conceitual revisado. Não contém `.env`, tokens, dados de mercado originais, relatórios, caminhos de usuário, pesos, ambientes, Git privado ou scripts de API. Não há dependências CDN, analytics nem chamadas HTTP externas. A política CSP proíbe conexões de rede iniciadas pelo JavaScript. O site é público; todos os arquivos enviados ao repositório são legíveis por terceiros. Nunca envie a pasta original. Se alguma credencial tiver sido publicada em outro lugar, revogue-a e gere outra.

## Arquivos

- `index.html`: estrutura e navegação.
- `styles.css`: identidade visual e layout responsivo.
- `dados.js`: gerador e cálculos estatísticos demonstrativos.
- `app.js`: páginas, filtros, gráficos e exportações.
- `glossario.js`: definições conceituais adaptadas do projeto original.
- `.nojekyll`: publicação estática direta.
- `.gitignore`: proteção adicional contra inclusão acidental de arquivos privados.

A licença de distribuição do código fica a critério do autor do projeto. A versão pública é uma demonstração, não a distribuição integral do pipeline de IA privado.
