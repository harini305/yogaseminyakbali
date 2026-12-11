export const metadata = { title: 'Page not found – Yoga 108 Bali' };

export default function NotFound() {
  return (
    <main className="nf">
      <img src="/images/logo-tiger-blue.webp" alt="Yoga 108 Bali" width="300" height="211" />
      <h1 className="h2">This page went for a walk</h1>
      <p>The studio is still right here on Jl. Drupadi. Head back and find your class.</p>
      <div className="btn-row">
        <a href="/" className="btn btn--solid">
          Back to Yoga 108
        </a>
        <a href="/#schedule" className="btn btn--line">
          See the schedule
        </a>
      </div>
    </main>
  );
}
