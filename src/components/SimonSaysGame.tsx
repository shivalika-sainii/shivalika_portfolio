import { useCallback, useEffect, useRef, useState } from 'react';
import { Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';

type PadId = 0 | 1 | 2 | 3;

interface PadConfig {
  id: PadId;
  label: string;
  baseClass: string;
  activeClass: string;
  freq: number;
}

const PADS: PadConfig[] = [
  {
    id: 0,
    label: 'Navy',
    baseClass: 'bg-[#1D3564] hover:bg-[#234078]',
    activeClass: 'bg-[#4E7CE6] scale-[0.97]',
    freq: 329.63,
  },
  {
    id: 1,
    label: 'Purple',
    baseClass: 'bg-[#5B4FCF] hover:bg-[#675BD9]',
    activeClass: 'bg-[#A197F7] scale-[0.97]',
    freq: 440,
  },
  {
    id: 2,
    label: 'Teal',
    baseClass: 'bg-[#286675] hover:bg-[#317A8B]',
    activeClass: 'bg-[#62C0D4] scale-[0.97]',
    freq: 261.63,
  },
  {
    id: 3,
    label: 'Lavender',
    baseClass: 'bg-[#8F7EC7] hover:bg-[#9E8FD4]',
    activeClass: 'bg-[#D9D1FA] scale-[0.97]',
    freq: 523.25,
  },
];

const HIGH_SCORE_KEY = 'shivalika_simon_best_v1';

export function SimonSaysGame() {
  const [sequence, setSequence] = useState<PadId[]>([]);
  const [playerIndex, setPlayerIndex] = useState(0);
  const [activePad, setActivePad] = useState<PadId | null>(null);
  const [phase, setPhase] = useState<'idle' | 'showing' | 'input' | 'gameover'>('idle');
  const [soundOn, setSoundOn] = useState(true);
  const [bestScore, setBestScore] = useState<number>(() => {
    try {
      const saved = window.localStorage.getItem(HIGH_SCORE_KEY);
      return saved ? Number(saved) || 0 : 0;
    } catch {
      return 0;
    }
  });

  const timeoutsRef = useRef<number[]>([]);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const clearScheduled = useCallback(() => {
    timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    timeoutsRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      clearScheduled();
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, [clearScheduled]);

  const playTone = useCallback(
    (freq: number, durationMs = 240) => {
      if (!soundOn) return;
      try {
        const AudioCtor =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtor) return;
        if (!audioCtxRef.current) {
          audioCtxRef.current = new AudioCtor();
        }
        const ctx = audioCtxRef.current;
        if (ctx.state === 'suspended') {
          ctx.resume().catch(() => {});
        }
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + durationMs / 1000);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + durationMs / 1000);
      } catch {
        // Ignore audio playback errors in restricted environments
      }
    },
    [soundOn]
  );

  const playSequence = useCallback(
    (seq: PadId[]) => {
      clearScheduled();
      setPhase('showing');
      setActivePad(null);

      seq.forEach((padId, idx) => {
        const startDelay = 420 + idx * 580;
        const t1 = window.setTimeout(() => {
          setActivePad(padId);
          playTone(PADS[padId].freq, 260);
        }, startDelay);
        const t2 = window.setTimeout(() => {
          setActivePad(null);
        }, startDelay + 340);
        timeoutsRef.current.push(t1, t2);
      });

      const endTimer = window.setTimeout(() => {
        setPhase('input');
        setPlayerIndex(0);
      }, 420 + seq.length * 580 + 60);
      timeoutsRef.current.push(endTimer);
    },
    [clearScheduled, playTone]
  );

  const startGame = () => {
    const firstPad = Math.floor(Math.random() * 4) as PadId;
    const nextSeq: PadId[] = [firstPad];
    setSequence(nextSeq);
    setPlayerIndex(0);
    playSequence(nextSeq);
  };

  const handlePadPress = (padId: PadId) => {
    if (phase !== 'input') return;

    setActivePad(padId);
    playTone(PADS[padId].freq, 180);
    const flashTimer = window.setTimeout(() => setActivePad(null), 160);
    timeoutsRef.current.push(flashTimer);

    if (padId !== sequence[playerIndex]) {
      setPhase('gameover');
      playTone(155, 420);
      return;
    }

    const nextIndex = playerIndex + 1;
    if (nextIndex === sequence.length) {
      const completedRounds = sequence.length;
      if (completedRounds > bestScore) {
        setBestScore(completedRounds);
        try {
          window.localStorage.setItem(HIGH_SCORE_KEY, String(completedRounds));
        } catch {
          // Ignore storage quota issues
        }
      }
      const nextPad = Math.floor(Math.random() * 4) as PadId;
      const nextSeq = [...sequence, nextPad];
      setSequence(nextSeq);
      const pauseTimer = window.setTimeout(() => {
        playSequence(nextSeq);
      }, 520);
      timeoutsRef.current.push(pauseTimer);
    } else {
      setPlayerIndex(nextIndex);
    }
  };

  const currentScore =
    phase === 'gameover'
      ? Math.max(0, sequence.length - 1)
      : phase === 'idle'
        ? 0
        : Math.max(0, sequence.length - 1);

  const statusText =
    phase === 'idle'
      ? 'Press Start to play'
      : phase === 'showing'
        ? 'Watch the sequence'
        : phase === 'input'
          ? 'Repeat the sequence'
          : 'Sequence missed — try again';

  return (
    <div className="bg-[#F8F7FC] border border-[#E6E8F0] rounded-xl p-4 sm:p-5 flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[#0F1E3D]">{statusText}</p>
          <p className="text-[11px] font-mono text-[#5E6B85] tabular-nums mt-0.5">
            Round {sequence.length} · Score {currentScore} · Best {bestScore}
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSoundOn((prev) => !prev)}
            aria-label={soundOn ? 'Mute game sound' : 'Enable game sound'}
            className="p-2 rounded-lg text-[#5E6B85] hover:text-[#0F1E3D] hover:bg-white transition-colors cursor-pointer"
          >
            {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={startGame}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#0F1E3D] hover:bg-[#5B4FCF] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            {phase === 'idle' ? (
              <>
                <Play className="w-3.5 h-3.5" />
                Start
              </>
            ) : (
              <>
                <RotateCcw className="w-3.5 h-3.5" />
                Restart
              </>
            )}
          </button>
        </div>
      </div>

      <div
        className="grid grid-cols-2 gap-3 max-w-[260px] w-full mx-auto py-1"
        role="group"
        aria-label="Simon Says colour pads"
      >
        {PADS.map((pad) => {
          const isLit = activePad === pad.id;
          return (
            <button
              key={pad.id}
              type="button"
              onClick={() => handlePadPress(pad.id)}
              disabled={phase !== 'input'}
              aria-label={`${pad.label} tile`}
              className={`h-24 rounded-xl transition-transform transition-colors duration-150 ${
                isLit ? pad.activeClass : pad.baseClass
              } ${
                phase === 'input'
                  ? 'cursor-pointer shadow-sm'
                  : 'cursor-default opacity-90'
              }`}
            >
              <span className="sr-only">{pad.label}</span>
            </button>
          );
        })}
      </div>

      <p className="text-[11px] text-[#5E6B85] text-center">
        Interactive browser adaptation of the Simon Says memory game.
      </p>
    </div>
  );
}
