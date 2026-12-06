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
