import { createElement } from 'react';
import Script from 'next/script';

export default function EngineeringDemo() {
  return (
    <>
      {createElement('helpables-engineering-demo', { id: 'workflow-demo' })}
      <Script src="/helpables-engineering-demo.js" strategy="afterInteractive" />
      <noscript>Enable JavaScript to run the engineering demos.</noscript>
    </>
  );
}
