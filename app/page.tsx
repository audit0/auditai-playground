export default function Home() {
  return (
    <main style={{ fontFamily: "system-ui", padding: 32, maxWidth: 640 }}>
      <h1>Acme Invoices</h1>
      <p>
        A small invoicing app built the way AI coding tools often build them. It is intentionally
        vulnerable: it exists to practise finding, proving and fixing authorization bugs with Audit AI.
      </p>
      <p>Do not deploy it and do not put real data in it.</p>
    </main>
  );
}
