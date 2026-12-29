export const teammates = [
  {
    id: 'qa-engineer',
    title: 'AI QA Engineer',
    icon: 'check',
    outcome: 'Catch broken signups, payments and other critical flows before release.',
    task: 'Choose the journeys that matter most to your customers. We turn them into repeatable checks for your web app, mobile app or API.',
    example:
      'A customer retries a failed payment. The test checks that the retry creates exactly one paid order and sends one confirmation.',
    result:
      'A release report with test results, steps to reproduce failures and evidence from a rerun after the fix. Your team makes the release decision.',
  },
  {
    id: 'sales-assistant',
    title: 'AI Sales Assistant',
    icon: 'quote',
    outcome: 'Turn customer requests into itemized quotes your sales team can approve.',
    task: 'Connect an approved inbox or upload sample requests. We map product descriptions and units to your catalog and apply your pricing rules.',
    example:
      'A customer asks for 200 bolts but leaves out the strength grade. The assistant flags the missing detail and drafts a question for the buyer.',
    result:
      'An itemized draft, source references and a list of exceptions. A salesperson approves pricing and substitutions before anything goes out.',
  },
  {
    id: 'receptionist',
    title: 'AI Receptionist',
    icon: 'phone',
    outcome: 'Answer routine questions, schedule visits and route urgent calls to your team.',
    task: 'Set your business hours, service areas, booking rules and escalation contacts. We connect your approved calendar and test common caller requests.',
    example:
      'A caller needs to move a Friday visit. The assistant confirms the new slot and verifies the original appointment was released.',
    result:
      'A booking record and a queue of calls that need personal follow-up. Your team controls which conversations require a handoff.',
  },
  {
    id: 'proposal-specialist',
    title: 'AI Proposal Specialist',
    icon: 'file',
    outcome: 'Find bid requirements and draft responses from approved company material.',
    task: 'Provide a request for proposals and approved project references. We map each requirement to a source, a deadline and an owner.',
    example:
      'A tender asks for three references. Two match the brief. The assistant flags the missing reference for the proposal lead.',
    result:
      'A requirements checklist and a draft with supporting references. Your team reviews every commitment before submission.',
  },
  {
    id: 'operations-analyst',
    title: 'AI Operations Analyst',
    icon: 'chart',
    outcome: 'Find stalled orders and send exceptions to the right person.',
    task: 'Identify the steps in one workflow, the systems that record each step and the time at which a delay needs attention.',
    example:
      'A warehouse records a shipment but the order still appears unfulfilled. The analyst groups the records and flags the mismatch.',
    result:
      'An exception queue with source records, owners and elapsed time. Track how many cases are resolved and how long they take.',
  },
  {
    id: 'knowledge-assistant',
    title: 'AI Knowledge Assistant',
    icon: 'book',
    outcome: 'Answer employee questions with links to sources they have permission to read.',
    task: 'Select trusted documents and define access by role. We set up retrieval and check answers against representative questions.',
    example:
      'A support agent asks which returns policy applies to a purchase. The assistant links the relevant version and points out any missing dates.',
    result:
      'Answers with source links, plus a record of unanswered questions for your subject experts to review.',
  },
  {
    id: 'quality-auditor',
    title: 'AI Quality Auditor',
    icon: 'search',
    outcome: 'Check that your voice and chat agents actually complete the tasks they promise.',
    task: 'Agree on test conversations and expected outcomes. We compare agent replies with the records created in your test systems.',
    example:
      'A voice agent confirms a reservation. The auditor checks the calendar for the right day, location and time zone.',
    result:
      'A scorecard of completed tasks, incorrect answers and escalation failures with examples your team can replay.',
  },
  {
    id: 'project-analyst',
    title: 'AI Project Analyst',
    icon: 'layers',
    outcome: 'Spot changes in project scope before extra work slips into the schedule.',
    task: 'Start with the signed scope, agreed changes and current tasks. We compare incoming requests against the work already approved.',
    example:
      'A client requests a second storefront during a redesign. The analyst points to the signed scope and prepares a change request.',
    result:
      'A list of possible scope changes with supporting notes. Your project lead reviews the estimate and decides what to send.',
  },
  {
    id: 'app-rescue',
    title: 'AI App Rescue',
    icon: 'rocket',
    outcome: 'Take a prototype built with Lovable, Cursor, Replit or Claude Code through a launch review.',
    task: 'Show us your app in a test environment. We review the architecture and test the actions your first paying customers need to complete.',
    example:
      'A checkout works in a demo but loses the order when the browser refreshes. We reproduce the issue and verify the repair with a repeatable test.',
    result:
      'A prioritized launch plan and a separate scope for repairs, deployment and handoff. You keep the code in your repository.',
  },
] as const;

export function teammateById(id: string | null) {
  return teammates.find((item) => item.id === id);
}
