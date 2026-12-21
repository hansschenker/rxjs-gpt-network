# RxJS GPT Network

**From First Principles to Verified Reactive Computation** · RxJS 7.8.2 · 21 December 2026

> The Knowledge Web connects our repositories. The Glossary connects our concepts. The Network explains how their responsibilities build upon one another.

This is a hierarchical plan for the joint human/AI research programme. Its goal is to enable both understanding RxJS and autonomously constructing independently verified workflows from business intention.

**Project direction:** Hans Schenker. **AI co-author and contributor:** ChatGPT (OpenAI).

## Start at the summit

[RxJS From First Principles](https://github.com/hansschenker/rxjs-from-first-principles) supplies the library-independent concepts: values, time, functions, events, state, protocols and composition. [CF-15 — The Five Dimensions of Reactive Computation](https://github.com/hansschenker/rxjs-cf/blob/main/docs/CF-15.md) supplies the complementary perspectives for following a workflow through its lifetime. They are not five disjoint phases: activation, execution and termination may overlap and recur.

| Dimension | Guiding question |
| --- | --- |
| **Description** | What reactive computation is described? |
| **Composition** | How do descriptions fit together? |
| **Activation** | Who starts or joins work? |
| **Execution** | When are values produced, processed and delivered? |
| **Termination** | Which connection ends, why, and with what notification? |

Do not confuse these with the five **levels** (structure, strategy, policy, parameterization, behavior) of CF-11 or the computation properties in CF-13. CF-15 is proposed and still awaits independent review; the original CF-01–CF-06 foundations have scoped acceptance and CF-07 is accepted separately.

## Hierarchical plan

```mermaid
flowchart TD
    FP["First principles"] --> D["Description · Composition · Activation · Execution · Termination"]
    D --> CF["Conceptual foundations"]
    CF --> V["Vocabulary, strategies and notation"]
    CF --> S["Specification and independent verification"]
    V --> K["Operator knowledge and retrieval"]
    S --> K
    V --> I["Intention"]
    K --> C["Construction"]
    I --> C
    S --> C
    C --> O["Observation and applications"]
    O -. evidence feedback .-> S
    M["Network coordination"] -. navigation and review .-> CF
    M -. navigation and review .-> C
```

Solid arrows here express the proposed learning/knowledge direction (foundation → application), not build or package dependencies. The registry records arrows in the inverse dependency direction (dependent → prerequisite). Documented references may be reciprocal and cyclic; proposed prerequisite relations must be acyclic. No software-import claim is inferred from a Markdown reference.

## Repository map

75 curated repositories; all 41 entries of the [Knowledge Web](https://github.com/hansschenker/rxjs-knowledge-web/blob/main/README.md) are included. Each has exactly one home and may support several dimensions. The [machine-readable registry](network.json) records 44 source-traced documentation relationships, 25 separately labeled proposed conceptual prerequisites and eight selected CF references. Source links are accompanied by the README blob SHA for reproducible identification; line numbers are those observed in that blob.

### 01 — First principles and conceptual foundations

| Repository | Responsibility | Evidence status |
| --- | --- | --- |
| [rxjs-from-first-principles](https://github.com/hansschenker/rxjs-from-first-principles) | The Reactive Computation Model and its first-principles teaching framework. | readme-reviewed |
| [rxjs-inspired](https://github.com/hansschenker/rxjs-inspired) | Historical and intellectual foundations of Rx and RxJS. | indexed-not-individually-reviewed |
| [rxjs-cf](https://github.com/hansschenker/rxjs-cf) | CF-01–CF-15: scoped conceptual models and verification; original six accepted, later extensions separately reviewed. | readme-reviewed |
| [rxjs-insights](https://github.com/hansschenker/rxjs-insights) | Consolidated conceptual insights from research and AI conversations. | indexed-not-individually-reviewed |
| [rxjs-knowledge](https://github.com/hansschenker/rxjs-knowledge) | Grouped historical RxJS notes and reference material. | indexed-not-individually-reviewed |
| [rxjs-fp](https://github.com/hansschenker/rxjs-fp) | Function-first reactive sequence implementation. | readme-reviewed |
| [rxjs-parametericity](https://github.com/hansschenker/rxjs-parametericity) | Relational parametricity and payload-independent laws. | readme-reviewed |
| [rxjs-algebra-of-operations](https://github.com/hansschenker/rxjs-algebra-of-operations) | Arity, order and algebra of reactive operations. | readme-reviewed |
| [rxjs-5-levels](https://github.com/hansschenker/rxjs-5-levels) | Structure, strategy, policy, parameterization and behavior. | readme-reviewed |
| [rxjs-dna](https://github.com/hansschenker/rxjs-dna) | Blueprint versus execution analogy for reactive behavior. | readme-reviewed |
| [rxjs-do-not-fear-the-algebra](https://github.com/hansschenker/rxjs-do-not-fear-the-algebra) | Teach reactive computation through algebra. | readme-reviewed |
| [rxjs-minimal](https://github.com/hansschenker/rxjs-minimal) | Reduce meaningful operators to fundamental compositions and verify limitations. | readme-reviewed |

### 02 — Vocabulary, strategies and notation

| Repository | Responsibility | Evidence status |
| --- | --- | --- |
| [rxjs-vocabulary](https://github.com/hansschenker/rxjs-vocabulary) | Canonical vocabulary: Topology, Family, Strategy and Parameterization. | indexed-not-individually-reviewed |
| [rxjs-cse-glossary](https://github.com/hansschenker/rxjs-cse-glossary) | Short definitions and essential statements across the RxJS projects, with links to source documents, strategies and operator cards. | indexed-not-individually-reviewed |
| [rxjs-fpm](https://github.com/hansschenker/rxjs-fpm) | Functional Parameterization Model: semantically named unary functions, currying, partial application and composition of RxJS configuration responsibilities. | readme-reviewed |
| [rxjs-55-strategies](https://github.com/hansschenker/rxjs-55-strategies) | Reactive strategy families and their behavioral alternatives. | readme-reviewed |
| [rxjs-topology-policy](https://github.com/hansschenker/rxjs-topology-policy) | Relationship between reactive topology and execution policies. | readme-reviewed |
| [rxjs-rsn](https://github.com/hansschenker/rxjs-rsn) | RxJS Succinct Notation (RSN), a common notation for reactive concepts. | indexed-not-individually-reviewed |
| [rxjs-tdt](https://github.com/hansschenker/rxjs-tdt) | Typed Dataflow Topology: structural and typed workflow representations. | indexed-not-individually-reviewed |
| [rxjs-type-notation](https://github.com/hansschenker/rxjs-type-notation) | Compact notation for types and cardinality. | indexed-not-individually-reviewed |
| [rxjs-visual-grammar](https://github.com/hansschenker/rxjs-visual-grammar) | Visual vocabulary for explaining RxJS structures and behavior. | indexed-not-individually-reviewed |
| [reactive-taxonomy](https://github.com/hansschenker/reactive-taxonomy) | Semantic taxonomy of reactive computation. | readme-reviewed |
| [rxjs-behavior-categories](https://github.com/hansschenker/rxjs-behavior-categories) | Thirteen categories of reactive behavior. | readme-reviewed |
| [rxjs-tof](https://github.com/hansschenker/rxjs-tof) | Temporal operator families and policies. | readme-reviewed |
| [rxjs-rsm](https://github.com/hansschenker/rxjs-rsm) | Reactive semantic matrix integrating knowledge perspectives. | readme-reviewed |
| [rxjs-ts-shorthand-notation](https://github.com/hansschenker/rxjs-ts-shorthand-notation) | Compact TypeScript notation; README unavailable during audit. | repository-discovered |
| [rxjs-ofd](https://github.com/hansschenker/rxjs-ofd) | Operator family diagrams. | readme-reviewed |
| [rxjs-osd](https://github.com/hansschenker/rxjs-osd) | Operator signature diagrams. | readme-reviewed |

### 03 — Specification and independent verification

| Repository | Responsibility | Evidence status |
| --- | --- | --- |
| [rob-sn](https://github.com/hansschenker/rob-sn) | Reactive Operator Behavior — Set Notation: state transitions and action policies. | readme-reviewed |
| [rxjs-formal-way](https://github.com/hansschenker/rxjs-formal-way) | Formal foundations for operators and compositional pipeline semantics. | readme-reviewed |
| [rxjs-operator-behavior-set-notation](https://github.com/hansschenker/rxjs-operator-behavior-set-notation) | Earlier exploration of operator behavior in set notation. | indexed-not-individually-reviewed |
| [rxjs-operator-mealy-tuples](https://github.com/hansschenker/rxjs-operator-mealy-tuples) | Mealy machine representation of operator behavior. | readme-reviewed |
| [rxjs-mealy-to-testcase](https://github.com/hansschenker/rxjs-mealy-to-testcase) | Derive test cases from formal behavioral specifications. | readme-reviewed |
| [rxjs-ltl](https://github.com/hansschenker/rxjs-ltl) | Temporal properties and verification obligations for reactive workflows. | readme-reviewed |
| [rxjs-bdd](https://github.com/hansschenker/rxjs-bdd) | Behavior-driven specification of reactive behavior. | readme-reviewed |
| [rxjs-mdd](https://github.com/hansschenker/rxjs-mdd) | Marble-driven specification of intended workflow. | readme-reviewed |
| [rxjs-as-dependant-types](https://github.com/hansschenker/rxjs-as-dependant-types) | Dependent-type-inspired legal state and action combinations. | readme-reviewed |
| [rxjs-statemachine](https://github.com/hansschenker/rxjs-statemachine) | State evolution with merge, scan and explicit sharing. | readme-reviewed |

### 04 — Operator knowledge, teaching and retrieval

| Repository | Responsibility | Evidence status |
| --- | --- | --- |
| [rxjs-ops](https://github.com/hansschenker/rxjs-ops) | Public API inventory and semantic knowledge templates. | readme-reviewed |
| [rxjs-operator-semantics](https://github.com/hansschenker/rxjs-operator-semantics) | Operator-specific semantic knowledge. | indexed-not-individually-reviewed |
| [rxjs-semantic-topology](https://github.com/hansschenker/rxjs-semantic-topology) | Typed semantic relationships and composition constraints between reactive concepts. | readme-reviewed |
| [rxjs-rag](https://github.com/hansschenker/rxjs-rag) | Retrieval of operator API, semantic knowledge and semantic topology for the Construction Engine. | readme-reviewed |
| [rxjs-rku](https://github.com/hansschenker/rxjs-rku) | Human-readable behavior units, linked to machine knowledge. | readme-reviewed |
| [rxjs-operator-supercard](https://github.com/hansschenker/rxjs-operator-supercard) | Integrated visual and semantic operator descriptions. | readme-reviewed |
| [rxjs-operator-cards](https://github.com/hansschenker/rxjs-operator-cards) | Readable operator behavior cards. | readme-reviewed |
| [rxjs-docs](https://github.com/hansschenker/rxjs-docs) | A4 operator documentation. | readme-reviewed |
| [rxjs-explained](https://github.com/hansschenker/rxjs-explained) | Semantic explanations of RxJS items. | readme-reviewed |
| [rxjs-clean-code](https://github.com/hansschenker/rxjs-clean-code) | Functional, verified implementation of operator behavior. | readme-reviewed |
| [rxjs-decision-tree](https://github.com/hansschenker/rxjs-decision-tree) | Intent-driven operator choice. | readme-reviewed |
| [rxjs-top-down-teaching](https://github.com/hansschenker/rxjs-top-down-teaching) | Teach from business intention down to execution. | readme-reviewed |
| [rxjs-pointfree](https://github.com/hansschenker/rxjs-pointfree) | Reusable pointfree pipelines. | readme-reviewed |

### 05 — Intention and construction

| Repository | Responsibility | Evidence status |
| --- | --- | --- |
| [rxjs-behavioral-language](https://github.com/hansschenker/rxjs-behavioral-language) | Controlled Reactive Gherkin and behavioral language research. | indexed-not-individually-reviewed |
| [rxjs-ril](https://github.com/hansschenker/rxjs-ril) | Reactive Intention Language: structured expression of business intention. | readme-reviewed |
| [rxjs-rim](https://github.com/hansschenker/rxjs-rim) | Reactive Intention Model: representation of the intended reactive behavior. | readme-reviewed |
| [rxjs-structured-output](https://github.com/hansschenker/rxjs-structured-output) | Schema-constrained LLM interpretation, candidate diagnostics and provider-independent adapters for reactive intention; SO-xx research. | readme-reviewed |
| [rxjs-semantic-grammar](https://github.com/hansschenker/rxjs-semantic-grammar) | Earlier semantic grammar research; refer to RIL and the CSE plan for the current Embedded DSL direction. | indexed-not-individually-reviewed |
| [rxjs-cse](https://github.com/hansschenker/rxjs-cse) | Construction Engine: translate business intention into a semantically justified reactive workflow. | readme-reviewed |
| [rxjs-cse-plan](https://github.com/hansschenker/rxjs-cse-plan) | Architecture, roadmap, milestones and architectural decisions for CSE. | readme-reviewed |
| [rxjs-so](https://github.com/hansschenker/rxjs-so) | Structured-output research; distinguish from the related structured-output repository. | readme-reviewed |

### 06 — Runtime observation and applications

| Repository | Responsibility | Evidence status |
| --- | --- | --- |
| [rxjs-dim](https://github.com/hansschenker/rxjs-dim) | Diagnostic Information Model: materialize notifications and enrich them with execution metadata. | readme-reviewed |
| [rxjs-inspector](https://github.com/hansschenker/rxjs-inspector) | Inspection of reactive behavior. | readme-reviewed |
| [rxjs-replay](https://github.com/hansschenker/rxjs-replay) | Recording and replay of reactive notification traces. | readme-reviewed |
| [rxjs-spa](https://github.com/hansschenker/rxjs-spa) | RxJS-first SPA architecture and functional reactive UI experiments. | indexed-not-individually-reviewed |
| [rxjs-scope](https://github.com/hansschenker/rxjs-scope) | Explicit subscription lifetime and scope management. | readme-reviewed |
| [rxjs-svg](https://github.com/hansschenker/rxjs-svg) | Reactive SVG examples, including animation and time-based behavior. | empty-placeholder |
| [rxjs-mario-782](https://github.com/hansschenker/rxjs-mario-782) | Modernized Mario example using RxJS 7.8.2; a candidate application case for reactive construction. | indexed-not-individually-reviewed |
| [rxjs-flyde](https://github.com/hansschenker/rxjs-flyde) | Visual reactive workflow and intention-editor exploration; optional research, not a required CSE feature. | indexed-not-individually-reviewed |
| [rxjs-debugger-782](https://github.com/hansschenker/rxjs-debugger-782) | Semantic debugger architecture for RxJS 7.8.2. | readme-reviewed |
| [rxjs-fiddle](https://github.com/hansschenker/rxjs-fiddle) | Observe and visualize reactive execution. | readme-reviewed |
| [rxjs-lift-debug](https://github.com/hansschenker/rxjs-lift-debug) | Investigate lift-based debugger instrumentation. | readme-reviewed |
| [rxjs-for-animations](https://github.com/hansschenker/rxjs-for-animations) | Reactive animation workflows and explicit rendering. | readme-reviewed |
| [rxjs-effect](https://github.com/hansschenker/rxjs-effect) | Declarative descriptions of reactive I/O. | readme-reviewed |

### 07 — Network coordination

| Repository | Responsibility | Evidence status |
| --- | --- | --- |
| [rxjs-knowledge-web](https://github.com/hansschenker/rxjs-knowledge-web) | Canonical repository-level navigation index. | readme-reviewed |
| [rxjs-gpt-workplan](https://github.com/hansschenker/rxjs-gpt-workplan) | Three-item sessions and completion/acceptance tracking. | readme-reviewed |
| [rxjs-gpt-network](https://github.com/hansschenker/rxjs-gpt-network) | Conceptual dependency plan and evidence-linked network map. | this-plan |

## Work with the network

- [Knowledge Web](https://github.com/hansschenker/rxjs-knowledge-web) — human navigation and canonically registered CSE-related projects.
- [CSE Glossary](https://github.com/hansschenker/rxjs-cse-glossary) — terminology and essential statements.
- [GPT Workplan](https://github.com/hansschenker/rxjs-gpt-workplan) — sequencing, acceptance status, and next three items. The network is not the workplan and makes no new acceptance decisions.
- [Interactive browser view](index.html) — download/open locally with no server or installation; searchable by repository, responsibility, dimension and status, with traced references and planned prerequisites.
- [Machine-readable network](network.json) — source of truth for this curated map.
- Run `node --test network.test.mjs` to independently check structural invariants of the registry and browser snapshot.

## Three-item research review

1. **Intuition:** identify the responsibility and the first-principles questions it answers.
2. **Specification:** identify the intended behavioral contract, the concepts it needs and the evidence that would contradict it.
3. **Verification:** independently compare values, time, subscriptions, cancellation, termination and sharing against RxJS 7.8.2 when relevant.

After three items, record the accepted scope, unresolved questions and next three items in the workplan. For future edits, verify the repository exists, record its one home, mark the type and direction of relationships, capture source evidence, and run the registry checks. Do not duplicate canonical semantic content or mark a proposal as implemented.

## Provenance and limitations

This edition is a reconstruction: the original unpublished ZIP from the previous session was not available. The 75 entries and 44 documented references are a newly curated selection from accessible GitHub metadata and source documents, **not a recovery of the original bytes or its exact edge list**. 56 entries have individually reviewed README blobs; other entries rely on the canonical index or repository discovery. `rxjs-svg` is an empty placeholder; an unavailable README does not imply an absent repository. The 25 proposed knowledge prerequisites are planning decisions, not verified runtime imports. The tests validate this registry, not the implementation or semantics of all linked repositories.

**Understand the principles. Specify the behavior. Compose the workflow. Verify the execution.**
