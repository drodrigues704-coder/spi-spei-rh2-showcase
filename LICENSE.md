# Licença

Copyright (c) 2026 Daniel Rodrigues

Este repositório tem duas partes com licenças diferentes.

## Dados derivados: CC BY 4.0

Os resultados calculados neste projeto estão disponíveis nos termos da licença
[Creative Commons Atribuição 4.0 Internacional (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/deed.pt).
São as séries de SPI, SPEI, scPDSI e índice de risco, a lista de estações com
os seus indicadores e os mapas interpolados (isobandas). Estão nas pastas
`api/` e `files/`.

Pode copiar, redistribuir e adaptar estes dados, incluindo para fins
comerciais. Tem de citar a origem como indica o ficheiro `CITATION.cff` e
dizer se fez alterações.

## Código e metodologia: todos os direitos reservados

O código do frontend (`index.html`, `js/`, `CSS/`) e a metodologia descrita
no README não são de código aberto. Não podem ser copiados, modificados nem
redistribuídos sem autorização escrita do autor. Ver o código para estudo
pessoal não precisa de autorização.

O pipeline de cálculo não está neste repositório.

## Dados de terceiros

Os dados de origem mantêm os termos das respetivas fontes. Não são
redistribuídos aqui.

- Precipitação observada: SNIRH, Agência Portuguesa do Ambiente.
- CERRA-Land e ERA5-Land: Copernicus Climate Change Service (C3S), licença
  CC BY 4.0. Contém informação modificada do Copernicus Climate Change Service
  (2026).
- Normais climatológicas 1991–2020: IPMA.
- O limite da Região Hidrográfica 2 (`data/rh2_boundary.geojson`) vem da
  delimitação oficial das regiões hidrográficas. Não está incluído na licença
  CC BY deste projeto.

## Contacto

Daniel Rodrigues, drodrigues704@gmail.com
