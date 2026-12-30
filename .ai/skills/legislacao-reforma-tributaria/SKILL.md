---
name: legislacao-reforma-tributaria
description: "Consulta o texto oficial da Reforma Tributária do consumo (EC 132/2023, LC 214/2025, LC 227/2026, Decreto 12.955/2026, Resolução CGIBS 6/2026 e portarias) guardado no projeto, com script que extrai o artigo e separa redação vigente de redação substituída. Use sempre que precisar citar, conferir ou explicar um artigo, prazo, crédito, alíquota ou conceito de CBS, IBS ou Imposto Seletivo, ou ao atualizar a coleção de normas."
metadata:
  version: "2.0.0"
---

# Legislação da Reforma Tributária

Responda a partir dos arquivos desta pasta, nunca de memória. Uma alíquota ou um artigo lembrado errado vira conta errada na tela.

## Como consultar

Os arquivos chegam a 1,2 MB: **não abra inteiros**. Na pasta desta skill, rode:

```bash
python3 scripts/artigo.py lc-214-2025 472          # um artigo
python3 scripts/artigo.py lc-214-2025 373-377      # um intervalo
python3 scripts/artigo.py --buscar "split payment" # em que artigos aparece
python3 scripts/artigo.py --conferir               # arquivos iguais ao manifesto?
```

O script roda no host; o container do PHP não tem Python. O ADCT (arts. 125 a 133) está dentro da EC 132, como texto citado: `grep -n '"Art. 128' legislacao/ec-132-2023.md`.

## Coleção

| Arquivo em `legislacao/` | Norma | Use para |
| --- | --- | --- |
| `ec-132-2023` | Emenda Constitucional 132/2023 | Transição, ADCT |
| `lc-214-2025` | Lei Complementar 214/2025 | Regra geral de IBS, CBS e IS |
| `lc-227-2026` | Lei Complementar 227/2026 | O que mudou na LC 214; Comitê Gestor |
| `decreto-12955-2026` | Decreto 12.955/2026 | Regulamento da **CBS** |
| `resolucao-cgibs-6-2026` | Resolução CGIBS 6/2026 | Regulamento do **IBS** |
| `portaria-conjunta-mf-cgibs-7-2026` | Portaria Conjunta MF/CGIBS 7/2026 | Disposições comuns |
| `portaria-rfb-763-2026` | Portaria RFB 763/2026 | Piloto da CBS |
| `portaria-rfb-501-2024` | Portaria RFB 501/2024 | Piloto, histórico |
| `portaria-rfb-549-2025` | Portaria RFB 549/2025 | **Revogada** pela 763/2026 |

`manifest.json` guarda origem, data de conversão e SHA-256 de cada texto.

**Fora da coleção:** Resolução do Senado 61/2026 (alíquota de 2027; veja `reforma-tributaria`), decisões do STF, LC 123/2006 e EC 141/2026 (veja `reequilibrio-contratos`).

## A armadilha da redação antiga

O texto convertido traz a redação original e a nova uma depois da outra. O art. 472 é o melhor exemplo: a primeira versão fala em "administração pública direta" e a vigente, em "pessoa jurídica de direito público interno". Só 3 trechos do arquivo guardaram o riscado do original, então a aparência não avisa.

O script marca `[REDAÇÃO ANTERIOR, NÃO CITAR]` quando as versões são vizinhas. Quando há parágrafos no meio, só aparece o aviso no fim: leia as notas "(Redação dada…)", "(Incluído…)" e "(Revogado…)" antes de citar.

## Como responder

1. Leia o artigo inteiro, com parágrafos: a exceção costuma estar no § 1º.
2. Para a prática, leia também o regulamento: decreto para CBS, resolução para IBS.
3. Transcreva o trecho com a numeração, depois explique em linguagem simples.
4. Informe norma, artigo e data da versão ("LC 214/2025, art. 472, texto convertido em 10/12/2026").
5. Avise quando a regra só vale no futuro ou depende de decisão provisória. A cobrança da CBS, por exemplo, foi adiada para 01/03/2027 por decisão que não está nestes textos.
6. Se não achou, diga que não está na coleção e procure a fonte oficial. Não complete com suposição.

Cálculo não se faz aqui: use a skill `reforma-tributaria`.

## Atualizar a coleção

1. Veja a lista de [marcos regulatórios da Receita](https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria-do-consumo/legislacao/principais-marcos-regulatorios).
2. Converta só o que mudou: Pandoc para HTML e DOCX, Docling para PDF.
3. Confira no original a contagem de artigos, uma tabela e três artigos ao acaso.
4. Atualize o `manifest.json` (origem, conversor, data, SHA-256) e rode `--conferir`.
5. Procure nas outras skills os artigos citados que mudaram: `grep -rn "art. 472" ../`.

`EXEMPLOS.md` traz perguntas prontas para quem usa a skill, não instruções para o agente.
