(() => {
  'use strict';

  const checkpointKey = 'helpables-demo-agent-v1';
  const contextEvents = [
    { effective: 1, version: 'A', returns: 30, source: 'policy-001' },
    { effective: 5, version: 'C', returns: 14, source: 'policy-003' },
    { effective: 3, version: 'B', returns: 21, source: 'policy-002 (late arrival)' },
  ];

  function qualifiesForReview(invoice) {
    return invoice.amount >= 500 || invoice.reference.trim() === '';
  }

  function factoryRun() {
    const examples = [
      { invoice: { amount: 500, reference: 'PO-1' }, expected: true },
      { invoice: { amount: 499, reference: 'PO-2' }, expected: false },
      { invoice: { amount: 90, reference: ' ' }, expected: true },
      { invoice: { amount: 42, reference: 'PO-4' }, expected: false },
    ];
    const passed = examples.filter(({ invoice, expected }) => qualifiesForReview(invoice) === expected).length;
    return {
      summary: `${passed}/${examples.length} acceptance checks passed.`,
      trace: qualifiesForReview.toString(),
    };
  }

  function readAgent() {
    try {
      const saved = JSON.parse(localStorage.getItem(checkpointKey));
      if (saved && Number.isInteger(saved.attempts) && typeof saved.sent === 'boolean') return saved;
    } catch { /* The demo remains usable in browsers with storage disabled. */ }
    return { attempts: 0, sent: false };
  }

  class HelpablesEngineeringDemo extends HTMLElement {
    connectedCallback() {
      if (this.ready) return;
      this.ready = true;
      this.events = [];
      this.agent = readAgent();

      this.innerHTML = `
        <div class="hf-demo-head">
          <span class="hf-mark" aria-hidden="true"><span></span></span>
          <div><h2>Try the engineering demos</h2><p>Synthetic examples run in your browser without a live AI model.</p></div>
        </div>
        <div class="hf-demo-body">
          <div class="hf-demo-tabs" role="group" aria-label="Choose a demo">
            <button type="button" data-demo="factory">Software factory</button>
            <button type="button" data-demo="agent">Async agent</button>
            <button type="button" data-demo="context">Context stream</button>
          </div>
          <h3 data-demo-heading></h3>
          <p data-description></p>
          <div class="hf-demo-action">
            <button type="button" class="button" data-run></button>
            <button type="button" class="hf-text-link hf-demo-reset" data-reset>Reset</button>
          </div>
          <p class="hf-demo-result" aria-live="polite" data-outcome></p>
          <pre class="hf-demo-trace" data-trace hidden></pre>
        </div>`;
      this.querySelectorAll('[data-demo]').forEach(button => button.addEventListener('click', () => this.select(button.dataset.demo)));
      this.querySelector('[data-run]').addEventListener('click', () => this.run());
      this.querySelector('[data-reset]').addEventListener('click', () => this.reset());
      this.select('factory');
    }

    select(demo) {
      this.demo = demo;
      this.querySelectorAll('[data-demo]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.demo === demo)));
      const copy = {
        factory: ['Review an invoice rule', 'Run the same feature code against four acceptance cases, including the $500 threshold.'],
        agent: ['Recover a failed handoff', 'The sample delivery fails once. Retry it from the saved checkpoint, then replay to check that it sends once.'],
        context: ['Apply the right return policy', 'Replay policy events in arrival order, including a late update. Query the policy effective on day 4.'],
      }[demo];
      this.querySelector('[data-demo-heading]').textContent = copy[0];
      this.querySelector('[data-description]').textContent = copy[1];
      this.render(this.currentResult());
    }

    currentResult() {
      if (this.demo === 'agent' && this.agent.attempts) {
        return {
          summary: this.agent.sent ? '1 delivery, 2 attempts.' : 'Temporary failure. Checkpoint saved after attempt 1.',
          trace: this.agent.sent ? 'Checkpoint: delivered · replay checks the existing delivery key.' : 'Checkpoint: retry pending · no delivery sent.',
        };
      }
      if (this.demo === 'context' && this.events.length) {
        const policy = this.events.filter(event => event.effective <= 4).reduce(
          (current, event) => !current || event.effective > current.effective ? event : current, null,
        );
        return {
          summary: `${this.events.length} events processed. Day 4: ${policy.returns}-day return window (policy ${policy.version}).`,
          trace: this.events.map(event => `Effective day ${event.effective} · ${event.source}`).join('\n'),
        };
      }
      return { summary: '', trace: '' };
    }

    render(result) {
      this.querySelector('[data-outcome]').textContent = result.summary;
      const trace = this.querySelector('[data-trace]');
      trace.textContent = result.trace;
      trace.hidden = !result.trace;
      const run = this.querySelector('[data-run]');
      run.disabled = this.demo === 'context' && this.events.length === contextEvents.length;
      run.textContent = this.demo === 'agent'
        ? (this.agent.sent ? 'Replay delivery' : this.agent.attempts ? 'Retry delivery' : 'Start agent')
        : this.demo === 'context' ? 'Apply next event' : 'Run acceptance checks';
      this.querySelector('[data-reset]').hidden = this.demo === 'factory';
    }

    persistAgent() {
      try { localStorage.setItem(checkpointKey, JSON.stringify(this.agent)); } catch { /* Keep the in-memory checkpoint. */ }
    }

    async run() {
      if (this.demo === 'factory') {
        this.render(factoryRun());
        return;
      }
      if (this.demo === 'context') {
        if (this.events.length < contextEvents.length) this.events.push(contextEvents[this.events.length]);
        this.render(this.currentResult());
        return;
      }
      if (this.pending) return;
      if (this.agent.sent) {
        this.render({ summary: 'Replay skipped. Still 1 delivery, 2 attempts.', trace: 'The delivery key already exists.' });
        return;
      }
      this.pending = true;
      this.querySelector('[data-run]').disabled = true;
      this.querySelector('[data-reset]').disabled = true;
      await new Promise(resolve => setTimeout(resolve, 250));
      this.agent = { attempts: this.agent.attempts + 1, sent: this.agent.attempts === 1 };
      this.persistAgent();
      this.pending = false;
      this.querySelector('[data-reset]').disabled = false;
      this.render(this.currentResult());
    }

    reset() {
      if (this.demo === 'context') this.events = [];
      if (this.demo === 'agent') {
        this.agent = { attempts: 0, sent: false };
        this.persistAgent();
      }
      this.render(this.currentResult());
    }
  }

  if (!customElements.get('helpables-engineering-demo')) {
    customElements.define('helpables-engineering-demo', HelpablesEngineeringDemo);
  }
})();
