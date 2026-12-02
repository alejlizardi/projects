/* The papers on the last step of the Perry walkthrough. Order matters: it is the order of the boxes and of the folder.
   shown: true  -> one of the boxes (keep it at eight: four by two).
   shown: false -> listed in the "Other results" folder under the boxes.
   To move a paper between the two, change `shown` and nothing else.
   pic:   the picture papers/<pic>.jpg, cut from the PDF by tools/build_paper_tops.py.
   href:  where a click leads. null = nothing public to link to yet.
   lean:  true = the result is checked in Lean 4 (green outline).
   All texts are first drafts (2026-12-01), written from PROFILE_FACTS.md and from the write-up agents' reports.
   The six December drafts were written and checked by AI agents only; their small line says so. Keep it true. */
(function () {
  var GH = "https://github.com/alejlizardi/", PP = GH + "Periapsis_papers/blob/main/";
  // The status line of the six December drafts, in the boxes and in the folder (Alejandro, 2026-12-01: without "I have
  // not read it line by line yet"). The papers themselves still say that in their Note on methodology.
  var DRAFT = "Draft, December 2026. Written and checked by AI agents.";
  window.PAPERS = [
    { pic: "rhomin-log", shown: true, lean: true, href: GH + "union-two-hamiltonian-paths-log-n/blob/main/paper/rhomin_log.pdf",
      title: "<i>&rho;</i><sub>min</sub>(<i>n</i>) grows like log <i>n</i>",
      head: "Two Hamiltonian paths, one blue and one red, always contain an alternating path on about log <i>n</i> vertices, and sometimes none longer. It refutes my own &radic;<i>n</i> conjecture.",
      small: "Checked in Lean&nbsp;4. Opens the draft paper; the Lean proof is in the same repository." },
    { pic: "ck-running-time", shown: true, lean: true, href: GH + "ck-bootstrap-running-time/blob/main/paper/ck_running_time.pdf",
      title: "Running time of the <i>C<sub>k</sub></i>-bootstrap process",
      head: "The exact maximum running time for every odd <i>k</i> &ge; 5 and every <i>n</i>. It was known before only for large <i>n</i>.",
      small: "Checked in Lean&nbsp;4. Opens the paper; the Lean proof is in the same repository." },
    { pic: "sqrt-n", shown: true, lean: true, href: GH + "union-two-hamiltonian-paths/blob/main/paper/union_two_hamiltonian_paths.pdf",
      title: "<i>&rho;</i><sub>min</sub>(<i>n</i>) is at most 8&radic;<i>n</i> + 20",
      head: "A construction of two Hamiltonian paths whose longest alternating path has only about &radic;<i>n</i> vertices. This paper asked the question the log <i>n</i> result answers.",
      small: "Main theorem checked in Lean&nbsp;4. Opens the paper." },
    { pic: "c5-running-time", shown: true, lean: false, href: GH + "c5-bootstrap-running-time/blob/main/note/c5_running_time.pdf",
      title: "Running time of the <i>C</i><sub>5</sub>-bootstrap process",
      head: "The exact maximum running time for every <i>n</i>: max(3, &lceil;log<sub>4</sub>(<i>n</i> + 7)&rceil;). The first version of the <i>C<sub>k</sub></i> result, with a finite computer check.",
      small: "Opens the paper." },
    { pic: "quasigroups-14-18", shown: true, lean: false, href: PP + "quasigroup-core-14-18/quasigroup_core_14_18.pdf",
      title: "Quasigroups of orders 14 and 18",
      head: "Explicit recursively differentiable quasigroups of orders 14 and 18: the last two open cases of a conjecture from 1998.",
      small: "Opens the paper. A short script checks both tables." },
    { pic: "hexagonal-hardin", shown: true, lean: false, href: PP + "hexagonal-hardin-family/hexagonal_hardin_family.pdf",
      title: "Kauers&ndash;Koutschan, Conjecture 12",
      head: "Closed forms for the hexagonal Hardin arrays, three integer sequences in the OEIS. The OEIS entries now link this proof.",
      small: "Opens the paper." },
    { pic: "a269021", shown: false, lean: false, href: PP + "a269021-kk-conjecture-17/a269021_conjecture17.pdf",
      title: "Kauers&ndash;Koutschan, Conjecture 17",
      head: "A proof of the conjectured recurrence for the number of permutations of [2<i>n</i>] with an increasing subsequence of length <i>n</i>.",
      small: "Opens the paper." },
    { pic: "a181280", shown: false, lean: false, href: PP + "a181280-binary-matrix-gram/a181280_binary_matrix_gram.pdf",
      title: "Kauers&ndash;Koutschan, Conjecture 20",
      head: "A proof of the conjectured closed form for a count of 4 &times; <i>n</i> binary matrices, by a transfer matrix with 1,242 states.",
      small: "Opens the paper." },

    { pic: "gamma-sep", shown: true, lean: false, href: "papers/drafts/gamma_symmetric_edge_polytopes.pdf",
      title: "&gamma;-coefficients of symmetric edge polytopes",
      head: "For graphs of girth at least 2<i>k</i> + 1 the first <i>k</i> &gamma;-coefficients have closed forms and are nonnegative; &gamma;<sub>3</sub> &ge; 0 at girth at least 5.",
      small: DRAFT },
    { pic: "box-polynomial", shown: true, lean: false, href: "papers/drafts/box_polynomial_unimodality.pdf",
      title: "Unimodal box polynomials in dimensions 3 and 4",
      head: "Box polynomials of one-row Hermite normal form simplices are unimodal in dimensions three and four, which answers a published question in those dimensions.",
      small: DRAFT },
    { pic: "covering-radius", shown: false, lean: false, href: "papers/drafts/covering_radius_collinear.pdf",
      title: "Covering radius, the collinear case",
      head: "A lattice 3-polytope whose <i>k</i> interior lattice points lie on a line has covering radius at most 1 + 1/(<i>k</i> + 1): one case of a conjecture of Codenotti, Santos and Schymura.",
      small: DRAFT },
    { pic: "prisms", shown: false, lean: false, href: "papers/drafts/unimodular_prisms_parallelotopes.pdf",
      title: "Unimodular triangulations of sheared prisms",
      head: "Exactly which sheared lattice prisms have a unimodular triangulation, and unimodular covers for every lattice parallelotope of determinant at most 2.",
      small: DRAFT },
    { pic: "theta-bootstrap", shown: false, lean: false, href: "papers/drafts/theta_graph_bootstrap.pdf",
      title: "Bootstrap percolation for theta graphs",
      head: "The &theta;(2,2,<i>c</i>)-bootstrap process has linear maximum running time for every odd <i>c</i>. A preprint by another author from November 2026 claims a more general result.",
      small: DRAFT },
    { pic: "heptomino", shown: false, lean: false, href: "papers/drafts/heptomino_balanced_square.pdf",
      title: "A heptomino with no balanced square",
      head: "One heptomino admits no row- and column-balanced square of any size. The page that posed the problem now credits a proof by someone else.",
      small: DRAFT }
  ];
})();
