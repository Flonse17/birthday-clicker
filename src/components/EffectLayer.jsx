const EffectLayer = ({ hearts }) => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-[150]">
      {hearts.map(h => (
        <div
          key={h.id}
          className={`absolute animate-heart-float ${h.type === 'confetti' ? '' : 'text-[var(--progress)]'}`}
          style={{
            left: `${h.x}%`,
            bottom: '-10vh',
            fontSize: `${h.size}px`,
            width: h.type === 'confetti' ? `${h.size}px` : 'auto',
            height: h.type === 'confetti' ? `${h.size}px` : 'auto',
            backgroundColor: h.type === 'confetti' ? h.color : 'transparent',
            animationDelay: `${h.delay}s`,
            animationDuration: `${h.duration}s`,
            opacity: 0.8
          }}
        >
          {h.type !== 'confetti' && <i className="bi bi-heart-fill"></i>}
        </div>
      ))}
    </div>
  );
};

export default EffectLayer;
