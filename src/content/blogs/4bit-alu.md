---
title: Designing 4-bit ALU in Logisim
date: 2026-11-20
description: Here's how I designed a 4-bit ALU in Logisim with Overflow and Zero flag
tags:
  - Digital Electronics
---

# Designing 4-bit ALU in Logisim

This was initially my assignment for the Digital Electronics course, but I found it fun and decided to document it. Before I begin, I would like to thank [this site](https://wiredwhite.com/logisim-4bit-alu-design/) for inspiration.

The Arithmetic Logic Unit (ALU) is an integral part of a Central Processing Unit (CPU) that can perform certain mathematical and boolean operations. The design of an ALU is crucial for the overall performance of a computer system. Basic arithmetic operations include addition, subtraction, multiplication, and division, while logical operations include AND, OR, NOT, XOR, etc.

## Interface Specifications

### Inputs

| Signal | Description |
| :--- | :--- |
| **Operand A (A[3:0])** | 4-bit primary data input bus ($A_3, A_2, A_1, A_0$) |
| **Operand B (B[3:0])** | 4-bit secondary data input bus ($B_3, B_2, B_1, B_0$) |
| **Operation Select (S[2:0])** | 3-bit control input to select one of the 8 distinct ALU functions |

### Outputs

| Signal | Description |
| :--- | :--- |
| **Result (Result[3:0])** | 4-bit bus representing the computed output |
| **Zero Flag (ZF)** | 1-bit status flag; asserts HIGH (*1*) if and only if all bits of Result[3:0] are zero (*0000*) |
| **Overflow / Carry Out** | 1-bit status flag; asserts HIGH (*1*) if active arithmetic stage produces a carry-out ($C_{out}$) |

## Circuit & Architectural Specifications
* Arithmetic Block
  - **Increment**: Implemented using a 4-bit adder with operand A and a hardwired constant value 0001.
  - **Addition**: Implemented using a 4-bit adder summing operands A and B.
  - **Decrement**: Implemented using a 4-bit adder summing operand A with two's complement representation of −1 (1111).
  - **Subtraction**: Implemented by taking the bitwise inverted operand B (~B), adding 1 via two's complement configuration, and adding to A (A + ~B + 1).
  - **Arithmetic Carry Routing** The carry-out pins (Cout) of all four arithmetic adders must be aggregated through a 8-to-1 multiplexer to feed the master Overflow indicator

* Logic Block
  - **Bitwise NOT**: Array of four parallel NOT gates acting on bits $A_3, A_2, A_1, A_0$.
  - **Bitwise OR**: Array of four parallel 2-input OR gates computing $A_i$ OR $B_i$.
  - **Bitwise AND**: Array of four parallel 2-input AND gates computing $A_i$ AND $B_i$.
  - **Bitwise XOR**: Array of four parallel 2-input XOR gates computing $A_i$ XOR $B_i$.

* Multiplexing & Output Selection
  - All 8 computed 4-bit results must run in parallel and terminate at the inputs of a single 8:1 4-bit bus multiplexer controlled by S.

* Status Flag Generation
  - **Zero Flag (ZF)**: Must be extracted directly from the 4-bit Result bus using a 4-input NOR gate so that: $ZF$ = $~(Result_3 + Result_2 + Result_1 + Result_0)$
  - **Overflow Flag (OF)**: Asserts HIGH (1) during signed arithmetic operations when the result exceeds the maximum range expressible by a 4-bit two's complement integer.

## Selection Code Mapping

| $S_2$ | $S_1$ | $S_0$ | Selected Pin | Operation |
| :---: | :---: | :---: | :---: | :---: |
| 0 | 0 | 0 | Pin 0 | Increment |
| 0 | 0 | 1 | Pin 1 | Addition |
| 0 | 1 | 0 | Pin 2 | Decrement |
| 0 | 1 | 1 | Pin 3 | Subtraction |
| 1 | 0 | 0 | Pin 4 | Bitwise NOT |
| 1 | 0 | 1 | Pin 5 | Bitwise OR |
| 1 | 1 | 0 | Pin 6 | Bitwise AND |
| 1 | 1 | 1 | Pin 7 | Bitwise XOR |

## Logic Design for Operations

### 1. Increment ($S_2S_1S_0 = 000$)
Input A is fed to the adder’s A input and B is set to 0001 (constant 1). $C_{in} = 0$.

Result: $S = A + 1$

### 2. Addition ($S_2S_1S_0 = 001$)
A and B go directly to the adder. $C_{in} = 0$.

Result: $S = A + B$

### 3. Decrement ($S_2S_1S_0 = 010$)
B input = 1111 (−1), $C_{in} = 0$.

Result: $S = A − 1$ which is A + (−1) in two’s complement.

### 4. Subtraction $(S_2S_1S_0 = 011$)
B is passed through XOR gates (controlled by $S_0$ or subtract signal) to invert, and $C_{in}$ = 1. In our design, when subtraction is selected, we enable B’s bitwise NOT and set $C_{in}$ = 1.

Result: $S = A − B = A + (~B + 1)$

### 5. NOT ($S_2S_1S_0$ = 100$)
Each bit of A is inverted by a NOT gate.

NOT: $S$ = bitwise $~A$ (B is ignored)

### 6. OR ($S_2S_1S_0 = 101$)
For two 4-bit numbers $A = a_3a_2a_1a_0$ and $B = b_3b_2b_1b_0$ (where $a_3$, $b_3$ are most significant bits), the result $Y = y_3y_2y_1y_0$ is given by: $y_i$ = ($a_i$ OR $b_i$) for $i$ = [0:3].

Each bit of the OR operation is implemented using a single OR gate. For 4 bits, four OR gates operate in parallel. The selection code S2=1, S1=0, S0=1 enables a 4-bit multiplexer that chooses the output of the OR gate array instead of the adder output. This multiplexer is controlled by the 3-bit selection code decoded into eight separate enable lines.

### 7. AND ($S_2S_1S_0 = 110$)
The AND operation is implemented similar to that of the OR operation yi = (ai AND bi) for i = [0:3].

Result: $Y$ = $A$ & $B$ (bitwise AND)

### 8. XOR ($S_2S_1S_0 = 111$)
The XOR operation is implemented similar to that of the OR operation
$y_i$ = ($a_i$ XOR $b_i$) for $i$ = [0:3].

Result: $Y$ = $A$ ^ $B$ (bitwise XOR)

## Circuit Diagram in Logisim

![Circuit Diagram in Logisim](/blogs/4bit-alu/circ-full.png)

## Explanation

### 1. Increment (S[2:0] = 000)

Selecting code S[2:0] = 000 with inputs A = 1010 (10) and B = 0011 (3) increments operand A by 1 (1010 + 0001), producing Result = 1011. Both the Zero Flag (ZF = 0) and Overflow Flag (OF = 0) remain de-asserted.

### 2. Addition (S[2:0] = 001)

Selecting code S[2:0] = 001 adds operands A = 1010 (-6 in 2's complement / 10 unsigned) and B = 0011 (3), yielding Result = 1101. No overflow occurs (OF = 0) and the output is non-zero (ZF = 0).

### 3. Decrement (S[2:0] = 010)

Selecting code S[2:0] = 010 with inputs A = 1010 and B = 0011 subtracts 1 from operand A
(1010 + 1111), producing Result = 1001. An overflow occurs (OF = 1) due to an unexpected sign change in signed interpretation, while ZF = 0.

### 4. Subtraction (S[2:0] = 011)
Selecting code S[2:0] = 011 subtracts B = 0011 from A = 1010 (1010 − 0011 = 1010 + 1100 + 1), resulting in Result = 0111. The operation executes with OF = 0 and ZF = 0.

### 5. Bitwise NOT (S[2:0] = 100)

Selecting code S[2:0] = 100 with inputs A = 1010 and B = 0011 performs a bitwise complement
on operand A (~1010), producing Result = 0101. Logical operations do not trigger overflow (OF = 0) and ZF = 0.

### 6. Bitwise OR (S[2:0] = 101)

Selecting code S[2:0] = 101 computes the bitwise OR between A = 1010 and B = 0011 (1010 |
0011), resulting in Result = 1011. OF is 0 and ZF = 0.

### 7. Bitwise AND (S[2:0] = 110)

Selecting code S[2:0] = 110 performs a bitwise AND between A = 1010 and B = 0101 (1010 &
0101), producing Result = 0000. Because all result bits are zero, the Zero Flag asserts HIGH (ZF = 1), while OF is 0 (OF = 0).

### 8. Bitwise XOR (S[2:0] = 111)

Selecting code S[2:0] = 111 performs a bitwise XOR between A = 1010 and B = 0111 (1010 ^
0111), yielding Result = 1101. OF is 0 (OF = 0) and ZF = 0.