# Roteiros de teste

Escolha os casos ligados ao que mudou. O valor esperado vem da skill de domínio; os daqui servem de partida.

**Contém:** cálculo da jornada; imposto; datas; formulário; resultado e "ver a conta"; linha do tempo; navegação entre telas; falhas; segurança pela tela.

## Cálculo da jornada

| Entrada | Esperado |
| --- | --- |
| R$ 70.000,00, 44 → 44 h | Sem mudança, com o motivo |
| R$ 70.000,00, 44 → 42 h | + R$ 3.333,33 |
| R$ 70.000,00, 44 → 40 h | + R$ 7.000,00 |
| R$ 0,01 | Calcula sem erro; a diferença arredonda para R$ 0,00 |
| R$ 999.999.999,99 | Sem notação científica nem layout quebrado |

- As parcelas mostradas somam exatamente o total mostrado. Some à mão.
- O número da frase, o da tabela e o do "ver a conta" são o mesmo.
- Mudar um campo e voltar ao valor inicial devolve o resultado inicial.

## Imposto

- Contrato público e privado, mesmo valor: o redutor só aparece no público, e não em estatal.
- Período sem alíquota definida mostra "ainda não definido", nunca zero nem o ano anterior.
- Custo que **cai** aparece com a mesma clareza do que sobe.
- Jornada e imposto separados, sem o mesmo custo nos dois.

## Datas

Véspera e dia de cada mudança. As datas e a situação de cada uma estão em `reequilibrio-contratos` e `reforma-tributaria`; confira lá, porque algumas são provisórias.

- Data provisória está marcada como provisória ao lado dela.
- Nenhuma data aparece um dia antes (erro de fuso).
- Mesmo contrato, público e privado, pode dar datas diferentes.

## Formulário

| Ação | Esperado |
| --- | --- |
| Enviar vazio | Erro ao lado de cada campo, foco no primeiro |
| Colar `R$ 70.000,00`, `70000`, `70.000,00` | O mesmo resultado |
| `70.000` sem vírgula | Aceita como setenta mil ou pede correção. Nunca calcula setenta reais |
| `-100`, `0`, `abc`, `1e9`, só espaços | Mensagem que diz como corrigir |
| `10,999` | Recusa ou avisa; não arredonda calado |
| Erro em um campo | O que foi digitado nos outros continua lá |
| Enter dentro do campo | Envia |
| Dois cliques rápidos | Um pedido só na rede |
| Enviar com o teclado | O foco continua no botão ou no campo, não volta ao topo |
| Rolar o mouse sobre o campo | O valor não muda |
| Voltar e recarregar | Tela coerente, sem erro |

## Resultado e "ver a conta"

- Abre com o teclado e anuncia aberto ou fechado.
- Mostra os números que a pessoa digitou, a fórmula, o artigo, a fonte e a data de conferência.
- Refaça a conta mostrada: ela dá o valor mostrado?
- O link aponta para a norma citada, em site oficial.
- Mudar um campo atualiza a conta ou marca o resultado como desatualizado.
- O aviso de simulação educativa está perto do resultado.

## Linha do tempo

- Valor de cada período igual ao da tabela alternativa.
- Degraus nas datas certas.
- Compreensível em 375 px e em tons de cinza: `browser_emulate_media` ajuda com movimento reduzido e alto contraste.

## Navegação entre telas

- Trocar de tela pelo teclado leva o foco ao conteúdo novo. Confira com `() => document.activeElement.tagName`: `BODY` é falha.
- Título da aba, `h1` e item marcado no menu falam da mesma tela.
- Voltar e avançar do navegador mostram a tela certa, com valores coerentes.
- Recarregar depois de enviar não dá erro 405.
- O mesmo contrato mostra o mesmo valor em todas as telas.
- Endereço que não existe mostra erro em português, com volta ao início.

## Falhas

| Situação | Esperado |
| --- | --- |
| Calculadora da Receita fora do ar | A jornada continua visível, imposto "não calculado", sem total |
| Conexão lenta | O botão mostra que está calculando; nada salta |

Não derrube serviço da pessoa para simular. Use o teste automático com `Http::fake()` e diga que essa parte foi validada assim.

## Segurança pela tela

- `<img src=x onerror=alert(1)>` num campo de texto aparece como texto.
- O endereço da página não traz valor do contrato depois do envio.
- Erro do servidor não mostra caminho de arquivo nem SQL. Com `APP_DEBUG=true` local a página de erro é detalhada: isso é esperado aqui e proibido no ar.

O restante é da `security-review-owasp`.
