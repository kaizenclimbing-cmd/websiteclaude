const SummerSessionGuide = () => {
  return (
    <div style={{ background: '#1e1c14', minHeight: '100vh', color: '#f0eadc', fontFamily: 'system-ui, -apple-system, sans-serif', fontSize: '16px', lineHeight: '1.7' }}>
      <div style={{ maxWidth: '640px', margin: '0 auto', padding: '60px 24px 100px' }}>

        <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.14em', color: '#c8a84b', marginBottom: '48px' }}>Kaizen Climbing</div>

        <div style={{ display: 'inline-block', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#c8a84b', border: '1px solid #3a3620', borderRadius: '3px', padding: '3px 10px', marginBottom: '16px' }}>Session Guide</div>

        <h1 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(1.8rem, 4vw, 2.4rem)', lineHeight: '1.2', marginBottom: '16px' }}>The Summer One-Off Session</h1>

        <p style={{ color: '#9a9280', fontSize: '1rem', marginBottom: '48px', borderLeft: '2px solid #3a3620', paddingLeft: '16px' }}>
          For when there's no plan, no training block, and you just want to do something useful. This takes about 75 minutes and leaves you feeling like you actually trained.
        </p>

        {/* Mindset */}
        <div style={{ background: '#2a2718', border: '1px solid #3a3620', borderRadius: '8px', padding: '24px', marginBottom: '40px' }}>
          <h2 style={{ fontFamily: 'Georgia, serif', fontSize: '1.1rem', color: '#c8a84b', marginBottom: '12px' }}>Before you start</h2>
          <p style={{ fontSize: '0.95rem', color: '#9a9280', marginBottom: '8px' }}>You haven't been training much. That means <strong style={{ color: '#f0eadc' }}>you don't need to do much to get a good stimulus.</strong></p>
          <p style={{ fontSize: '0.95rem', color: '#9a9280', marginBottom: '8px' }}>Don't try to repeat the numbers from March. You'll blow a pulley or crush your ego — or both. Accept that the numbers will be lower. The stimulus is still there.</p>
          <p style={{ fontSize: '0.95rem', color: '#9a9280' }}>I climb 9b. This summer I've been doing 6b and 6c circuits. <strong style={{ color: '#f0eadc' }}>It's the stimulus that counts, not the grade.</strong></p>
        </div>

        <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#9a9280', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          The session
          <span style={{ flex: 1, height: '1px', background: '#3a3620', display: 'block' }} />
        </div>

        {/* Block 1 */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '16px' }}>
            <div style={{ fontFamily: 'Georgia, serif', fontSize: '2rem', color: '#3a3620', lineHeight: 1, flexShrink: 0, width: '40px' }}>01</div>
            <div>
              <div style={{ fontFamily: 'Georgia, serif', fontSize: '1.2rem', color: '#f0eadc', marginBottom: '2px' }}>Fingers</div>
              <div style={{ fontSize: '0.8rem', color: '#c8a84b' }}>~20 min</div>
            </div>
          </div>
          <div style={{ paddingLeft: '56px' }}>
            <p style={{ fontSize: '0.95rem', color: '#9a9280', marginBottom: '10px' }}>Two hands on a 20mm edge. Feet on the floor to start. Gradually increase the load over 3–5 hangs until you're at bodyweight or just above.</p>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '10px' }}>
              {['Hang 5–7 seconds. Rest ~1 minute between hangs.', 'Add weight each hang until it feels heavy but you\'re still a few seconds from failure — that\'s your working weight.', '3 sets at working weight. 2 minutes rest between sets.'].map((s, i) => (
                <li key={i} style={{ display: 'flex', gap: '12px', fontSize: '0.9rem', color: '#9a9280', alignItems: 'flex-start' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#c8a84b', marginTop: '8px', flexShrink: 0, display: 'block' }} />
                  {s}
                </li>
              ))}
            </ul>
            <div style={{ background: '#332f1e', borderLeft: '2px solid #c8a84b', borderRadius: '0 4px 4px 0', padding: '10px 14px', fontSize: '0.85rem', color: '#9a9280' }}>
              <strong style={{ color: '#f0eadc' }}>No idea what weight to use?</strong> That's the point of the build-up — you're finding where you are right now, not proving anything.
            </div>
          </div>
        </div>

        <hr style={{ border: 'none', borderTop: '1px solid #2a2718', margin: '32px 0' }} />

        {/* Block 2 */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '16px' }}>
            <div style={{ fontFamily: 'Georgia, serif', fontSize: '2rem', color: '#3a3620', lineHeight: 1, flexShrink: 0, width: '40px' }}>02</div>
            <div>
              <div style={{ fontFamily: 'Georgia, serif', fontSize: '1.2rem', color: '#f0eadc', marginBottom: '2px' }}>Bouldering</div>
              <div style={{ fontSize: '0.8rem', color: '#c8a84b' }}>~40 min</div>
            </div>
          </div>
          <div style={{ paddingLeft: '56px' }}>
            <p style={{ fontSize: '0.95rem', color: '#9a9280', marginBottom: '10px' }}>You've got your strength stimulus done — so you can actually enjoy this. Keep it controlled. This isn't the time to sandbag yourself on hard problems.</p>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '10px' }}>
              {['Work through a couple of problems at each grade until things start to feel challenging.', 'Once you hit that level, spend time on 3–5 problems that might take 1–3 attempts each.', 'Drop a grade. Practise moving well — foot placement, not gripping too tight.'].map((s, i) => (
                <li key={i} style={{ display: 'flex', gap: '12px', fontSize: '0.9rem', color: '#9a9280', alignItems: 'flex-start' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#c8a84b', marginTop: '8px', flexShrink: 0, display: 'block' }} />
                  {s}
                </li>
              ))}
            </ul>
            <div style={{ background: '#332f1e', borderLeft: '2px solid #c8a84b', borderRadius: '0 4px 4px 0', padding: '10px 14px', fontSize: '0.85rem', color: '#9a9280' }}>
              <strong style={{ color: '#f0eadc' }}>Forget grades entirely.</strong> Nobody cares. The person you think is watching definitely isn't.
            </div>
          </div>
        </div>

        <hr style={{ border: 'none', borderTop: '1px solid #2a2718', margin: '32px 0' }} />

        {/* Block 3 */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '16px' }}>
            <div style={{ fontFamily: 'Georgia, serif', fontSize: '2rem', color: '#3a3620', lineHeight: 1, flexShrink: 0, width: '40px' }}>03</div>
            <div>
              <div style={{ fontFamily: 'Georgia, serif', fontSize: '1.2rem', color: '#f0eadc', marginBottom: '2px' }}>Pull-ups</div>
              <div style={{ fontSize: '0.8rem', color: '#c8a84b' }}>~10 min</div>
            </div>
          </div>
          <div style={{ paddingLeft: '56px' }}>
            <p style={{ fontSize: '0.95rem', color: '#9a9280', marginBottom: '10px' }}>Only if you've got something left. Don't force it.</p>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {['3 sets of 6.', 'Same principle as the fingers — leave about 3 reps in the tank.', 'Add weight if bodyweight feels easy, reduce if it feels hard.'].map((s, i) => (
                <li key={i} style={{ display: 'flex', gap: '12px', fontSize: '0.9rem', color: '#9a9280', alignItems: 'flex-start' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#c8a84b', marginTop: '8px', flexShrink: 0, display: 'block' }} />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <hr style={{ border: 'none', borderTop: '1px solid #2a2718', margin: '32px 0' }} />

        {/* Total */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#2a2718', border: '1px solid #3a3620', borderRadius: '6px', padding: '16px 20px', marginBottom: '48px' }}>
          <span style={{ fontSize: '0.8rem', color: '#9a9280', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Total session time</span>
          <span style={{ fontFamily: 'Georgia, serif', fontSize: '1.4rem', color: '#c8a84b' }}>~75 minutes</span>
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center', border: '1px solid #3a3620', borderRadius: '8px', padding: '40px 24px', background: '#2a2718' }}>
          <h2 style={{ fontFamily: 'Georgia, serif', fontSize: '1.4rem', marginBottom: '10px' }}>Want a full 8-week structure?</h2>
          <p style={{ color: '#9a9280', fontSize: '0.95rem', marginBottom: '24px', lineHeight: '1.6' }}>
            I'm running a bouldering programme through August and September. Personalised plan, weekly education, coach support. Starting 11 August.
          </p>
          <a href="https://kaizen-summer-launch.vercel.app/waitlist.html?utm_source=session_guide" style={{ display: 'inline-block', background: '#c8a84b', color: '#1e1c14', fontWeight: 700, fontSize: '1rem', padding: '16px 40px', borderRadius: '4px', textDecoration: 'none', letterSpacing: '0.02em' }}>
            Join the waitlist →
          </a>
          <p style={{ marginTop: '14px', fontSize: '0.8rem', color: '#9a9280' }}>£150 for 8 weeks — £18.75 a week</p>
        </div>

      </div>
    </div>
  );
};

export default SummerSessionGuide;
