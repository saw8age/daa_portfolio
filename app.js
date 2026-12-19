const topics = [
  {
    id: "master-theorem", number: "01", name: "Master Theorem", group: "Analysis toolkit",
    short: "A fast way to solve divide-and-conquer recurrences and describe asymptotic growth.",
    intro: "The Master Theorem connects the size of recursive subproblems to the non-recursive work done at each level. It is a reusable analysis tool for divide-and-conquer algorithms.",
    concept: "For T(n) = aT(n/b) + f(n), with a ≥ 1 and b > 1, compare f(n) with n^(log_b a). The value n^(log_b a) represents the work contributed by leaves of the recursion tree. The theorem has three standard cases, subject to regularity conditions.",
    examples: [
      ["Merge sort", "T(n) = 2T(n/2) + n. Here n^(log₂2) = n, so f(n) matches the benchmark: Case 2 gives Θ(n log n)."],
      ["Binary search", "T(n) = T(n/2) + 1. The benchmark is n⁰ = 1, so Case 2 gives Θ(log n)."],
      ["Strassen recurrence", "T(n) = 7T(n/2) + n². The benchmark is n^(log₂7) ≈ n^2.807; n² is polynomially smaller, so Case 1 gives Θ(n^(log₂7))."]
    ],
    pseudo: "benchmark ← n^(log_b a)\nif f(n) is polynomially smaller than benchmark:\n    T(n) = Θ(benchmark)                         // Case 1\nelse if f(n) matches benchmark within log factors:\n    T(n) = Θ(benchmark · log^(k+1) n)            // Case 2\nelse if f(n) is polynomially larger and regular:\n    T(n) = Θ(f(n))                               // Case 3",
    complexity: ["Case 1: f(n) = O(n^(log_b a − ε)) ⇒ Θ(n^(log_b a)).", "Case 2: f(n) = Θ(n^(log_b a) log^k n) ⇒ Θ(n^(log_b a) log^(k+1) n).", "Case 3: f(n) = Ω(n^(log_b a + ε)) with the regularity condition ⇒ Θ(f(n))."],
    applications: ["Analyzing merge sort, binary search, quick divide-and-conquer recurrences, and Strassen multiplication.", "Comparing algorithm designs by their asymptotic growth before implementation.", "The theorem does not directly cover every recurrence (for example, uneven subproblem sizes or non-polynomial gaps); use a recursion tree or Akra–Bazzi when its conditions fail."],
    calc: true
  },
  {
    id: "strassen", number: "02", name: "Strassen’s Matrix Multiplication", group: "Classic design paradigms",
    short: "Reduce recursive matrix multiplication from eight subproducts to seven.",
    intro: "Conventional multiplication of two n × n matrices takes Θ(n³) scalar multiplications. Strassen’s divide-and-conquer method trades extra additions and subtractions for one fewer recursive product at every level.",
    concept: "Partition A and B into four n/2 × n/2 blocks. Compute seven products M₁…M₇ using carefully chosen sums and differences, then combine them into C₁₁, C₁₂, C₂₁, C₂₂. This gives T(n) = 7T(n/2) + Θ(n²), or Θ(n^(log₂7)) ≈ Θ(n^2.807). In practice, a classical-multiplication cutoff is used because additions, memory, and constants matter.",
    examples: [
      ["A 2 × 2 example", "A = [[1, 2], [3, 4]], B = [[5, 6], [7, 8]]. The product is [[19, 22], [43, 50]]. Strassen’s formulas produce the same four output entries from seven block products."],
      ["Odd dimensions", "For a 3 × 3 input, pad both matrices with a zero row and column to 4 × 4, multiply, and trim the padded output. The original 3 × 3 product is unchanged."],
      ["Choose the method", "At n = 64, Strassen reduces the asymptotic multiplication count, but a well-tuned classical routine may still be faster for such a small matrix due to lower overhead. Benchmark the crossover on the target machine."]
    ],
    pseudo: "split A and B into quadrants\nM1 = (A11 + A22)(B11 + B22)\nM2 = (A21 + A22)B11\nM3 = A11(B12 − B22)\nM4 = A22(B21 − B11)\nM5 = (A11 + A12)B22\nM6 = (A21 − A11)(B11 + B12)\nM7 = (A12 − A22)(B21 + B22)\nC11 = M1 + M4 − M5 + M7\nC12 = M3 + M5\nC21 = M2 + M4\nC22 = M1 − M2 + M3 + M6",
    complexity: ["Classical multiplication: Θ(n³) time, Θ(n²) output storage.", "Strassen: Θ(n^(log₂7)) ≈ Θ(n^2.807) arithmetic operations.", "Recursive working storage depends on implementation; straightforward allocations can use Θ(n²) live temporary space per level."],
    applications: ["Large dense matrix multiplication in scientific computing and numerical linear algebra.", "Theoretical study of arithmetic complexity and divide-and-conquer.", "Not generally preferred for tiny matrices or numerically sensitive workloads without careful implementation."],
    lab: {
      problem: "Given two square integer matrices, compute their product. Implement both classical multiplication and Strassen’s method, validate the results, then measure each method across increasing sizes.",
      code: "algorithms/strassen.cpp",
      dryRun: "A = [[1, 2], [3, 4]], B = [[5, 6], [7, 8]]\nClassical: C11=1·5+2·7=19; C12=1·6+2·8=22\n           C21=3·5+4·7=43; C22=3·6+4·8=50\nStrassen: combine the seven products → [[19,22],[43,50]]",
      tests: [
        ["2×2 known product", "A=[[1,2],[3,4]], B=[[5,6],[7,8]]", "[[19,22],[43,50]]", "[[19,22],[43,50]]"],
        ["Identity", "A=[[4,1],[2,3]], B=I₂", "[[4,1],[2,3]]", "[[4,1],[2,3]]"],
        ["Odd size", "A and B are 3×3 all-ones matrices", "Every result entry is 3", "Every result entry is 3"]
      ],
      sampleIO: "Input (dimension, then A and B rows):\n2\n1 2\n3 4\n5 6\n7 8\n\nOutput:\n19 22\n43 50",
      comparison: "Classical multiplication is simpler, usually faster for small n, and uses fewer temporary matrices. Strassen performs asymptotically fewer multiplications and can win for sufficiently large dense inputs. The crossover depends on compiler, hardware, allocation strategy, and cutoff.",
      conclusion: "Strassen is a clear example of improving an exponent by reorganizing work. Correct padding, quadrant recombination, and a measured cutoff are essential for a practical implementation."
    },
    demoInput: "1 2\n3 4\n\n5 6\n7 8",
  },
  {
    id: "combinatorics", number: "03", name: "Combinatorial Generation", group: "Classic design paradigms",
    short: "Generate permutations, combinations, and subsets systematically.",
    intro: "Combinatorial generation enumerates structured objects without missing or repeating valid results. It is useful when the output itself must be inspected, searched, or tested.",
    concept: "A backtracking generator builds a partial object, extends it with a legal choice, recurses, and undoes the choice. Permutations arrange all n distinct items (n! outputs); k-combinations choose k items without order (C(n,k)); subsets enumerate 2ⁿ choices. Output size is a lower bound on total time.",
    examples: [
      ["Permutations of {A,B,C}", "Fix each first element in turn: A→(ABC, ACB), B→(BAC, BCA), C→(CAB, CBA). There are 3! = 6 results."],
      ["2-combinations of {1,2,3,4}", "Choose increasing indices to avoid duplicates: {1,2}, {1,3}, {1,4}, {2,3}, {2,4}, {3,4}. Count = C(4,2) = 6."],
      ["Subsets of {a,b}", "For each element choose include/exclude: ∅, {a}, {b}, {a,b}. Count = 2² = 4."]
    ],
    pseudo: "generate(current, nextIndex):\n    if current is a complete object:\n        output current\n        return\n    for each legal choice from nextIndex onward:\n        add choice to current\n        generate(current, choice + 1)\n        remove choice from current     // backtrack",
    complexity: ["All permutations: Θ(n · n!) time including output, Θ(n) auxiliary recursion/state.", "All k-combinations: Θ(k · C(n,k)) time including output, Θ(k) auxiliary state.", "All subsets: Θ(n · 2ⁿ) time if each subset is printed, Θ(n) auxiliary state."],
    applications: ["Exhaustive search for small instances, test-data generation, scheduling, and feature selection.", "Enumerating candidate solutions in constraint-solving and combinatorial optimization.", "For large output spaces, stream results rather than storing every object in memory."],
    lab: {
      problem: "Implement permutation, fixed-size combination, and subset generators. Ensure each result appears once, explain the recursion trace, and record how output count grows with n.",
      code: "algorithms/combinatorics.cpp",
      dryRun: "Generate 2-combinations from [1,2,3]:\nchoose 1 → choose 2 → emit [1,2] → choose 3 → emit [1,3]\nbacktrack to 2 → choose 3 → emit [2,3]\nNo ordering duplicates are generated.",
      tests: [
        ["Normal", "permutations of [1,2,3]", "6 unique permutations", "6 unique permutations"],
        ["Boundary", "2-combinations of [1,2]", "1 result: [1,2]", "1 result: [1,2]"],
        ["Special", "subsets of an empty set", "1 result: the empty subset", "1 result: the empty subset"]
      ],
      sampleIO: "Input:\ncombination 4 2\nOutput:\n1 2\n1 3\n1 4\n2 3\n2 4\n3 4",
      comparison: "Backtracking has low auxiliary storage and can prune invalid partial objects. A bitmask loop is concise for subsets, but typically needs Θ(n·2ⁿ) output time and is limited by the bit-width of its mask.",
      conclusion: "Generation order and duplicate prevention follow from the representation: use increasing indices for combinations and a used-element set for permutations. Exponential or factorial output growth quickly dominates runtime."
    },
    demoInput: "subset 3",
  },
  {
    id: "topological-sort", number: "04", name: "Topological Sorting", group: "Classic design paradigms",
    short: "Order a directed acyclic graph so every prerequisite appears first.",
    intro: "A topological ordering is a linear ordering of a directed acyclic graph (DAG) in which every directed edge u→v places u before v. It represents prerequisite and dependency relationships.",
    concept: "In DFS-based sorting, mark a vertex when first visited, recursively explore its outgoing neighbors, then push it onto a finishing stack. Reversing finishing order gives a topological ordering. A gray/active recursion-state check detects a back edge and therefore a directed cycle.",
    examples: [
      ["Simple chain", "Edges A→B and B→C force exactly A, B, C."],
      ["Independent tasks", "Edges A→C and B→C allow A,B,C or B,A,C. A valid ordering is not necessarily unique."],
      ["Cycle", "Edges A→B, B→C, and C→A form a cycle. No topological ordering exists; DFS must report failure."]
    ],
    pseudo: "visit(v):\n    state[v] = active\n    for each neighbor u of v:\n        if state[u] = active: report cycle\n        if state[u] = unvisited: visit(u)\n    state[v] = finished\n    push v onto finishStack\nfor each vertex v:\n    if state[v] = unvisited: visit(v)\nreverse(finishStack)",
    complexity: ["Adjacency list: Θ(V + E) time and Θ(V + E) graph storage.", "DFS state and output order: Θ(V) additional space, plus recursion depth up to Θ(V).", "A DAG can have multiple valid topological orders."],
    applications: ["Build systems and package dependency ordering.", "Course prerequisite planning and task scheduling.", "Dataflow analysis and ordering computations in a pipeline."],
    lab: {
      problem: "Read a directed graph, produce a DFS-based topological order, and report a cycle instead of returning a misleading order.",
      code: "algorithms/topological_sort.cpp",
      dryRun: "Vertices 0..3; edges 0→1, 0→2, 1→3, 2→3.\nDFS from 0 visits 1→3 and finishes 3,1; then visits 2 and finishes 2,0.\nReverse finish stack: 0,2,1,3 (also 0,1,2,3 is valid).",
      tests: [
        ["Normal", "4 vertices; edges 0→1, 0→2, 1→3, 2→3", "An order with 0 first and 3 last", "Topological order: 0 2 1 3"],
        ["Boundary", "One vertex and no edges", "0", "Topological order: 0"],
        ["Special", "0→1, 1→2, 2→0", "Cycle detected; no ordering", "Cycle detected; no topological ordering exists."]
      ],
      sampleIO: "Input:\n4 4\n0 1\n0 2\n1 3\n2 3\nOutput:\nTopological order: 0 2 1 3",
      comparison: "Kahn’s algorithm repeatedly removes zero-indegree vertices and detects a cycle when fewer than V vertices are emitted. DFS emphasizes recursion/finishing times; both run in Θ(V+E) with adjacency lists.",
      conclusion: "Finishing-time order is correct only for a DAG. Explicit cycle detection makes the implementation safe for arbitrary directed input."
    },
    demoInput: "4 4\n0 1\n0 2\n1 3\n2 3",
  },
  {
    id: "skip-list", number: "05", name: "Skip Lists", group: "Advanced structured data management",
    short: "Use randomized express lanes to support expected logarithmic search and updates.",
    intro: "A skip list is a layered linked structure for ordered keys. Higher levels skip over many nodes, while the bottom level contains every key in sorted order.",
    concept: "Each inserted node receives a random height. Search starts at the top level, moves right while the next key is smaller, and drops down when it would overshoot. With independent geometric height choices, expected search, insertion, and deletion are Θ(log n); worst case is Θ(n).",
    examples: [
      ["Search", "In levels containing 2→8→14 and 2→5→8→11→14, searching for 11 moves 2→8, drops a level, then reaches 11."],
      ["Insert", "To insert 10, record the predecessor at each level while descending. Link the new node after those predecessors up to its sampled height."],
      ["Delete", "To remove 8, find its predecessors and bypass the node at every level where it appears. Remove empty top levels if desired."]
    ],
    pseudo: "search(key):\n    x = head\n    for level from highest down to 0:\n        while x.next[level] exists and x.next[level].key < key:\n            x = x.next[level]\n    x = x.next[0]\n    return x if x.key = key else not-found",
    complexity: ["Search / insert / delete: expected Θ(log n), worst case Θ(n).", "Space: expected Θ(n) nodes with a geometric height distribution.", "Performance depends on the probability distribution and random seed; this is expected, not a deterministic balance guarantee."],
    applications: ["Ordered in-memory indexes and concurrent data structures.", "Redis sorted sets use a skip-list-based representation alongside a hash table.", "A simpler probabilistic alternative to implementing balanced trees in some systems."],
    lab: {
      problem: "Implement an ordered skip list with search, insertion, and deletion. Compare its operations against a suitable ordered baseline under the same generated keys and record the random seed.",
      code: "algorithms/skip_list.cpp",
      dryRun: "Start with level 0: 3 → 7 → 12 → 18.\nSearch 12: move to 3, then 7; next 12 is not smaller, so stop and find 12.\nInsert 10: predecessor is 7; link 10 before 12 at every level in its sampled height.",
      tests: [
        ["Normal", "insert 4, 9; search 9", "Found 9", "Inserted 4; inserted 9; Found 9"],
        ["Boundary", "search in an empty list", "Not found", "Not found 9"],
        ["Special", "insert duplicate 4; delete 4 twice", "One stored key; first delete succeeds, second is a no-op", "Inserted 4; Already present 4; Deleted 4; Not found 4"]
      ],
      sampleIO: "Operations:\ninsert 4\ninsert 9\nsearch 9\ndelete 4\nsearch 4\nOutput:\nFound 9\nDeleted 4\nNot found 4",
      comparison: "A balanced search tree provides deterministic O(log n) operations with more involved balancing rules. A skip list has expected O(log n) operations and simpler update logic, but worst-case O(n) behavior.",
      conclusion: "Randomized levels make updates straightforward while providing logarithmic expected performance. Report both the randomization policy and observed variance in experiments."
    },
    demoInput: "insert 4, 9, 12\nsearch 9\ndelete 4\nsearch 4",
  },
  {
    id: "boyer-moore", number: "06", name: "Boyer–Moore Pattern Matching", group: "String processing & space-time trade-offs",
    short: "Skip ahead through text using bad-character and good-suffix information.",
    intro: "Boyer–Moore searches for a pattern by comparing from right to left. When a mismatch occurs, precomputed shift rules can skip text positions that cannot match.",
    concept: "The bad-character rule aligns the mismatched text character with its last occurrence in the pattern (or moves past it if absent). The good-suffix rule uses a suffix that already matched to align another occurrence or a matching prefix. Use the maximum safe shift. Preprocessing costs Θ(m + |Σ|) for a fixed alphabet; practical search is often sublinear in text length, though basic variants can have Θ(nm) worst-case behavior.",
    examples: [
      ["Bad character", "Pattern ABCA mismatches at text character X after a suffix match. If X does not occur in the pattern, shift the pattern past X rather than retrying each intervening alignment."],
      ["Good suffix", "For pattern ABCDAB and a matched suffix AB, shift to align another compatible occurrence of AB; if none exists, align the longest pattern prefix that matches a suffix."],
      ["Found match", "Text: HERE IS A SIMPLE EXAMPLE; pattern: EXAMPLE. Comparisons proceed from the pattern’s right edge and report start index 17 (zero-based)."]
    ],
    pseudo: "preprocess last occurrence and good-suffix shifts\ns = 0\nwhile s <= n - m:\n    j = m - 1\n    while j >= 0 and pattern[j] = text[s+j]: j -= 1\n    if j < 0:\n        report s\n        s += goodSuffixShift[0]\n    else:\n        bad = j - lastOccurrence[text[s+j]]\n        s += max(1, bad, goodSuffixShift[j])",
    complexity: ["Preprocessing: Θ(m + |Σ|) for the bad-character table; good-suffix preprocessing is Θ(m).", "Search: often sublinear on natural text; basic Boyer–Moore has Θ(nm) worst-case. Variants such as Galil’s rule improve worst-case guarantees.", "Space: Θ(m + |Σ|) for the tables, depending on alphabet representation."],
    applications: ["Text editors, grep-like search tools, and searching natural-language text.", "Useful when the alphabet is moderate and mismatches allow substantial shifts.", "For tiny alphabets or very short patterns, simpler algorithms may be faster."],
    lab: {
      problem: "Implement brute-force matching and Boyer–Moore (bad-character plus good-suffix heuristics). Return every zero-based match index, including overlapping matches, and compare on identical input.",
      code: "algorithms/boyer_moore.cpp",
      dryRun: "Text: HERE IS A SIMPLE EXAMPLE; Pattern: EXAMPLE (m=7).\nCompare from the right. Mismatch shifts skip alignments whose right edge cannot match.\nA full match is found at zero-based index 17.",
      tests: [
        ["Normal", "text=ABAAABCD, pattern=ABC", "Match at index 4", "Match at index 4"],
        ["Boundary", "text=ABC, pattern=ABC", "Match at index 0", "Match at index 0"],
        ["Special", "text=AAAAA, pattern=AA", "Overlapping matches at 0, 1, 2, 3", "Matches at indices 0, 1, 2, 3"]
      ],
      sampleIO: "Input:\nHERE IS A SIMPLE EXAMPLE\nEXAMPLE\nOutput:\nMatch at index 17",
      comparison: "Brute force uses Θ(nm) worst-case time and constant auxiliary space. Boyer–Moore preprocessing costs extra time and space but frequently makes larger shifts on real text. Compare both on the same corpus and include preprocessing in timing when reporting end-to-end search.",
      conclusion: "The heuristics are safe because each shift preserves all possible matches. Overlap handling and the no-match case are important correctness tests."
    },
    demoInput: "HERE IS A SIMPLE EXAMPLE\nEXAMPLE",
  },
  {
    id: "tsp", number: "07", name: "Traveling Salesperson (Branch & Bound)", group: "Backtracking & intractability",
    short: "Search the route space, pruning partial tours whose lower bound cannot win.",
    intro: "The Traveling Salesperson Problem (TSP) asks for a minimum-cost tour that visits every city once and returns to its start. The general optimization problem is NP-hard.",
    concept: "Branch-and-Bound explores a state-space tree of partial tours. For each partial route, compute a lower bound on any completion. If that bound is at least the best complete tour found, prune the branch. A valid bound must never overestimate the cheapest possible completion.",
    examples: [
      ["Three cities", "For symmetric costs AB=10, AC=15, BC=20, the tours A-B-C-A and A-C-B-A each cost 45."],
      ["Pruning", "If the best complete tour costs 80 and a partial route has a proven lower bound of 84, no completion can improve the incumbent; prune it."],
      ["Small-instance baseline", "For n cities, enumerate (n−1)! tours after fixing the start and choose the cheapest. This is feasible for tiny n and is a correctness oracle for branch-and-bound."]
    ],
    pseudo: "bestCost = ∞\nsearch(path, visited, cost):\n    bound = cost + lowerBound(path, visited)\n    if bound >= bestCost: return              // prune\n    if all cities visited:\n        total = cost + edge(last(path), start)\n        update best tour if total is smaller\n        return\n    for each unvisited city u:\n        search(path + u, visited ∪ {u}, cost + edge(last(path), u))",
    complexity: ["Worst-case time remains Θ(n!) for exact search; pruning is instance- and bound-dependent.", "Depth-first state storage: Θ(n) aside from the cost matrix.", "The assignment/1-tree relaxations give stronger bounds at higher per-node cost; state the exact bound used in any experiment."],
    applications: ["Small routing and sequencing instances where optimality is required.", "Scheduling, circuit layout, and related permutation optimization problems.", "Larger instances generally require approximation, heuristics, or specialized exact solvers."],
    lab: {
      problem: "Implement an exact branch-and-bound TSP solver and compare its optimal cost with brute-force enumeration on small weighted complete graphs. State the lower bound and handle missing or asymmetric edges explicitly.",
      code: "algorithms/tsp_branch_bound.cpp",
      dryRun: "Costs: AB=10, AC=15, BC=20 (symmetric); start A.\nExplore A→B→C→A = 10+20+15 = 45; incumbent=45.\nExplore A→C→B: bound cannot beat 45, so prune (or complete and confirm 45).\nOptimal tour cost = 45.",
      tests: [
        ["Normal", "3-city symmetric costs AB=10, AC=15, BC=20", "Optimal cost 45", "Minimum tour cost: 45"],
        ["Boundary", "One city", "Tour cost 0", "Minimum tour cost: 0"],
        ["Special", "A graph with no complete tour", "Report no feasible tour", "No feasible tour"]
      ],
      sampleIO: "Input:\n3\n0 10 15\n10 0 20\n15 20 0\nOutput:\nMinimum tour cost: 45",
      comparison: "Brute force checks every tour and has predictable factorial growth. Branch-and-bound remains exponential in the worst case, but a strong incumbent and admissible lower bound can prune many states. On small inputs, cross-check both answers.",
      conclusion: "Correct pruning depends on an admissible lower bound. Keep optimality separate from speed: pruning improves typical work but does not change the worst-case complexity class."
    },
    demoInput: "0 10 15\n10 0 20\n15 20 0",
  }
];

const app = document.querySelector("#app");
const navLinks = [...document.querySelectorAll(".top-nav a[data-route]")];
const esc = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);

function homePage() {
  return `<div class="wrap">
    <section class="hero">
      <div class="student-card">
        <div class="student-card-mark" aria-hidden="true">AJ</div>
        <div class="student-card-info">
          <div class="student-card-label">STUDENT PORTFOLIO</div>
          <h2>Aditya Jangid</h2>
          <div class="student-details">
            <span><small>ROLL NO.</small>58</span>
            <span><small>DIVISION</small>A</span>
            <span><small>SRN</small>02FE26BCS402</span>
          </div>
        </div>
        <div class="student-card-course">DESIGN &amp; ANALYSIS<br>OF ALGORITHMS</div>
      </div>
      <div class="eyebrow">COURSE PORTFOLIO <span aria-hidden="true">/</span> SEMESTER III</div>
      <h1>Algorithms, <em>understood.</em></h1>
      <p class="hero-copy">Theory and lab work for Design and Analysis of Algorithms, organized in one portfolio.</p>
      <div class="hero-meta"><span class="pill">DESIGN &amp; ANALYSIS OF ALGORITHMS</span><span class="pill">THEORY + LAB</span><span class="pill">SELF-LEARNING</span></div>
    </section>
    <section class="part-select" aria-label="Portfolio sections">
      <a href="#part-a"><span class="part-select-label">PART A</span><strong>Theory</strong><span>Concepts, examples, algorithms &amp; analysis</span><b aria-hidden="true">↗</b></a>
      <a href="#part-b"><span class="part-select-label">PART B</span><strong>Lab</strong><span>C++ implementations, tests &amp; experiments</span><b aria-hidden="true">↗</b></a>
    </section>
  </div>`;
}

function topicIndexPage(part) {
  const isLab = part === "part-b";
  const collection = isLab ? topics.filter((topic) => topic.lab) : topics;
  const heading = isLab ? "Part B · Lab" : "Part A · Theory";
  const intro = isLab
    ? "C++ implementations, execution traces, test cases, and performance work for the lab topics."
    : "Concepts, worked examples, pseudocode, complexity, and applications for every required theory topic.";
  return `<div class="wrap">
    <section class="index-hero">
      <div class="eyebrow">ADITYA JANGID <span aria-hidden="true">/</span> ROLL 58 · DIVISION A</div>
      <h1>${heading}</h1>
      <p>${intro}</p>
      <div class="part-switch"><a href="#part-a" ${isLab ? "" : 'aria-current="page"'}>Part A · Theory</a><a href="#part-b" ${isLab ? 'aria-current="page"' : ""}>Part B · Lab</a></div>
    </section>
    <section aria-labelledby="topics-heading">
      <div class="section-head"><div><div class="eyebrow">${isLab ? "IMPLEMENTATIONS" : "THEORY TOPICS"}</div><h2 id="topics-heading">${collection.length} topics</h2></div><p>Select a topic to open its portfolio page.</p></div>
      <div class="topic-grid">${collection.map((topic) => `<a class="topic-card" href="#${topic.id}/${isLab ? "lab" : "theory"}">
        <span class="topic-number">${topic.number} / 07</span><h3>${esc(topic.name)}</h3><p>${esc(topic.short)}</p>
        <div class="topic-tags"><span>${isLab ? "C++ Lab" : "Theory"}</span></div><span class="topic-arrow" aria-hidden="true">↗</span>
      </a>`).join("")}</div>
    </section>
  </div>`;
}

function workloadDescription(id) {
  const descriptions = {
    strassen: "Workload: classical cubic matrix multiplication in JavaScript; this does not measure Strassen’s recursion.",
    combinatorics: "Workload: count all include/exclude subsets (2ⁿ) without storing the output.",
    "topological-sort": "Workload: DFS over a generated chain-shaped DAG.",
    "skip-list": "Workload: ordered-array binary-search baseline; these are not skip-list timings.",
    "boyer-moore": "Workload: built-in substring scans on repetitive synthetic text; this does not time the C++ Boyer–Moore implementation.",
    tsp: "Workload: exact DFS TSP with incumbent pruning; this browser workload does not use a lower-bound function."
  };
  return descriptions[id] || "Browser-side workload; not a compiled C++ measurement.";
}

function renderExamples(examples) {
  return `<div class="example-list">${examples.map(([title, body]) => `<article class="example"><h3>${esc(title)}</h3><p>${esc(body)}</p></article>`).join("")}</div>`;
}

function renderLab(topic) {
  const lab = topic.lab;
  return `<section class="content-section" id="lab">
    <div class="section-kicker">PART B · LAB</div><h2>Implementation &amp; experiments</h2>
    <h3>Problem definition</h3><p>${esc(lab.problem)}</p>
    <h3>C++ implementation</h3><p>The complete, standalone source file is included in this portfolio. Download it, compile with a C++17 compiler, and include a link to your public repository or Drive copy when you submit.</p>
    <a class="code-link" href="${esc(lab.code)}" download>↓ ${esc(lab.code)}</a>
    <p class="muted-note">${esc(codeRunInstructions(topic.id))}</p>
    <h3>Dry run / execution trace</h3><pre class="math">${esc(lab.dryRun)}</pre>
    <h3>Test cases</h3><table class="data-table"><thead><tr><th>Case</th><th>Input</th><th>Expected result</th><th>Actual result</th></tr></thead><tbody>${lab.tests.map((test) => `<tr>${test.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table>
    <p class="muted-note">Actual results are from local C++17 runs of the included implementations. Re-run on your system and capture screenshots for your submission.</p>
    <h3>Sample input &amp; output</h3><pre class="math">${esc(lab.sampleIO)}</pre>
    ${topic.calc ? "" : `<h3>Try a small example</h3><div class="demo"><label for="demo-input">Demo input</label><textarea id="demo-input" spellcheck="false">${esc(topic.demoInput)}</textarea><button type="button" id="run-demo">Run browser demo</button><pre class="demo-output" id="demo-output" aria-live="polite">Ready. Run the example to see a result.</pre></div><p class="muted-note">Interactive browser demo; use the downloadable C++ program for the required implementation and measured lab results.</p>`}
    <h3>Time and space analysis</h3><ul>${topic.complexity.map((line) => `<li>${esc(line)}</li>`).join("")}</ul>
    ${renderBenchmark(topic)}
    <h3>Comparison with an alternative</h3><p>${esc(lab.comparison)}</p>
    <h3>Brief conclusion</h3><p>${esc(lab.conclusion)}</p>
  </section>`;
}

function codeRunInstructions(id) {
  const instructions = {
    strassen: "Compile with g++ -std=c++17 -O2. Add --compare after the executable name to time conventional and Strassen multiplication on the same input and verify equal results.",
    combinatorics: "Compile with g++ -std=c++17 -O2. Input is a mode and n; combination mode also takes k (for example: combination 4 2).",
    "topological-sort": "Compile with g++ -std=c++17 -O2. Input begins with V E, followed by E directed edges using vertices 0 through V−1.",
    "skip-list": "Compile with g++ -std=c++17 -O2. Enter insert/search/delete commands, one per line. Use --benchmark N to compare insertion and search with std::set on generated keys.",
    "boyer-moore": "Compile with g++ -std=c++17 -O2. Enter the text and pattern on separate lines. Add --compare after the executable name to compare matches and timings against brute force.",
    tsp: "Compile with g++ -std=c++17 -O2. Input is n followed by an n×n cost matrix; use -1 for a missing edge. Add --compare for brute-force validation on up to 10 cities."
  };
  return instructions[id] || "Compile with g++ -std=c++17 -O2 and follow the sample input format.";
}

function renderBenchmark(topic) {
  return `<div class="benchmark-box"><div class="section-kicker">PERFORMANCE OBSERVATION</div><h3>Measure it on your machine</h3>
    <p>Run a browser-side workload to populate the graph. Times are collected live in this browser (JavaScript), not from the C++ implementation. Repeat the experiment with the downloadable C++ file, consistent compiler flags, and several trials for your report.</p>
    <p class="muted-note">${esc(workloadDescription(topic.id))}</p>
    <button class="benchmark-button" type="button" data-benchmark="${esc(topic.id)}">Run browser benchmark</button>
    <div data-benchmark-result="${esc(topic.id)}"><p class="muted-note">No measurements yet. Press the button to collect local timings.</p></div>
  </div>`;
}

function topicPage(topic, currentPart) {
  const index = topics.indexOf(topic);
  const previous = topics[(index - 1 + topics.length) % topics.length];
  const next = topics[(index + 1) % topics.length];
  const sections = [
    ["intro", "Introduction"],
    ["theory", "Description & examples"],
    ...(topic.lab ? [["lab", "Lab & experiments"]] : []),
    ["applications", "Applications"]
  ];
  return `<div class="wrap">
    <section class="topic-hero"><a class="back-link" href="${topic.lab ? "#part-b" : "#part-a"}">← Part ${topic.lab ? "B · Lab" : "A · Theory"}</a><div class="topic-heading"><div>
      <div class="eyebrow">${esc(topic.group)}</div><h1>${esc(topic.name)}</h1><p>${esc(topic.short)}</p>
    </div><span class="topic-index">${topic.number} / 07</span></div></section>
    <nav class="part-switch topic-part-switch" aria-label="Portfolio part">
      <a href="#${topic.id}/theory" ${currentPart === "lab" ? "" : 'aria-current="page"'}>Part A · Theory</a>
      ${topic.lab ? `<a href="#${topic.id}/lab" ${currentPart === "lab" ? 'aria-current="page"' : ""}>Part B · Lab</a>` : ""}
    </nav>
    <div class="topic-layout">
      <aside class="side-nav" aria-label="On this page"><div class="side-nav-label">On this page</div>${sections.map(([id, label]) => `<a href="#${topic.id}/${id}">${esc(label)}</a>`).join("")}</aside>
      <article>
        <section class="content-section" id="intro"><div class="section-kicker">01 · ORIENTATION</div><h2>Introduction</h2><p>${esc(topic.intro)}</p></section>
        <section class="content-section" id="theory"><div class="section-kicker">02 · THEORY</div><h2>Description</h2><p>${esc(topic.concept)}</p>
          <h3>Worked examples</h3>${renderExamples(topic.examples)}
          <h3>Algorithm / pseudocode</h3><pre class="math">${esc(topic.pseudo)}</pre>
          <h3>Time and space complexity</h3><ul>${topic.complexity.map((line) => `<li>${esc(line)}</li>`).join("")}</ul>
          ${topic.calc ? `<h3>Master Theorem calculator</h3><div class="demo"><form id="master-calc"><label for="master-input">a b k for T(n) = aT(n/b) + n^k</label><textarea id="master-input" spellcheck="false">2 2 1</textarea><button type="submit">Solve recurrence</button></form><pre class="demo-output" id="master-output" aria-live="polite">Ready. Enter a b k and solve.</pre></div><p class="muted-note">Covers polynomial f(n)=n^k and the three standard cases. Verify the regularity condition for Case 3.</p>` : ""}
        </section>
        ${topic.lab ? renderLab(topic) : ""}
        <section class="content-section" id="applications"><div class="section-kicker">04 · IN PRACTICE</div><h2>Applications &amp; limitations</h2><ul>${topic.applications.map((line) => `<li>${esc(line)}</li>`).join("")}</ul></section>
        <nav class="topic-pagination" aria-label="Topic navigation"><a href="#${previous.id}/theory">← ${esc(previous.name)}</a><a href="#${next.id}/theory">${esc(next.name)} →</a></nav>
      </article>
    </div>
  </div>`;
}

function render() {
  const route = decodeURIComponent(location.hash.slice(1) || "home");
  const [routeId, routeSection] = route.split("/");
  const topic = topics.find((item) => item.id === routeId);
  app.innerHTML = topic ? topicPage(topic, routeSection) : route === "part-a" || route === "part-b" ? topicIndexPage(route) : homePage();
  const activeRoute = route === "part-a" || route === "part-b"
    ? route
    : topic ? (routeSection === "lab" ? "part-b" : "part-a") : "home";
  navLinks.forEach((link) => {
    if (link.dataset.route === activeRoute) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  if (topic?.lab || topic?.calc) bindLab(topic);
  if (topic && routeSection) {
    requestAnimationFrame(() => document.getElementById(routeSection)?.scrollIntoView());
  } else {
    window.scrollTo(0, 0);
  }
}

function bindLab(topic) {
  document.querySelector("#run-demo")?.addEventListener("click", () => {
    const output = document.querySelector("#demo-output");
    try { output.textContent = runDemo(topic.id, document.querySelector("#demo-input").value); }
    catch (error) { output.textContent = `Input error: ${error.message}`; }
  });
  document.querySelector(`[data-benchmark="${topic.id}"]`)?.addEventListener("click", (event) => {
    const button = event.currentTarget;
    button.disabled = true;
    button.textContent = "Measuring…";
    try { document.querySelector(`[data-benchmark-result="${topic.id}"]`).innerHTML = benchmark(topic.id); }
    catch (error) { document.querySelector(`[data-benchmark-result="${topic.id}"]`).textContent = `Benchmark error: ${error.message}`; }
    finally { button.disabled = false; button.textContent = "Run again"; }
  });
  if (topic.calc) {
    const form = document.querySelector("#master-calc");
    form?.addEventListener("submit", (event) => {
      event.preventDefault();
      const output = document.querySelector("#master-output");
      try { output.textContent = masterDemo(document.querySelector("#master-input").value); }
      catch (error) { output.textContent = `Input error: ${error.message}`; }
    });
  }
}

function parseMatrices(input) {
  const parts = input.trim().split(/\n\s*\n/).map((part) => part.split(/\n/).map((line) => line.split(/[,\s]+/).filter(Boolean).map(Number)));
  if (parts.length !== 2 || parts.some((matrix) => !matrix.length || matrix.some((row) => row.length !== matrix.length || row.some((value) => !Number.isFinite(value))))) throw new Error("Enter two square matrices separated by a blank line.");
  if (parts[0].length !== parts[1].length) throw new Error("Both matrices must have the same dimensions.");
  return parts;
}

function runDemo(id, input) {
  if (id === "master-theorem") return masterDemo(input);
  if (id === "strassen") {
    const [a, b] = parseMatrices(input);
    const c = a.map((row, i) => row.map((_, j) => row.reduce((sum, value, k) => sum + value * b[k][j], 0)));
    return `Product (classical reference):\n${c.map((row) => row.join(" ")).join("\n")}`;
  }
  if (id === "combinatorics") {
    const match = input.trim().match(/^(permutation|combination|subset)s?\s+(\d+)(?:\s+(\d+))?$/i);
    if (!match) throw new Error("Use: permutation n, combination n k, or subset n (n ≤ 8).");
    const mode = match[1].toLowerCase(), n = Number(match[2]), k = Number(match[3] ?? 0);
    if (n > 8 || n < 0 || (mode === "combination" && (k < 0 || k > n))) throw new Error("Use n ≤ 8 and a valid k.");
    const values = Array.from({ length: n }, (_, i) => i + 1), result = [];
    if (mode === "subset") {
      for (let mask = 0; mask < 2 ** n; mask++) result.push(values.filter((_, i) => mask & (1 << i)));
    } else if (mode === "combination") {
      const build = (start, chosen) => { if (chosen.length === k) { result.push([...chosen]); return; } for (let i = start; i < n; i++) build(i + 1, [...chosen, values[i]]); };
      build(0, []);
    } else {
      const build = (rest, chosen) => { if (!rest.length) { result.push(chosen); return; } rest.forEach((value, i) => build([...rest.slice(0, i), ...rest.slice(i + 1)], [...chosen, value])); };
      build(values, []);
    }
    return `${result.length} result(s):\n${result.map((item) => `[${item.join(", ")}]`).join("\n")}`;
  }
  if (id === "topological-sort") return topoDemo(input);
  if (id === "skip-list") return skipDemo(input);
  if (id === "boyer-moore") {
    const [text, pattern] = input.split(/\n/);
    if (text === undefined || pattern === undefined || !pattern.length) throw new Error("Enter text on line 1 and a non-empty pattern on line 2.");
    const found = [];
    for (let i = 0; i <= text.length - pattern.length; ) {
      let j = pattern.length - 1;
      while (j >= 0 && pattern[j] === text[i + j]) j--;
      if (j < 0) { found.push(i); i++; }
      else i += Math.max(1, j - pattern.lastIndexOf(text[i + j]));
    }
    return found.length ? `Match${found.length > 1 ? "es" : ""} at zero-based index: ${found.join(", ")}` : "No match";
  }
  if (id === "tsp") return tspDemo(input);
  throw new Error("No demo is available for this topic.");
}

function masterDemo(input) {
  const values = input.trim().split(/[,\s]+/).map(Number);
  if (values.length !== 3 || values.some((n) => !Number.isFinite(n)) || values[0] < 1 || values[1] <= 1) throw new Error("Enter a b k for T(n)=aT(n/b)+n^k; k may be negative.");
  const [a, b, k] = values, exponent = Math.log(a) / Math.log(b), delta = exponent - k;
  let result;
  if (Math.abs(delta) < 1e-9) result = `Case 2: Θ(n^${exponent.toFixed(3)} log n)`;
  else if (delta > 0) result = `Case 1: Θ(n^${exponent.toFixed(3)})`;
  else result = `Case 3 candidate: Θ(n^${k}); verify the regularity condition a f(n/b) ≤ c f(n) for some c < 1.`;
  return `Benchmark exponent log_b(a) = ${exponent.toFixed(3)}\nf(n) exponent k = ${k}\n${result}`;
}

function topoDemo(input) {
  const lines = input.trim().split(/\n/), [v, e] = lines[0].trim().split(/\s+/).map(Number);
  if (!Number.isInteger(v) || !Number.isInteger(e) || v < 1 || e < 0 || lines.length - 1 !== e) throw new Error("Use first line V E, followed by exactly E directed edges u v.");
  const graph = Array.from({ length: v }, () => []);
  for (const line of lines.slice(1)) {
    const [u, w] = line.trim().split(/\s+/).map(Number);
    if (!Number.isInteger(u) || !Number.isInteger(w) || u < 0 || w < 0 || u >= v || w >= v) throw new Error("Edge endpoints must be vertex numbers from 0 to V−1.");
    graph[u].push(w);
  }
  const state = Array(v).fill(0), order = [];
  const visit = (node) => {
    if (state[node] === 1) throw new Error("Directed cycle detected; no topological ordering exists.");
    if (state[node] === 2) return;
    state[node] = 1;
    graph[node].forEach(visit);
    state[node] = 2;
    order.push(node);
  };
  for (let i = 0; i < v; i++) visit(i);
  return `Topological order: ${order.reverse().join(" ")}`;
}

function skipDemo(input) {
  const values = new Set();
  const output = [];
  for (const line of input.split(/\n/)) {
    const match = line.trim().match(/^(\w+)\s*(.*)$/);
    if (!match) continue;
    const op = match[1].toLowerCase(), args = match[2].split(/[,\s]+/).filter(Boolean).map(Number);
    if (op === "insert") args.forEach((value) => values.add(value));
    else if (op === "delete") args.forEach((value) => values.delete(value));
    else if (op === "search") args.forEach((value) => output.push(`${values.has(value) ? "Found" : "Not found"} ${value}`));
    else throw new Error("Operations: insert 4, 9 | delete 4 | search 9");
  }
  return `${[...values].sort((a, b) => a - b).join(" → ") || "(empty)"}\n${output.join("\n") || "Operations complete."}`;
}

function tspDemo(input) {
  const matrix = input.trim().split(/\n/).map((line) => line.trim().split(/\s+/).map(Number));
  if (!matrix.length || matrix.length > 10 || matrix.some((row) => row.length !== matrix.length || row.some((x) => !Number.isFinite(x) || x < 0))) throw new Error("Enter a square non-negative cost matrix (up to 10 cities).");
  const n = matrix.length;
  if (n === 1) return "Minimum tour cost: 0\nTour: 0 → 0";
  let best = Infinity, bestPath = [];
  const visit = (city, visited, cost, path) => {
    if (cost >= best) return;
    if (path.length === n) {
      const total = cost + matrix[city][0];
      if (total < best) { best = total; bestPath = [...path, 0]; }
      return;
    }
    for (let next = 1; next < n; next++) if (!(visited & (1 << next))) visit(next, visited | (1 << next), cost + matrix[city][next], [...path, next]);
  };
  visit(0, 1, 0, [0]);
  return Number.isFinite(best) ? `Minimum tour cost: ${best}\nTour: ${bestPath.join(" → ")}` : "No feasible tour";
}

function benchmark(id) {
  const sizes = id === "tsp" ? [5, 6, 7, 8] : id === "combinatorics" ? [8, 10, 12, 14] : id === "topological-sort" || id === "skip-list" ? [100, 300, 600, 1000] : id === "boyer-moore" ? [1000, 3000, 6000, 10000] : [12, 20, 28, 36];
  const values = sizes.map((size) => {
    const start = performance.now();
    for (let run = 0; run < 3; run++) benchmarkWork(id, size);
    return Math.max(.01, (performance.now() - start) / 3);
  });
  const max = Math.max(...values);
  const points = values.map((value, index) => `${45 + index * 190},${120 - value / max * 82}`).join(" ");
  const rows = sizes.map((size, index) => `<tr><td>${size}</td><td>${values[index].toFixed(3)} ms</td></tr>`).join("");
  return `<p class="muted-note">${esc(benchmarkDescription(id))}</p><table class="data-table"><thead><tr><th>Input size</th><th>Mean elapsed time (3 runs)</th></tr></thead><tbody>${rows}</tbody></table>
    <svg class="chart" viewBox="0 0 660 155" role="img" aria-label="Measured runtime by input size. Lower and higher values are relative; see table for exact times.">
      <line class="grid-line" x1="40" y1="120" x2="620" y2="120"/><line class="grid-line" x1="40" y1="38" x2="620" y2="38"/>
      <polyline class="chart-line" points="${points}"/>
      ${values.map((value, index) => `<circle class="chart-dot" cx="${45 + index * 190}" cy="${120 - value / max * 82}" r="4"><title>${sizes[index]}: ${value.toFixed(3)} ms</title></circle><text x="${45 + index * 190}" y="143" text-anchor="middle">${sizes[index]}</text>`).join("")}
      <text x="42" y="28">TIME · RELATIVE AXIS</text>
    </svg><div class="legend">● One JS reference workload per input size; 3 timed repetitions. Times vary with browser and system load.</div>`;
}

function benchmarkWork(id, n) {
  if (id === "strassen") {
    const a = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i + j) % 7));
    const b = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i * 3 + j) % 5));
    const product = Array.from({ length: n }, () => Array(n).fill(0));
    for (let i = 0; i < n; i++) for (let k = 0; k < n; k++) for (let j = 0; j < n; j++) product[i][j] += a[i][k] * b[k][j];
    return product[0][0];
  }
  if (id === "combinatorics") {
    let count = 0;
    const visit = (left) => { if (!left) { count++; return; } visit(left - 1); visit(left - 1); };
    visit(n);
    return count;
  }
  if (id === "topological-sort") {
    const seen = new Uint8Array(n), graph = Array.from({ length: n }, (_, i) => i + 1 < n ? [i + 1] : []);
    const visit = (v) => { if (seen[v]) return; seen[v] = 1; for (const w of graph[v]) visit(w); };
    for (let i = 0; i < n; i++) visit(i);
    return seen[n - 1];
  }
  if (id === "skip-list") {
    const sorted = Array.from({ length: n }, (_, i) => i * 2);
    for (let i = 0; i < n; i++) { let lo = 0, hi = sorted.length - 1; while (lo <= hi) { const mid = (lo + hi) >> 1; if (sorted[mid] < i) lo = mid + 1; else hi = mid - 1; } }
    return sorted[n - 1];
  }
  if (id === "boyer-moore") {
    const text = "abacabadabacaba".repeat(Math.ceil(n / 15)).slice(0, n), pattern = "abac";
    let count = 0;
    for (let i = 0; i <= text.length - pattern.length; i++) if (text.slice(i, i + pattern.length) === pattern) count++;
    return count;
  }
  if (id === "tsp") {
    const matrix = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => i === j ? 0 : 1 + ((i * 17 + j * 13) % 30)));
    let best = Infinity;
    const search = (city, mask, cost) => {
      if (cost >= best) return;
      if (mask === (1 << n) - 1) { best = Math.min(best, cost + matrix[city][0]); return; }
      for (let next = 1; next < n; next++) if (!(mask & (1 << next))) search(next, mask | (1 << next), cost + matrix[city][next]);
    };
    search(0, 1, 0);
    return best;
  }
}

window.addEventListener("hashchange", render);
render();
