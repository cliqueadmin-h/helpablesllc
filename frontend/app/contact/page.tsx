import ContactClient from './ContactClient';

// Render the contact content in the initial HTML, including query-specific tabs.
// The layout canonicalizes all variants to /contact without dropping attribution.
export const dynamic = 'force-dynamic';

export default function ContactPage() {
  return <ContactClient />;
}
