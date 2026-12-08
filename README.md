# Atlas de Seca — Região Hidrográfica 2 (Cávado / Ave / Leça)

**[Abrir o atlas →](https://drodrigues704-coder.github.io/spi-spei-rh2-showcase/)**

Atlas histórico da seca na **RH2** (Região Hidrográfica do Cávado, Ave e Leça, noroeste de Portugal Continental), de 1995 a 2025. É um registo de 31 anos, não um serviço em tempo real.

Este repositório é uma **demonstração pública**: contém a app já construída (frontend) e um instantâneo dos resultados já calculados, para correr sem servidor (GitHub Pages). O pipeline de dados, os dados brutos e o histórico de desenvolvimento ficam num repositório privado.

## O que a app mostra

- **SPI**, **SPEI** e **scPDSI** por estação e na média da RH2. SPI e SPEI têm escalas de 1 a 48 meses; o scPDSI é sempre mensal.
- Um **índice de risco de seca** composto (frequência, severidade e recorrência), a partir do SPEI, do SPI ou do scPDSI.
- Mapa interpolado (**IDW** + isobandas) em climatologia e mês a mês.
- **Faixa temporal** com os 31 anos da média das estações, os episódios de seca e a confiança de cada mês.

A seca agrícola e a hidrológica são lidas de forma indireta, pelas escalas mais longas e pelo scPDSI: a app parte de precipitação e temperatura e não usa medições de humidade do solo nem de caudais.

## Metodologia (resumo)

- **Observações**: os valores das estações do SNIRH nunca são alterados. Um mês só conta como observado com pelo menos 80 % dos dias com registo, e passa num controlo de qualidade entre estações vizinhas.
- **Meses em falta** (cerca de 36 % do total): precipitação estimada com a reanálise **CERRA-Land**, ajustada ao nível local de cada estação. Estes meses estão assinalados na faixa.
- **SPI**: distribuição gamma ajustada à precipitação acumulada (por mês do calendário nas escalas 1, 3 e 6), com correção de Thom para a probabilidade de zero.
- **SPEI**: balanço hídrico P−PET, com distribuição Pearson III. A PET parte da fórmula de Hargreaves-Samani, mas usa radiação solar à superfície em vez de radiação extraterrestre; o efeito medido no SPEI é pequeno.
- **Ajuste por período**: as séries das estações mostram uma quebra de nível entre 2001 e 2009, de causa por confirmar. SPI e SPEI são ajustados em separado antes e depois dessa quebra, por isso **mostram secas relativas a cada período, mas não servem para ler tendências de longo prazo**.
- **scPDSI**: balanço de água no solo em duas camadas (Palmer, 1965), recalibrado ao clima de cada estação (Wells et al., 2004), com PET por Thornthwaite. Não tem ajuste por período e continua afetado pela quebra, por isso não tem episódios marcados.
- **Episódios**: calculados da média das estações, em SPI e SPEI nas escalas de 6 e 12 meses, a partir da definição de McKee et al. (1993). Não são ordenados por gravidade, porque essa ordem muda entre produtos de referência.
- **Índice de risco**: construção interna do projeto, com frequência (37,5 %), severidade (37,5 %) e recorrência (25 %). Não tem validação externa.
- **Interpolação espacial**: IDW. Sem autocorrelação espacial significativa detetável (I de Moran), o mapa é uma estimativa aproximada entre estações, não uma medição contínua.
- **Validação** (1995–2024, mediana entre estações da correlação de Pearson, refeita em dezembro de 2026 com os dados atuais):
  - O código da app, aplicado ao TerraClimate, reproduz o SPEIbase 2.11 com r de 0,92 a 0,96 em todas as escalas.
  - SPEI das estações contra o SPEIbase: r de 0,72 a 0,76 nas escalas de 1 a 12 meses, 0,67 aos 24 e 0,53 aos 48.
  - SPI das estações contra o SPI calculado com o ERA5-Land: r de 0,73 a 0,78 nas escalas de 1 a 12 meses, 0,73 aos 24 e 0,61 aos 48.
  - scPDSI contra o CRU TS 4.10: r = 0,63 em 29 estações. O nível médio difere porque os períodos de calibração são diferentes.
  - O SPEIbase e o CRU são grelhas de 0,5° (cerca de 50 km) e uma estação mede um ponto, por isso a concordância não pode ser perfeita no relevo do Gerês e do Barroso. A descida aos 48 meses é coerente com o ajuste por período. As normais do IPMA servem só de controlo.

## Fontes de dados

- **Precipitação observada**: SNIRH, Sistema Nacional de Informação de Recursos Hídricos, da Agência Portuguesa do Ambiente. Precipitação diária descarregada de [snirh.apambiente.pt](https://snirh.apambiente.pt) em 2026.
- **Precipitação de preenchimento**: CERRA-Land (Copernicus Climate Change Service, C3S), licença CC-BY, DOI [10.24381/cds.a7f3cd0b](https://doi.org/10.24381/cds.a7f3cd0b). Valores agregados por mês e corrigidos ao nível local de cada estação. Contém informação modificada do Copernicus Climate Change Service (2026).
- **Temperatura e radiação**: ERA5-Land (Copernicus Climate Change Service, C3S), licença CC-BY, extraído com o Google Earth Engine. Muñoz-Sabater et al. (2021), *Earth System Science Data*, 13, 4349–4383, DOI [10.5194/essd-13-4349-2021](https://doi.org/10.5194/essd-13-4349-2021).
- **Produtos usados só na validação**: SPEIbase 2.11 (CSIC), scPDSI do CRU TS 4.10 (Universidade de East Anglia) e TerraClimate (Abatzoglou et al., 2018).
- **Normais climatológicas 1991–2020, usadas como controlo**: IPMA, Instituto Português do Mar e da Atmosfera.

## Stack

| Camada | Tecnologia |
|---|---|
| Interpolação e pipeline (privado) | Python · pandas · scipy · geopandas/shapely · rasterio/GDAL · matplotlib · R (scPDSI) |
| Frontend (este repositório) | JavaScript vanilla · Leaflet · Chart.js |
| Dados | GeoJSON (isobandas), JSON (séries temporais) |

## Nota sobre este repositório

Este é um instantâneo estático para demonstração: não corre o pipeline, não recalcula nada e não inclui os dados brutos das estações nem o código de processamento.

## Licença e citação

- **Dados derivados** (séries, estações e mapas em `api/` e `files/`): [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.pt). Pode reutilizá-los com atribuição.
- **Código do frontend e metodologia**: todos os direitos reservados; não é software de código aberto.
- Os dados de terceiros mantêm as licenças indicadas em cima.

Pormenores em [LICENSE.md](LICENSE.md). Para citar, use o botão "Cite this repository" do GitHub ou o ficheiro [CITATION.cff](CITATION.cff).

---

Daniel Rodrigues, engenheiro do ambiente e geoinformática · drodrigues704@gmail.com
