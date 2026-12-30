# Calculadora oficial da Receita Federal

Conferido em 22/12/2026; versões e commits em 29/12/2026.

**Contém:** projetos; como rodar; endpoints; contrato com o Laravel; casos de teste; problemas conhecidos.

## Projetos

| Projeto | Uso | Versão |
| --- | --- | --- |
| [calculadora-rtc-regime-regular](https://github.com/ReceitaFederal/calculadora-rtc-regime-regular) | CBS, IBS e IS no regime geral, XML e tabelas | 1.7.3, commit `354241487cc78173aa4836084b4a29c4da29d353` |
| [calculadora-rtc-simples-nacional](https://github.com/ReceitaFederal/calculadora-rtc-simples-nacional) | Simples Nacional | 1.0.2, não testada aqui |
| [calculadora-rtc-gerador-danfse](https://github.com/ReceitaFederal/calculadora-rtc-gerador-danfse) | PDF da NFS-e | 1.0.0, não testada aqui |

Licença MIT, publicação autorizada pela [Portaria Cotec 342/2026](https://www.in.gov.br/web/dou/-/portaria-cotec-n-342-de-12-de-novembro-de-2026-744398356), que não dá garantia de suporte nem força de norma ao código. O regime geral não serve para empresa do Simples.

Para conferir um caso à mão existe o [simulador web](https://piloto-cbs.tributos.gov.br/servico/calculadora-consumo/calculadora/simulador-calculo). Não automatize o site.

## Como rodar

- Container próprio, só na rede interna, sem porta pública e sem saída para a internet.
- Trave por **commit**, não por tag: há relato de tag que mudou de commit depois de publicada (issue 26).
- Compile com a imagem `maven:3.9-eclipse-temurin-25`. O `mvnw` falha em imagem sem `curl`, porque falta o jar do wrapper.
- O perfil `offline` lê `./calculadora/db/calculadora-pro.db`. Sem esse arquivo, criado pelo Flyway, a aplicação não inicia.

```bash
mkdir -p ./calculadora/db
mvn flyway:migrate -Dflyway.configFiles=./flyway/flyway-pro.conf --batch-mode --errors
mvn clean package
java -Dspring.profiles.active=offline -jar target/api-regime-geral.jar
```

## Endpoints

Base `/api/calculadora`; Swagger em `/api/swagger-ui.html`.

| Uso | Endpoint |
| --- | --- |
| **Cálculo com erro por item (use este)** | `POST /observabilidade/regime-geral` |
| Cálculo que para no primeiro erro | `POST /regime-geral` |
| Significado de um código de erro | `GET /observabilidade/erros?codigo=` |
| CST e cClassTrib | `GET /dados-abertos/situacoes-tributarias/cbs-ibs`, `GET /dados-abertos/classificacoes-tributarias` |
| NCM e NBS | `GET /dados-abertos/ncm`, `GET /dados-abertos/nbs` |
| Alíquotas | `GET /dados-abertos/aliquota-uniao`, `/aliquota-uf`, `/aliquota-municipio` |
| Fundamentação legal | `GET /dados-abertos/fundamentacoes-legais` |

## Contrato com o Laravel

- Interface `CalculadoraTributos`, com uma implementação HTTP e uma falsa para teste.
- Tempo limite de conexão e de resposta explícitos. Repita só em falha de conexão: erro de regra não melhora na segunda tentativa.
- **O endpoint de observabilidade responde 200 mesmo com item errado.** `successful()` não basta: confira o `estadoItem` de cada item e recuse resposta sem ele.
- Valor sai e entra como texto. `json_decode` transforma número em `float`; se a resposta trouxer número, converta com cuidado e teste os centavos.
- Guarde entrada, saída, versão, commit, alíquotas informadas e memória de cálculo.

### Alíquota de 2027 em diante é responsabilidade nossa

O banco da versão 1.7.3 só tem alíquotas de 2026. Para 2027 ela devolve `REG-037` se `aliquotasNominais` não vier, e **aceita qualquer número que vier**. A alíquota sai da nossa tabela com vigência e norma, já com o redutor de compras públicas quando couber. O resultado volta como `CALCULO_SIMULADO`.

## Casos de contrato

Rode a cada troca de versão. As datas de janeiro de 2027 testam a calculadora, não o que é devido. Serviço de contabilidade (NBS `113022100`), São Paulo, base de R$ 10.000,00:

| Data | CST / cClassTrib | Alíquotas informadas | CBS | IBS |
| --- | --- | --- | --- | --- |
| 10/06/2026 | 000 / 000001 | nenhuma | 90,00 | 10,00 |
| 10/06/2026 | 200 / 200052 | nenhuma | 63,00 | 7,00 |
| 10/01/2027 | 000 / 000001 | nenhuma | erro `REG-037` | |
| 10/01/2027 | 000 / 000001 | 10,4 / 0,05 / 0,05 | 1.040,00 | 10,00 |
| 10/01/2027 | 200 / 200052 | 10,4 / 0,05 / 0,05 | 728,00 | 7,00 |

Faltam casos com o NBS de limpeza, vigilância e portaria e com o redutor de compras públicas. Crie-os ao começar a etapa 3.

## Problemas abertos no repositório oficial

Leia as [issues](https://github.com/ReceitaFederal/calculadora-rtc-regime-regular/issues) antes de atualizar. Em 22/12/2026 havia relatos, sem confirmação da Receita, sobre:

- item sem NCM e sem NBS, que passa sem validar CST e cClassTrib (23): exija o código do nosso lado;
- Imposto Seletivo somado em 2026 (20);
- `ncm-aplicavel` que aceita qualquer NCM em uma classificação (38);
- simulador web com CBS de 11,20% (28), o que diverge da Resolução 61.
