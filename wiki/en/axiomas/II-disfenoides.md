---
id: ax-II
title: "Axiom II · Rigid Disphenoids"
status: complete
group: axiomas
report: "§3–4"
demo: mesh
---

# Axiom II · Rigid Disphenoids

> Status: formalized hypothesis (Espura / TUEP). Does not constitute empirical validation. The **geometric** realizability of the tessellation is demonstrated; its **physical** viability is not.

## The simple idea

If Space is a single substance, does it have a "grain"? Think of a wall of identical bricks: from afar it is a smooth surface, up close you see the pieces. TUEP proposes that, at a tiny scale (the Planck scale), Space is made of **identical** pieces called **disphenoids**: small blocks with four triangular faces that fit face to face and edge to edge, filling all of space.

The most important point is that **the pieces neither move nor deform**. The mesh is like a wall whose bricks are welded in place. What changes is how "tight" or "relaxed" the faces and edges are. It is like the wave that a crowd makes in a stadium: nobody leaves their seat to travel, and yet the wave runs around the whole stand.

This separates two things: the **support**, which is fixed, and the **content**, which is the tension that keeps changing on it. Almost everything that follows (light, matter, gravity) is a story about how that tension is distributed.

## At a glance

- Space is made of **identical pieces** (disphenoids) that fit together.
- The pieces are **fixed**: the mesh does not stretch or move.
- What changes is the **tension** (tighter, more relaxed) on faces and edges.
- It answers "what bricks is Space built from?".
- It is demonstrated that these pieces **fit geometrically**; that nature actually works this way is not demonstrated.

## Where it sits on the path

From Axiom I you already know that everything is Space. This axiom adds the **structure**: Space is made of rigid, identical cells. What follows (Axioms III and IV) explains how that mesh changes without needing a geometric "time". Remember the thread: **Space → cells → tension only → light, matter and gravity**; here we are at the "cells" step.

## Statement

At the Planck scale, Space is partitioned into identical cells shaped as tetragonal disphenoids, coupled face to face and edge to edge. The vertices are geometrically fixed: there is no stretching or contraction of the mesh.

**Formulation** (report v3, §3). Rigid monohedral tessellation of \(\mathcal{E}^3\) by tetragonal disphenoids of scale \(l_P\simeq1{,}616\times10^{-35}\,\mathrm{m}\), with

$$
\dot{\mathbf{x}}_v = 0\quad\forall\,\text{vértice } v.
$$

![Rigid mesh: fixed vertices](../../../web/img/illustrations/ax-2.en.svg)

*Dynamics only in face/edge tension and distension.*

## Development

### First, in plain words

Three ideas to keep before any geometry:

- **Identical pieces that fit together:** a single type of brick, repeated, filling everything.
- **Fixed mesh:** the vertices do not move; this is the golden rule of the project's simulations.
- **Tension on the mesh:** what "happens" in the universe is the change of tension on faces and edges, not the movement of the pieces.

The `mesh` demo in the simulation console shows exactly this. The angles and the honeycomb vocabulary appear further down; on a first read you can skip them.

### The argument, step by step

Axiom I says that Space is the only substance. To speak of tensions, volumes and propagation at the minimal scale, a **structure** is needed: a set of identical elementary pieces that couple to one another. TUEP chooses the **tetragonal disphenoid**: a polyhedron with 4 vertices, 6 edges and 4 congruent triangular faces. It is the minimal 3-simplex (the smallest number of vertices and faces that encloses a volume).

Two central ideas:

1. **Closed tessellation.** Every interior face belongs to exactly two cells; tension passes from one cell to the other through the shared face. It never crosses "nothing".
2. **Rigidity.** The mesh neither stretches nor compresses. The dynamics is a **tension field on a fixed mesh**: a wave is a cascade of (+)↔(−) activation of faces and edges, not a displacement of vertices. The "shear" of Axiom VI is an anisotropic tension pattern on fixed geometry.

### Why not a regular tetrahedron

A regular tetrahedron has dihedral angle

$$
\theta=\arccos\!\left(\tfrac13\right)\approx70{,}528779^\circ .
$$

![Disphenoid dihedral closure](../../../web/img/illustrations/eq-kuhn-close.en.svg)

*The regular tetrahedron leaves a gap; the disphenoid seals 360°.*

Five fit around an edge: \(5\theta\approx352{,}6439^\circ\neq360^\circ\), with deficit \(\Delta=360^\circ-5\theta\approx7{,}356^\circ\); six is too many. Therefore **no monohedral Euclidean honeycomb of regular tetrahedra exists** (Theorem 1 of the report). The tetrahedral–octahedral honeycomb does fill space, but it requires two distinct pieces (2:1 ratio) and violates the single-brick condition.

### The tetragonal disphenoid as the brick

According to the report (Definition 1 and §4.2), the tetragonal disphenoid admits a realization with edges in proportion

$$
a:a:b,\qquad b=a\sqrt{2}\quad(\text{forma de Kuhn}),
$$

![Rigid-lattice sketch](../../../web/img/illustrations/ax-2.en.svg)

*Didactic geometric support; not a measurement.*

and the tetragonal-disphenoid honeycomb is the only isohedral honeycomb of congruent tetrahedra. It satisfies the properties the axiom demands:

- **Topological minimality:** 3-simplex.
- **Monohedrality:** a single cell type.
- **Isohedrality:** congruent faces; any face couples with any neighbouring face.
- **Full coverage:** the union of cells is \(\mathbb{R}^3\).
- **Dihedral closure:** combinations of \(60^\circ\) and \(90^\circ\) angles close exactly \(360^\circ\) around edges.

### Operational construction

One concrete realization (§4.3): each auxiliary cubic cell of edge \(l_P\) is decomposed into 6 Kuhn tetrahedra (orthoschemes). Alternatively, the honeycomb is generated from the lattice

$$
\Lambda=\bigl\{(x,y,z)\in\mathbb{Z}^3:\; x+y+z\equiv0\pmod 2\bigr\},
$$

![BCC / Λ generator lattice](../../../web/img/illustrations/eq-bcc.en.svg)

*Fixed nodes; cells are disphenoids between them.*

with cells centred at points of \(\Lambda\) and vertices on the appropriate dual lattice. In both cases every interior face is shared by exactly two cells.

**Theorem 2 (report §4.3).** There exist Euclidean honeycombs formed exclusively of congruent disphenoids; the one made of tetragonal disphenoids is the only isohedral one. Hence Axiom II is **geometrically realizable**.

### Associated quantization

Each face \(f\) carries a quantum number \(j_f\) and the cell contributes a discrete volume. TUEP borrows the spectral structure of LQG as an **operational analogy** (it does not ontologically identify its lattice with LQG): see §5 of the report and the formulas section. The interior of the disphenoid does **not** contain another substance: it is Space in a state of tension. With \(j_f=0\) on all faces there is no locally excited extension: the disphenoid is the quantum of volume, not a hollow box.

### Fit within the system

| Rests on | Serves for |
|-------------|------------|
| Axiom I (single substance) | Tension dynamics (IV), \(c\) (V), tensor \(\sigma_{ij}\) (VI), simulations |
| 3D geometry | All thematic sections |

In the project's simulations the mesh is always rigid and the field lives as a state on it; at atomic scale the cells may be hidden visually, but the field remains on the fixed lattice.

## Formulas

Quantized area of a face (LQG analogy, Eq. 3 of the report):

$$
A(j)=8\pi\gamma\,l_P^{2}\sqrt{j(j+1)},\qquad j\in\{0,\tfrac12,1,\tfrac32,\dots\}
$$

![A(j) spectrum (data)](../../../web/img/illustrations/eq-area-j.en.svg)

*Bars with γ=0.2375; A_min at j=1/2.*

with \(\gamma\) of Barbero–Immirzi type, a free constant to be fixed empirically. Minimum quantum (\(j=\tfrac12\)): \(A_{\min}\sim5\times10^{-70}\,\mathrm{m}^2\).

Volume (schematic LQG-type form, Eq. 4):

$$
V=l_P^{3}\,\frac{\sqrt2}{3}\sqrt{\bigl|\epsilon_{ijk}\,\hat J_1^{\,i}\hat J_2^{\,j}\hat J_3^{\,k}\bigr|},\qquad V_0\sim\frac{1}{12}\,l_P^{3},
$$

![CHSH inequality](../../../web/img/illustrations/eq-bell-CHSH.en.svg)

*Planck scale; schematic LQG / disphenoid form.*

where the exact normalization of \(V_0\) depends on the internal metric of the chosen disphenoid.

Generating lattice (Eq. 2): \(\Lambda=\{(x,y,z)\in\mathbb{Z}^3:x+y+z\equiv0\ (\mathrm{mod}\ 2)\}\).

Rigidity: \(\dot{\mathbf{x}}_v=0\). The dynamics is described with \(\psi_i(\tau)\), \(\mathcal{T}_{ij}(\tau)\), \(U_i(\tau)\) defined on cells and faces of the fixed mesh (Axiom IV).

## Figure

![Disfenoides acoplados cara–cara; la malla es rígida y solo cambia la tensión](../../../web/img/illustrations/ax-2.svg)

*Didactic sketch. The `mesh` demo in the simulation console shows the rigid mesh with a field on it.*


## Contrast with accepted physics

| Line | Honest relationship |
|-------|------------------|
| Tetrahedral–octahedral honeycomb | Fills space, but uses two pieces: it fails monohedrality. |
| Honeycomb of regular tetrahedra | Does not exist (dihedral deficit \(\approx7{,}356^\circ\)). |
| LQG (spin networks, quantized area and volume) | It also quantizes geometry; the ontology is different (here the mesh is rigid and the dynamics is tension on it). \(A(j)\), \(V\) are borrowed. |
| Causal dynamical triangulations (CDT) | Related simplicial discretization; here 3D + a counter \(\tau\), with a fixed mesh. |
| General Relativity / QFT | Continuous spacetime; no fixed lattice exists in the consensus. A fixed lattice is the main source of risk of observable anisotropy. |

## Falsifiability and risks

- **Geometric realizability:** yes (Theorem 2). It is not the weak point.
- **Physical viability:** depends on F1 (isotropy of \(c\)), F3 (Holometer / holographic noise: no simple detectable pixelation) and F6 (possible rest frame of the lattice). A fixed lattice may introduce privileged directions.
- **Open work:**
  - Fix the exact disphenoid variant for numerical calculations.
  - Demonstrate effective isotropy of light on that lattice, and quantify the residual anisotropy.
  - Fix \(\gamma\) and the normalization of \(V_0\).
- **Failure:** if it is shown that no dynamics on this lattice can reproduce the observed isotropy without fine-tuning, the axiom loses physical value and remains a pedagogical analogy.

## References

- Espura / TUEP scientific report v3, §3 (Axiom II), §4 (geometric proof; Theorems 1–2; Eq. 2), §5 (Eq. 3–4), §14.
- Technical memorandum: `studies/defense/axiomas/II-disfenoides/memoria.md`.
- Honeycomb literature: tetragonal disphenoid honeycomb (isohedral); Sommerville / Hill; Kuhn tetrahedra (orthoschemes).
- LQG: area and volume operators (references in Appendix E of the report).
