---
title: "Por que computadores quânticos erram — e como a correção de erros tenta salvá-los"
dek: "Qubits físicos perdem coerência em microssegundos; qubits lógicos distribuem a informação entre muitos deles."
section: explicadores
date: 2026-12-05
---

Todo qubit físico interage, em algum grau, com o ambiente. Essa interação produz dois tipos principais de degradação:

- **Relaxação de energia** (tempo característico T₁): o qubit decai de |1⟩ para |0⟩.
- **Defasagem** (tempo característico T₂): a fase relativa entre |0⟩ e |1⟩ se torna aleatória, e o vetor de Bloch encolhe em direção ao eixo z.

Somam-se a isso imperfeições nas portas lógicas, erros de preparação e erros de leitura.

## Não dá para simplesmente copiar

A correção de erros clássica mais simples repete o bit: 0 → 000. Na mecânica quântica, o **teorema da não clonagem** proíbe copiar um estado desconhecido, e medir os qubits para conferir destruiria a superposição.

A solução é codificar um qubit **lógico** no estado emaranhado de vários qubits **físicos** e medir apenas **síndromes**: observáveis que revelam se e onde ocorreu um erro, sem revelar a informação codificada.

## O limiar

Se a taxa de erro por operação física estiver abaixo de um certo **limiar**, aumentar o tamanho do código reduz a taxa de erro lógica — em princípio, tanto quanto se queira. Para o código de superfície, um dos mais estudados, o limiar fica na casa de 1% por operação, dependendo do modelo de ruído.

O custo é alto: cada qubit lógico pode exigir centenas ou milhares de qubits físicos, além de medições e decodificação em tempo real.

## Enquanto isso: mitigação

Nas máquinas atuais, sem correção completa, usam-se técnicas de **mitigação de erros**, como a extrapolação para ruído zero (ZNE): o circuito é executado com o ruído amplificado de forma controlada e o resultado é extrapolado para o limite de ruído nulo. A mitigação não corrige erros durante o cálculo; ela reduz o viés nas estimativas finais, ao custo de mais execuções.
