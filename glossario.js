const GLOSSARIO = {
  "Mercado financeiro": {
    "Pregão": "Sessão de negociação da bolsa. Cinco pregões geralmente correspondem a uma semana útil, mas feriados e calendários locais podem alterar as datas.",
    "Ticker": "Código de negociação de um ativo. PETR4.SA identifica Petrobras na B3; AAPL.US identifica Apple no mercado americano na nomenclatura do projeto original.",
    "Fechamento": "Preço registrado ao final da sessão. É a referência nominal usada no gráfico de preços e nas projeções.",
    "OHLCV / Candle / Candlestick": "Abertura, máxima, mínima, fechamento e volume de uma sessão. No gráfico de velas (candlestick), o corpo liga abertura e fechamento; as hastes indicam máxima e mínima. Verde indica fechamento igual ou superior à abertura; vermelho, inferior. Isso não mede a variação em relação ao pregão anterior. O volume é mostrado separadamente. No projeto original, apenas pregões observados recebem velas; projeções permanecem em linhas e quantis.",
    "Retorno": "Variação percentual entre dois preços ou valores. Um retorno de +2% significa aumento de 2% em relação à base inicial. Retornos ajustados e nominais podem diferir por dividendos e desdobramentos.",
    "Volume negociado": "Quantidade de unidades negociadas. Volume elevado indica atividade, não necessariamente predominância compradora.",
    "Data-base": "Último pregão efetivamente disponível na série. Não confundir com a data em que a edição foi gerada."
  },
  "Indicadores técnicos": {
    "RSI (14)": "Índice de Força Relativa: oscilador entre 0 e 100 baseado nos ganhos e perdas recentes. 70 e 30 são referências convencionais de força elevada ou reduzida, não sinais automáticos de reversão.",
    "Média móvel (MM20 / MM60)": "Média dos preços em 20 ou 60 sessões. Suaviza oscilações e ajuda a contextualizar tendências. Cruzamentos não garantem continuidade.",
    "Momentum": "Direção e intensidade do movimento recente. No projeto original, é interpretado juntamente com retornos, RSI e outros indicadores.",
    "MACD": "Diferença entre duas médias móveis exponenciais; sua linha de sinal e histograma ajudam a estudar mudanças de tendência e momentum.",
    "Volume relativo": "Volume da sessão em relação a uma referência de volume recente. 2x significa o dobro da referência. Não mede diretamente compras líquidas.",
    "Bandas de Bollinger": "Faixas ao redor de uma média móvel construídas com desvios-padrão dos preços. Sua largura reflete dispersão recente; tocar uma banda não é um sinal suficiente de compra ou venda.",
    "ATR": "Amplitude média verdadeira: mede o tamanho das oscilações, considerando também diferenças entre sessões. Não informa a direção dos preços."
  },
  "Estatística e risco": {
    "Volatilidade anualizada": "Dispersão dos retornos em escala anual. No painel, uma janela de 20 pregões fornece uma medida recente convertida para escala anual; não é previsão de perda.",
    "Drawdown": "Recuo percentual em relação a um pico anterior. O drawdown máximo mede o maior recuo observado em um intervalo.",
    "Percentil": "Posição relativa de um valor em uma distribuição de referência. Um percentil elevado do erro da MOMENT significa erro alto em relação à amostra, não probabilidade de queda.",
    "Correlação": "Medida de associação linear entre retornos, de −1 a +1. Correlação histórica pode mudar e não implica causalidade.",
    "Mediana": "Valor central de uma amostra ordenada. A mediana dos retornos dos ativos não equivale ao retorno de um índice ou carteira ponderada.",
    "Amplitude / dispersão": "Diferenças entre os comportamentos dos ativos monitorados. Uma mediana pode esconder retornos muito distintos.",
    "Quantis P10, P50 e P90": "Valores da distribuição estimada da previsão. P50 é a mediana; P10 e P90 delimitam uma faixa central nominal de 80% se a distribuição estiver bem calibrada.",
    "Intervalo preditivo": "Faixa de resultados futuros estimada pelo modelo. Sua cobertura real depende da calibração; o preço pode ficar fora da faixa.",
    "P+1, P+5, P+7": "Horizontes de um, cinco ou sete pregões após a data-base. Datas dependem do calendário de negociação."
  },
  "Redes neurais e IA": {
    "Chronos-2": "Modelo pré-treinado de séries temporais usado para estimar trajetórias probabilísticas. Não representa certeza nem recomendação.",
    "MOMENT": "Modelo pré-treinado usado no projeto original para reconstruir séries e comparar representações de padrões históricos em janelas de aproximadamente 1, 3 e 6 meses.",
    "Embedding": "Vetor numérico produzido pela rede para representar características de uma janela temporal. É utilizado na busca de períodos semelhantes.",
    "Similaridade por cosseno": "Compara a direção de dois vetores de representação. Maior similaridade não significa maior probabilidade de repetir os retornos posteriores.",
    "Erro de reconstrução": "Diferença entre observações e valores reconstruídos pela MOMENT. Um erro relativamente alto sugere padrão menos habitual para o modelo, sem indicar direção futura.",
    "Precedente histórico": "Janela passada selecionada por similaridade neural. Os retornos posteriores são realizados no passado, não previsões nem um backtest de estratégia.",
    "Qwen / Ollama": "Qwen é o modelo de linguagem responsável por interpretar evidências. Ollama executa o modelo localmente. A validação automática reduz erros, mas não garante exatidão integral.",
    "Cache / fallback": "O cache reaproveita resultados compatíveis com os dados. Quando um texto não é validado ou está indisponível, o monitor pode usar uma leitura estatística local."
  }
};
