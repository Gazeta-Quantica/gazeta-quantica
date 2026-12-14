---
title: "O que é um qubit — e por que ele mora numa esfera"
dek: "A unidade básica da informação quântica cabe numa figura geométrica simples: a esfera de Bloch, que também é o símbolo desta gazeta."
section: explicadores
date: 2026-12-12
featured: true
---

Um bit clássico assume um de dois valores, 0 ou 1. Um **qubit** é um sistema quântico de dois níveis cujo estado é um vetor unitário num espaço de Hilbert de dimensão 2:

|ψ⟩ = α|0⟩ + β|1⟩, com |α|² + |β|² = 1.

Os números complexos α e β são as **amplitudes**. Ao medir o qubit na base {|0⟩, |1⟩}, obtém-se 0 com probabilidade |α|² e 1 com probabilidade |β|².

## Dois ângulos bastam

Uma fase global não tem efeito observável, e a normalização elimina mais um grau de liberdade. Sobram dois parâmetros reais, que podem ser escritos como ângulos:

|ψ⟩ = cos(θ/2)|0⟩ + e<sup>iφ</sup> sen(θ/2)|1⟩, com 0 ≤ θ ≤ π e 0 ≤ φ < 2π.

O par (θ, φ) define um ponto na superfície de uma esfera de raio 1 — a **esfera de Bloch**. O polo norte é |0⟩, o polo sul é |1⟩, e os pontos do equador são superposições com pesos iguais que diferem apenas pela fase relativa φ.

## O que a esfera mostra

- **Portas de um qubit são rotações.** Toda operação unitária sobre um qubit corresponde, a menos de fase global, a uma rotação da esfera. A porta X é uma rotação de π em torno do eixo x; a porta de Hadamard leva |0⟩ ao ponto (|0⟩ + |1⟩)/√2 no equador.
- **Estados mistos ficam no interior.** Quando o qubit interage com o ambiente e perde coerência, seu estado passa a ser descrito por uma matriz densidade, e o vetor de Bloch encolhe para dentro da esfera. O centro corresponde ao estado maximamente misto.
- **Pontos antípodas são ortogonais.** Estados diametralmente opostos na esfera são perfeitamente distinguíveis por uma medição.

## O que a esfera não mostra

A representação vale para **um** qubit. Dois qubits já exigem um espaço de dimensão 4, e estados emaranhados não podem ser descritos como um par de pontos em duas esferas separadas. É justamente nesse espaço que cresce exponencialmente — 2ⁿ amplitudes para n qubits — que reside o interesse computacional.
