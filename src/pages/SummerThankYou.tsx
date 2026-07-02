const SummerThankYou = () => {
  return (
    <div style={{ background: '#1e1c14', minHeight: '100vh', color: '#f0eadc', fontFamily: 'system-ui, -apple-system, sans-serif', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '32px 24px' }}>
      <div style={{ maxWidth: '440px', width: '100%', textAlign: 'center' }}>

        <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.14em', color: '#c8a84b', marginBottom: '48px' }}>Kaizen Climbing</div>

        <div style={{ width: '64px', height: '64px', background: '#1a3020', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 28px', fontSize: '1.6rem', color: '#4caf74' }}>✓</div>

        <h1 style={{ fontFamily: 'Georgia, serif', fontSize: '1.8rem', marginBottom: '16px' }}>You're on the list.</h1>

        <p style={{ color: '#9a9280', fontSize: '0.95rem', lineHeight: '1.7', marginBottom: '12px' }}>
          I'll be in touch before it opens with details and early access. Keep an eye on your inbox.
        </p>

        <p style={{ marginTop: '32px', fontSize: '0.85rem', color: '#9a9280' }}>— Buster</p>

        <hr style={{ border: 'none', borderTop: '1px solid #2a2718', margin: '36px 0' }} />

        <a href="/summer-session-guide" style={{ display: 'block', background: '#2a2718', border: '1px solid #3a3620', borderRadius: '8px', padding: '20px 24px', textDecoration: 'none', color: '#f0eadc' }}>
          <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#c8a84b', marginBottom: '6px' }}>While you wait</div>
          <div style={{ fontFamily: 'Georgia, serif', fontSize: '1.1rem', marginBottom: '4px' }}>The Summer One-Off Session Guide</div>
          <div style={{ fontSize: '0.8rem', color: '#9a9280' }}>The session from the email — fingers, bouldering, pull-ups — in an easy to follow format.</div>
        </a>

      </div>
    </div>
  );
};

export default SummerThankYou;
