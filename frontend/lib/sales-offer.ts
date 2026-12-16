import engineeringOffers from './engineering-offers.json';

export const consultationHref = '/contact?tab=booking';
export const blueprintStoreHref = 'https://helpables.shop/products/ai-discovery-blueprint';

export const offers = engineeringOffers.map(offer => ({
  ...offer,
  subject: `${offer.title} inquiry`,
  linkText: offer.id === 'discovery' ? 'Request a blueprint' : 'Request a quote',
}));

export const capabilities = [
  {
    title: 'Keep long-running work recoverable',
    description: 'Run intake or approvals from events. Record where each job stopped so a retry or replay can pick up there. Measure recovery rate and duplicate actions.',
  },
  {
    title: 'Use what was true at decision time',
    description: 'Combine context streams, persistent memory, temporal knowledge graphs, or hybrid retrieval for changing policies and orders. Test whether the answer uses the correct version and source.',
  },
  {
    title: 'Give agents bounded access to tools',
    description: 'Connect approved tools through MCP, or coordinate tasks through A2A when supported. Use an agent harness with scoped permissions and human approval. Check blocked actions and unapproved access.',
  },
  {
    title: 'Control cost and verify outputs',
    description: 'Route simple tasks to a lower-cost model and escalate uncertain cases. Compare cost per task, evaluate outputs against examples, and review changes before deploying.',
  },
  {
    title: 'Turn documents and images into reviewable work',
    description: 'Extract fields from PDFs or images and route low-confidence results to staff. Track field accuracy and how often a person needs to intervene.',
  },
  {
    title: 'Release small changes with evidence',
    description: 'Deliver source and tests for one agreed milestone. Track passing acceptance checks, keep secrets outside the code, and document how to roll back.',
  },
];

export function getOffer(id: string | null) {
  const currentId = id === 'implementation' ? 'automation' : id === 'support' ? 'managed' : id;
  return offers.find(offer => offer.id === currentId);
}

export const outcomes = [
  { id: 'factory', title: 'AI Software Factory', outcome: 'Ship software that meets an agreed business objective.', approach: 'Design, build and evolve custom web, mobile and backend systems with automated testing and documented handoff.', evidence: 'Acceptance tests, working demonstrations and release evidence.' },
  { id: 'automation', title: 'Intelligent Operations', outcome: 'Reduce repetitive work and improve handoffs.', approach: 'Connect existing systems, orchestrate recoverable workflows and route exceptions to the right people.', evidence: 'Cycle time, error rate and successfully completed workflows.' },
  { id: 'context', title: 'Sovereign Intelligence', outcome: 'Make organizational knowledge usable without surrendering control.', approach: 'Design customer-controlled storage, permission-aware retrieval, contextual memory and private or replaceable models where appropriate.', evidence: 'Source traceability, access-control tests and portability checks.' },
  { id: 'agent', title: 'Agentic AI Systems', outcome: 'Delegate bounded tasks with confidence.', approach: 'Develop tool-using agents with scoped access, approval gates, recovery and human oversight.', evidence: 'Task completion, escalation quality and policy enforcement.' },
  { id: 'modernization', title: 'Software Modernization', outcome: 'Move beyond rigid tools and unnecessary dependencies.', approach: 'Improve existing platforms or build purpose-fit replacements where they offer a better total cost and operating model.', evidence: 'Migration checks, reliability and agreed operating improvements.' },
  { id: 'reliability', title: 'AI Reliability & Evaluation', outcome: 'Make AI performance measurable and repeatable.', approach: 'Evaluate quality, cost and risk with representative tests, monitoring and systematic improvements.', evidence: 'Evaluation results, cost per task and documented failure modes.' },
  { id: 'launchpad', title: 'Product Discovery & Validation', outcome: 'Validate the right solution before committing to a full build.', approach: 'Map the workflow, establish a baseline and prototype the riskiest assumptions.', evidence: 'Validated user journeys, findings and a delivery plan.' },
  { id: 'managed', title: 'Continuous Outcome Improvement', outcome: 'Keep delivered systems useful as needs evolve.', approach: 'Agree on operating responsibilities, monitor performance and prioritize improvements against business objectives.', evidence: 'Service reviews, agreed indicators and corrective actions.' },
];
