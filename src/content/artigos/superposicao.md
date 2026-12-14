---
title: "Superposição não é estar “nos dois estados ao mesmo tempo”"
dek: "A expressão popular esconde o ingrediente essencial: amplitudes complexas que interferem entre si."
section: explicadores
date: 2026-12-10
---

É comum ler que um qubit em superposição “é 0 e 1 ao mesmo tempo”. A frase é imprecisa, e a imprecisão importa.

## Superposição depende da base

O estado |+⟩ = (|0⟩ + |1⟩)/√2 é uma superposição na base computacional {|0⟩, |1⟩}. Na base {|+⟩, |−⟩}, ele é simplesmente um vetor da base. Superposição não é uma propriedade intrínseca do estado, mas da relação entre o estado e a base de medição escolhida.

## O que distingue de uma moeda girando

Um sistema que está em |0⟩ com probabilidade 1/2 e em |1⟩ com probabilidade 1/2 — uma **mistura estatística** — dá os mesmos resultados que |+⟩ quando medido na base computacional. A diferença aparece ao aplicar a porta de Hadamard antes de medir:

- H|+⟩ = |0⟩: o resultado é 0 com probabilidade 1.
- Para a mistura, o resultado continua sendo 0 ou 1 com probabilidade 1/2 cada.

No primeiro caso, as amplitudes de |1⟩ se cancelam: **interferência destrutiva**. Esse cancelamento só é possível porque amplitudes são números com sinal (e, em geral, fase complexa), não probabilidades.

## Por que isso importa para a computação

Algoritmos quânticos não “testam todas as respostas em paralelo” e leem a certa. Uma medição devolve um único resultado. O que um algoritmo faz é arranjar as operações de modo que as amplitudes das respostas erradas interfiram destrutivamente e as das corretas, construtivamente. Superposição sem interferência não oferece vantagem alguma.
