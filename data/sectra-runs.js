// Example questions for the S.E.C.T.R.A simulation, one per route.
// Answers are shortened from the runs documented in the project's README and docs/.
// `path` is the order the graph's nodes are visited, with what each one did.

export const runs = [
  {
    id: "sql",
    route: "A number",
    q: "Which semiconductor company had the highest net income in fiscal 2025?",
    path: [
      { node: "router", did: "Needs a figure, so it goes to the database" },
      { node: "sql", did: "Writes one SELECT, checks it, runs it read-only" },
      { node: "writer", did: "Answers from the result table" },
    ],
    answer: "NVIDIA, with a net income of 72.88 bn [T].",
    sources: ["[T] NVDA, fiscal 2025, filing 0001045810-26-000021"],
  },
  {
    id: "text",
    route: "An explanation",
    q: "What export restrictions affect NVIDIA’s sales to China?",
    path: [
      { node: "router", did: "Needs an explanation, so it goes to the filings" },
      { node: "text", did: "Searches NVIDIA’s filing and reranks the passages" },
      { node: "writer", did: "Answers from the passages and cites them" },
    ],
    answer:
      "U.S. export rules now require licenses for virtually all of its high-performance products shipped to China. Licensing for the A100 and H100 was announced in August 2022 [2].",
    sources: ["[2] NVDA 10-K FY2025, Item 1 Business, Government Regulations"],
  },
  {
    id: "both",
    route: "Both",
    q: "Which healthcare company grew revenue fastest in fiscal 2025, and what drove it?",
    path: [
      { node: "router", did: "Needs a figure and an explanation" },
      { node: "sql", did: "Finds the company: Eli Lilly" },
      { node: "text", did: "Searches only Eli Lilly’s 2025 filing" },
      { node: "writer", did: "Combines the table and the passages" },
    ],
    answer: "Eli Lilly, at 44.7% year over year [T]. Volume rose sharply, especially for Mounjaro and Zepbound [1][2].",
    sources: ["[T] LLY, fiscal 2025, filing 0000059478-26-000013", "[1][2] LLY 10-K FY2025, Item 7 Management’s Discussion"],
  },
  {
    id: "refuse",
    route: "Can’t be answered",
    q: "What is Tesla’s battery supply strategy?",
    path: [
      { node: "router", did: "Tesla isn’t one of the 20 indexed companies" },
      { node: "refuse", did: "Stops before any search runs" },
    ],
    answer: "Not found in the indexed filings.",
    sources: [],
  },
];
