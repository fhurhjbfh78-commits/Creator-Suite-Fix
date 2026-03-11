import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const SplashScreen = () => {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'void' | 'appear' | 'glow'>('void');
  const navigate = useNavigate();

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('appear'), 600);
    const t2 = setTimeout(() => setPhase('glow'), 1400);
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => navigate('/login'), 400);
          return 100;
        }
        return p + 2;
      });
    }, 40);
    return () => { clearTimeout(t1); clearTimeout(t2); clearInterval(interval); };
  }, [navigate]);

  return (
    <div className="flex h-[100dvh] flex-col items-center justify-center gradient-bg px-6 relative overflow-hidden">

      {/* Developer credit - TOP LEFT CORNER only on splash */}
      <p
        className={`absolute top-6 left-5 text-xs text-muted-foreground transition-all duration-700 delay-1000 ${phase !== 'void' ? 'opacity-100' : 'opacity-0'}`}
        style={{ fontFamily: 'Tajawal, serif' }}
      >
        تطوير: عبدالله لازم
      </p>

      {/* 3D background glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute w-72 h-72 rounded-full bg-primary/5 blur-3xl -top-16 -right-16 transition-all duration-1000 ${phase !== 'void' ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`} />
        <div className={`absolute w-56 h-56 rounded-full bg-primary/8 blur-3xl bottom-16 -left-16 transition-all duration-1000 delay-300 ${phase !== 'void' ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`} />
      </div>

      {/* 3D Logo with perspective entrance */}
      <div
        style={{
          perspective: '900px',
          transform: phase === 'void'
            ? 'perspective(900px) rotateY(90deg) scale(0.05) translateZ(-300px)'
            : phase === 'appear'
            ? 'perspective(900px) rotateY(0deg) scale(1) translateZ(0px)'
            : 'perspective(900px) rotateY(0deg) scale(1.04) translateZ(30px)',
          opacity: phase === 'void' ? 0 : 1,
          transition: 'transform 0.95s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.6s ease',
          position: 'relative',
        }}
      >
        <div
          className={`absolute inset-0 rounded-full blur-3xl transition-all duration-700 ${phase === 'glow' ? 'opacity-50' : 'opacity-0'}`}
          style={{ background: 'radial-gradient(circle, hsl(var(--primary) / 0.5), transparent 70%)', transform: 'scale(2)' }}
        />
        <h1
          className="text-9xl font-black relative z-10"
          style={{
            fontFamily: 'Tajawal, serif',
            background: phase === 'glow'
              ? 'linear-gradient(135deg, hsl(var(--foreground)), hsl(var(--primary)), hsl(195 80% 80%), hsl(var(--foreground)))'
              : 'hsl(var(--foreground))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            filter: phase === 'glow' ? 'drop-shadow(0 0 30px hsl(var(--primary) / 0.6))' : 'none',
            transition: 'filter 0.5s ease',
          }}
        >
          صدى
        </h1>
      </div>

      <p
        className={`text-muted-foreground text-base mt-4 mb-10 transition-all duration-700 delay-700 ${phase !== 'void' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        style={{ fontFamily: 'Tajawal, serif' }}
      >
        يتم التحضير...
      </p>

      <div className={`w-48 h-1.5 bg-secondary rounded-full overflow-hidden relative transition-opacity duration-500 delay-700 ${phase !== 'void' ? 'opacity-100' : 'opacity-0'}`}>
        <div
          className="h-full rounded-full transition-all duration-100"
          style={{
            width: `${progress}%`,
            background: 'linear-gradient(90deg, hsl(var(--primary)), hsl(195 80% 70%), hsl(var(--primary)))',
          }}
        />
      </div>

      <div className={`mt-4 animate-spin w-5 h-5 border-2 border-muted-foreground border-t-primary rounded-full transition-opacity duration-500 delay-700 ${phase !== 'void' ? 'opacity-100' : 'opacity-0'}`} />
    </div>
  );
};

export default SplashScreen;
