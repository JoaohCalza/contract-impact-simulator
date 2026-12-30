---
name: reforma-tributaria
description: "Como implementar e conferir CBS, IBS e Imposto Seletivo neste simulador: alíquotas por vigência, calculadora oficial da Receita Federal, limites conhecidos, transição até 2033 e split payment. Use ao calcular tributo sobre consumo, simular impacto ou explicar a reforma na tela."
---

# Reforma tributária do consumo

Conferido em 22/12/2026. Para o texto das normas, use `legislacao-reforma-tributaria`.

> **Início adiado para 01/03/2027.** Em 21/12/2026 o STF (Toffoli, ADIs 8.053 e 8.071) homologou acordo que adia a cobrança da CBS, das novas alíquotas do IBS e do Imposto Seletivo. Até lá vale o regime de 31/12/2026 ([AGU](https://www.gov.br/agu/pt-br/comunicacao/noticias/ministro-toffoli-homologa-acordo-e-adia-inicio-da-reforma-tributaria-1)). Falta o referendo do Plenário, que só volta a se reunir em fevereiro ([Conjur](https://conjur.com.br/2026-dez-22/dino-pede-destaque-e-interrompe-julgamento-sobre-adiamento-da-reforma-tributaria/)). **A data de início é parâmetro com vigência. Confira a situação antes de calcular.**

## Alíquotas por período

| Fato gerador | CBS | IBS | Base |
| --- | --- | --- | --- |
| 2026 (teste) | 0,9% | 0,1% estadual | LC 214, arts. 343 e 346 |
| 2027, a partir de 01/03 | **10,4%** | 0,05% estadual + 0,05% municipal | Resolução do Senado 61/2026; LC 214, arts. 344 e 347 |
| 2028 | A fixar, menos 0,1 ponto | 0,05% + 0,05% | LC 214, arts. 344 e 347 |
| 2029 a 2032 | A fixar | Sobe enquanto ICMS e ISS diminuem | ADCT, art. 128 |
| 2033 | A fixar | Integral; ICMS e ISS extintos | ADCT, art. 129 |

O Senado fixou a referência da CBS de 2027 em 10,5%, e o art. 347 manda reduzir 0,1 ponto: daí os 10,4%. Combustíveis têm regra própria. **Material anterior a 11/12/2026 traz estimativas (8,8%, 11,2%, 11,3%) que não valem.**

Em 2027 e 2028 a nota de serviço convive com ISS e CBS/IBS. Os dois cálculos existem ao mesmo tempo até 2032.

## Regra principal

**Não reescreva o cálculo.** Use a calculadora oficial e guarde o resultado dela.

| Projeto da Receita Federal | Uso | Versão conferida |
| --- | --- | --- |
| [calculadora-rtc-regime-regular](https://github.com/ReceitaFederal/calculadora-rtc-regime-regular) | CBS, IBS e IS no regime geral, XML e tabelas | 1.7.3 |
| [calculadora-rtc-simples-nacional](https://github.com/ReceitaFederal/calculadora-rtc-simples-nacional) | Simples Nacional | 1.0.2, não testada aqui |
| [calculadora-rtc-gerador-danfse](https://github.com/ReceitaFederal/calculadora-rtc-gerador-danfse) | PDF da NFS-e | 1.0.0, não testada aqui |

Licença MIT, publicação autorizada pela [Portaria Cotec 342/2026](https://www.in.gov.br/web/dou/-/portaria-cotec-n-342-de-12-de-novembro-de-2026-744398356). A portaria não dá garantia de suporte nem força de norma ao código.

## Como integrar

- Rode a API em container próprio, só na rede interna, sem porta pública e sem acesso à internet.
- Trave a versão por **commit**, não por tag: há relato de tag que mudou de commit depois de publicada (issue 26).
- Para compilar, use a imagem `maven:3.9-eclipse-temurin-25`. O `mvnw` do repositório falha em imagem sem `curl`, porque falta o jar do wrapper.
- O Laravel chama por uma interface (`CalculadoraTributos`), com tempo limite e implementação falsa nos testes.
- Use `POST /api/calculadora/observabilidade/regime-geral`. **Ela responde 200 mesmo com item errado**: confira o `estadoItem` de cada item.
- Guarde entrada, saída, versão, commit, alíquotas informadas e a memória de cálculo.

### Alíquota de 2027 em diante é responsabilidade nossa

O banco da versão 1.7.3 só tem as alíquotas de 2026. Para fatos de 2027 ela devolve `REG-037` se `aliquotasNominais` não vier, e **aceita qualquer número que vier**. A alíquota sai da nossa tabela com vigência e norma. Resultado assim volta como `CALCULO_SIMULADO`.

### Casos de contrato

Rode a cada troca de versão. As datas de janeiro de 2027 testam a calculadora, não o que é devido. Serviço de contabilidade (NBS `113022100`), São Paulo, base de R$ 10.000,00:

| Data | CST / cClassTrib | Alíquotas informadas | CBS | IBS |
| --- | --- | --- | --- | --- |
| 10/06/2026 | 000 / 000001 | nenhuma | 90,00 | 10,00 |
| 10/06/2026 | 200 / 200052 | nenhuma | 63,00 | 7,00 |
| 10/01/2027 | 000 / 000001 | nenhuma | erro `REG-037` | |
| 10/01/2027 | 000 / 000001 | 10,4 / 0,05 / 0,05 | 1.040,00 | 10,00 |
| 10/01/2027 | 200 / 200052 | 10,4 / 0,05 / 0,05 | 728,00 | 7,00 |

### Problemas abertos no repositório oficial

Leia as [issues](https://github.com/ReceitaFederal/calculadora-rtc-regime-regular/issues) antes de atualizar. Em 22/12/2026 havia relatos sem confirmação da Receita sobre:

- item sem NCM e sem NBS, que passa sem validar CST e cClassTrib (23): exija o código do nosso lado;
- Imposto Seletivo somado em 2026 (20);
- `ncm-aplicavel` que aceita qualquer NCM em uma classificação (38);
- simulador on-line usando CBS de 11,20% (28), o que diverge da Resolução 61.

## Split payment

Previsto nos arts. 31 a 33 da LC 214. Em 22/12/2026 não havia data de obrigatoriedade publicada. Modele o recebimento com valor bruto, tributo retido e líquido, mas não prometa prazo a cliente.

## Ao responder sobre a reforma

1. Diga a data do fato gerador; a resposta muda com ela.
2. Cite norma e artigo.
3. Separe o que é lei, o que é regulamento e o que é notícia.
4. Simulação sai com premissas, versão da calculadora e a palavra "simulação".
