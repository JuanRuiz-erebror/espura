---
id: ap-01
title: "01 · Geometry of the disphenoid"
status: complete
group: apartados
report: "§4"
defense: apartados/01-geometria-disfenoides
demo: mesh
---

# 01 · Geometry of the disphenoid

> Status: formalized hypothesis (Espura / TUEP). Does not constitute empirical validation.

## The simple idea

Imagine tiling a floor, but in three dimensions: filling an entire room with identical blocks, leaving no cracks and with no two blocks overlapping. The question of this section is very concrete: **which block shape works?** The intuitive answer (the four-faced pyramid with perfectly equal faces) looks like the obvious candidate, but when stacked around an edge it always leaves a small crack. It is like trying to close a fan of five slats when you need a little more.

There is, however, a four-faced block that does fit exactly: the **tetragonal disphenoid**. Its faces are four triangles equal to one another (isosceles, slightly "flattened"), and the angles between faces are exactly what is needed to add up to one full turn around every edge. It is the piece with which Espura proposes to think about Space: a mesh of identical cells glued face to face and edge to edge.

The most important thing for the rest of the path: that mesh is **rigid**. The vertices never move. What changes over time is not the shape of the lattice, but how "tense" or "relaxed" its cells are, like a fixed web of cord along which tremors propagate. Here we only do elementary geometry, which you can check with pencil and paper. Whether nature really uses this lattice at the Planck scale is a **hypothesis**, with no empirical support.

## At a glance

- **Problem:** find a single block that fills Euclidean space with no cracks or overlaps.
- **What does not work:** the regular tetrahedron. Five copies around an edge leave a gap of $\approx 7{,}356^\circ$ (dihedral angle $\arccos(1/3)\approx 70{,}5288^\circ$); six overlap.
- **What works:** the tetragonal disphenoid, with 4 equal isosceles faces and dihedral angles of $90^\circ$ and $60^\circ$ that close $360^\circ$ at every edge.
- **Consequence for TUEP:** Axiom II (a single brick, coupled face-to-face and edge-to-edge) is **geometrically realizable**.
- **Rigid mesh** ($\dot{\mathbf x}_v=0$): all the later dynamics (03–10) is tension (+) / distension (−) on this fixed lattice.
- **Status:** a checkable geometric result; whether nature uses it is a hypothesis.

## Where it sits on the path

This is the **first step** after the axioms. Axioms [I](../axiomas/I-sustancialidad.md) and [II](../axiomas/II-disfenoides.md) say *what* there is (a single substance, Space, divided into identical cells); this section answers *how that cell can be* in a consistent way. There are no forces, particles or light yet: only the board. On tetrahedra in LQG/Regge/CDT versus TUEP’s rigid disphenoid: [Tetrahedra in quantum gravity](tetraedros-gravedad-cuantica.html).

What it prepares: **02** will attach discrete numbers to the size of faces and cells, and **03** will make those cells "play" by tension rules. Without this geometry, the following sections would have nowhere to happen.

Thread of the path: **01 geometry of cells** → 02 quantized area/volume → 03 tension dynamics → 04 light waves → 05 matter knots → 06 master equation $E=\mathcal T c^2$.

## Development

### 1. The ontological problem and its geometric translation

Axiom I (single substantiality) requires Space to be the only substance, with no absolute vacuum; Axiom II asks that, at the scale $\ell_P$, it be divided into **identical cells** coupled with no gaps or overlaps. That ontological aspiration ("a single brick") translates into a precise geometric question:

> Which polyhedron, repeated by isometries, fills $\mathbb{R}^3$ with no gaps or overlaps, using the fewest possible vertices?

The topological minimum in 3D is the **tetrahedron** (3-simplex: 4 vertices, 6 edges, 4 faces). The "obvious" candidate would be the regular tetrahedron. It does not work.

### 2. Why the regular tetrahedron fails (dihedral gap)

Around a common edge, the neighboring cells must add up to exactly $360^\circ$ of dihedral angle. For the regular tetrahedron, the interior dihedral angle $\theta$ is obtained as follows. Take the vertices $v_1=(1,1,1)$, $v_2=(1,-1,-1)$, $v_3=(-1,1,-1)$, $v_4=(-1,-1,1)$ (all edges equal to $2\sqrt2$). The outward normal of the face opposite $v_i$ is $n_i=-v_i/\sqrt3$. Then

$$
n_i\cdot n_j=\frac{v_i\cdot v_j}{3}=-\frac13\quad(i\ne j)
$$

![Rigid-lattice sketch](../../../web/img/illustrations/ax-2.en.svg)

*Didactic geometric support; not a measurement.*

and since the interior dihedral angle is the supplement of the angle between outward normals,

$$
\cos\theta=\frac13\quad\Rightarrow\quad\theta=\arccos\frac13\approx 70{,}528779^\circ .
$$

![Disphenoid dihedral closure](../../../web/img/illustrations/eq-kuhn-close.en.svg)

*The regular tetrahedron leaves a gap; the disphenoid seals 360°.*

With this:

| Number of regular tetrahedra around an edge | Sum of dihedral angles | Result |
|---|---|---|
| 5 | $5\theta\approx 352{,}644^\circ$ | **Gap** of $\approx 7{,}356^\circ$ |
| 6 | $6\theta\approx 423{,}173^\circ$ | **Overlap** of $\approx 63{,}17^\circ$ |

There is no integer $n$ with $n\theta=360^\circ$ (because $\theta/\pi$ is irrational, a classical result; the report relies only on inspecting $n=5,6$). No continuous deformation closes the gap **while preserving regularity**. Hence **Theorem 1** of the report: the regular tetrahedron does not admit a monohedral Euclidean honeycomb.

Two notes of historical and geometric context, which are not part of the TUEP formalism but help place the result:

- Aristotle believed that the regular tetrahedron filled space; this is a classical error, now well known.
- Five tetrahedra around an edge **do close** in positive curvature: this is the case of the polytope $\{3,3,5\}$ (the 600-cell) on the 3-sphere $S^3$. In flat $\mathbb{R}^3$ that closure is impossible. This is consistent with the TUEP mesh being **flat** and needing no geometric curvature to exist: the effective "curvature" appears as a pressure gradient (section 08), not as a deformation of the lattice.

The only way to fill $\mathbb{R}^3$ with regular tetrahedra is to interleave **regular octahedra** (the tetrahedral–octahedral honeycomb, in a 2:1 ratio). That makes **two** cell types, and violates the single-brick desideratum.

### 3. The tetragonal disphenoid as the brick

**Definition 1 (report).** A tetragonal disphenoid is a tetrahedron with 4 congruent isosceles triangular faces. It has two opposite edges of one length and four of another.

To have a verifiable construction (and not depend on a convention), we derive it from the body-centered cubic (BCC) lattice. Let the cube have side $a$, with nodes at $\mathbb{Z}^3 a$ and at the cube centers $\left(\tfrac12,\tfrac12,\tfrac12\right)a$. The tetrahedron

$$
A=(0,0,0),\quad B=(1,0,0),\quad C=\left(\tfrac12,\tfrac12,\tfrac12\right),\quad D=\left(\tfrac12,-\tfrac12,\tfrac12\right)\quad(\text{en unidades de }a)
$$

![Topological knot (baryon number)](../../../web/img/illustrations/eq-knot-B.en.svg)

*Topological integer; mass = tension trapped in the knot.*

consists of an edge of a cube face ($AB$) plus the centers of the two cubes that share that face ($C$, $D$). Its properties are checked with elementary algebra:

| Property | Value (cube side $a$) |
|---|---|
| Opposite edges $AB$ and $CD$ | $a$ each |
| Remaining edges $AC,AD,BC,BD$ | $\dfrac{\sqrt3}{2}\,a$ each |
| Faces (4) | congruent isosceles triangles, sides $a,\ \tfrac{\sqrt3}{2}a,\ \tfrac{\sqrt3}{2}a$ |
| Area of each face | $\dfrac{\sqrt2}{4}\,a^2$ |
| Volume | $V=\dfrac16\cdot a\cdot a\cdot\dfrac a2\cdot\sin 90^\circ=\dfrac{a^3}{12}$ |
| Dihedral angles at $AB$ and $CD$ | $90^\circ$ |
| Dihedral angles at $AC,AD,BC,BD$ | $60^\circ$ |

The long : short length ratio is $2:\sqrt3$; normalizing ($\times 2$) gives the form "edges $2,2,\sqrt3,\sqrt3,\sqrt3,\sqrt3$" which the report calls "of edges $\sqrt3,\sqrt3,2$". The dihedral angles $90^\circ$ and $60^\circ$ are exactly the ones the report cites as "compatible".

> **Consistency caveat with the report.** Report §4.2 also writes an $a:a:b$ parametrization with $b=a\sqrt2$, the "Kuhn form". The BCC construction above is the one we have verified here step by step; the exact equivalence between the two parametrizations (and the choice of the **canonical internal metric** for the numerics) remains open work, already flagged in the defense memo.

### 4. Tessellation: edge closure and face adjacency

The BCC lattice is triangulated (Delaunay triangulation) into tetrahedra that are **all congruent** to the one above: the tetragonal disphenoid honeycomb. Closure is checked by edge type:

| Edge type | Length | Dihedral angle of each cell | Cells around the edge | Sum |
|---|---|---|---|---|
| Cube edges ($AB$-type) | $a$ | $90^\circ$ | 4 | $4\cdot 90^\circ=360^\circ$ |
| Vertex–center edges ($AC$-type) | $\tfrac{\sqrt3}{2}a$ | $60^\circ$ | 6 | $6\cdot 60^\circ=360^\circ$ |

That is, **all** edges close exactly. Since each cube of side $a$ contains 12 cells per unit volume ($12\times a^3/12=a^3$), the packing is 100%: no residual volume is left.

Each interior triangular face is shared by **exactly two** cells, and each cell has **4 neighbors, one per face**, which is what the coupling in Eq. 5 (section 03) uses. Each edge is shared by 4 or 6 cells: hence the edge-to-edge coupling.

**Theorem 2 (report).** There exist Euclidean honeycombs made exclusively of congruent tetrahedra (disphenoids); the tetragonal disphenoid honeycomb is the known isohedral one. Therefore, Axiom II is geometrically realizable. (The report takes the isohedral uniqueness from the honeycomb literature; we do not prove it here.)

Two clarifications to avoid overclaiming:

- The **tetragonal disphenoid honeycomb** is not the same as the Kuhn partition of a cube into 6 orthoschemes (§4.3 of the report). The Kuhn partition is an **auxiliary computational scaffold**: its 6 pieces are congruent to one another, but they are not disphenoids with congruent faces.
- Each face is isosceles, not equilateral, so two neighboring cells couple through a face with **a specific orientation** (not any face with any face in any orientation). What is true is that the 4 faces of a cell are congruent.

### 5. What this implies for TUEP physics

- **Minimality.** It is a 3-simplex: the minimum for a 3D volume.
- **Monohedrality / isohedrality.** A single cell type; congruent faces.
- **Rigidity.** The geometry is fixed: $\dot{\mathbf{x}}_v=0$ for every vertex $v$. There is no stretching or contraction of the mesh.
- **Tension channel without void.** Each interior face is an interface shared by two cells: tension passes from cell to cell without crossing a void. The "fields" do not sit on the mesh as foreign things: they are **patterns of tension (+) / distension (−)** of the substance itself.
- **Six edges, four faces per cell.** They provide the scheme of variables (fluxes $\mathcal{T}_{ij}$ per face; edge modes) used by the dynamics.

### 6. Conceptual visualization

```
Regular tetrahedron          Tetragonal disphenoid
around an edge:              around an edge:

  5 × 70.53° = 352.64°         4 × 90° = 360°  (AB-type edges)
  gap 7.36°  ✗                 6 × 60° = 360°  (AC-type edges)
                               exact closure  ✓
```

The site's `mesh` demo (`web/simulations/js/fieldMesh.js`) shows the rigid mesh and the face/edge activity; it does **not** deform vertices.

## Formulas

Dihedral angle of the regular tetrahedron and the gap of five cells:

$$
\theta=\arccos\frac13\approx 70{,}528779^\circ,\qquad
\Delta=360^\circ-5\theta\approx 7{,}356^\circ
$$

![Disphenoid dihedral closure](../../../web/img/illustrations/eq-kuhn-close.en.svg)

*The regular tetrahedron leaves a gap; the disphenoid seals 360°.*

Closure in the tetragonal disphenoid (edges of both types):

$$
4\cdot 90^\circ=360^\circ,\qquad 6\cdot 60^\circ=360^\circ
$$

![Disphenoid dihedral closure](../../../web/img/illustrations/eq-kuhn-close.en.svg)

*The regular tetrahedron leaves a gap; the disphenoid seals 360°.*

Brick data (cube edge $a$):

$$
V_{\text{cel}}=\frac{a^{3}}{12},\qquad
A_{\text{cara}}=\frac{\sqrt2}{4}\,a^{2},\qquad
\text{aristas}:\ a,a,\tfrac{\sqrt3}{2}a\ (\times4)
$$

![Elementary volume V₀](../../../web/img/illustrations/eq-volume-V0.en.svg)

*Planck scale; schematic LQG / disphenoid form.*

Generating lattice cited by the report (Eq. 2; its relation to the BCC construction verified above must be unified when the canonical metric is fixed):

$$
\Lambda=\left\{(x,y,z)\in\mathbb{Z}^{3}\;:\; x+y+z\equiv 0\pmod 2\right\}
$$

![BCC / Λ generator lattice](../../../web/img/illustrations/eq-bcc.en.svg)

*Fixed nodes; cells are disphenoids between them.*

With $a=\ell_P$, $V_0=\ell_P^{3}/12$, consistent with section 02.

## Figure

Figures are paired with each formula block above; the `mesh` demo is the interactive version.


## Contrast with accepted physics

| Line | Honest relation |
|---|---|
| Honeycomb geometry (Coxeter, tessellation tables) | The geometric result is **mathematical consensus**: the regular tetrahedron does not tile $\mathbb{R}^3$; tessellations by disphenoids exist. Here it is used, not disputed. |
| Tetrahedral–octahedral honeycomb | Contrast: it fills space, but with **two** pieces; it does not satisfy the single-brick requirement. |
| BCC lattice / Delaunay | A classical crystallography tool; here it provides a verifiable construction of the brick. |
| Causal dynamical triangulations (CDT), spin foams | Context of "space as simplices"; they differ in that there the geometry is dynamical and in TUEP it is **rigid**. Affinity of motive, not equivalence. |
| Particle physics / relativity | Nothing is deduced from them in this section. That the lattice is physical at the Planck scale is a TUEP hypothesis. |

## Falsifiability and risks

- **Internal geometric consistency.** The section falls if an error is found in the dihedral closure or in the congruence of faces (an elementary check, open to review).
- **Main physical risk — isotropy.** A fixed lattice has **privileged directions**. This puts pressure on F1 (modern Michelson–Morley), F2 (GRB dispersion) and F6 (unidirectionality of $c$) of report §14. TUEP must explain how the lattice hides its anisotropy at low energy; this is a pending differential goal, not an established fact.
- **F3 (Holometer / holographic noise).** A simple 3D pixelation at the Planck scale is constrained by experiments; simple models are already excluded according to report §14.
- **Open work.** Fix the canonical internal metric of the disphenoid for the numerics; reconcile the parametrizations of §4.2; justify or refine the isohedral uniqueness.
- **We do not claim** that nature is actually tessellated this way; we claim that the hypothesis is **geometrically possible**.

## References

- Scientific report v3, §3 (Axiom II) and §4 (Theorems 1–2, Definition 1, Eq. 2, Figure 1): `reports/scientific/Informe_Cientifico_Completo_TUEP_SpaXium_v3.md`.
- Defense memo: [`studies/defense/apartados/01-geometria-disfenoides/memoria.md`](../../../studies/defense/apartados/01-geometria-disfenoides/memoria.md).
- Related entries: [Axiom II · Rigid disphenoids](../axiomas/II-disfenoides.md); [02 · Quantization of area and volume](02-cuantizacion-area-volumen.md); [03 · Tension dynamics](03-dinamica-tension.md).
- Honeycomb literature (contrast, not a primary source for TUEP): H. S. M. Coxeter, *Regular Polytopes*; tables of uniform tessellations and their duals (the tetragonal disphenoid honeycomb is the dual of the bitruncated cubic honeycomb).
