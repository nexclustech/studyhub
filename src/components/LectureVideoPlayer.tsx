import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Pause,
  Play,
  RotateCcw,
  Subtitles,
} from 'lucide-react';
import { Lesson } from '../types/studyhub';

interface LectureVideoPlayerProps {
  lesson: Lesson;
  instructor: string;
  isCompleted: boolean;
  onToggleComplete: () => void;
}

function formatClock(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const LectureVideoPlayer: React.FC<LectureVideoPlayerProps> = ({
  lesson,
  instructor,
  isCompleted,
  onToggleComplete,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState<1 | 1.25 | 1.5 | 2>(1);
  const [showCaptions, setShowCaptions] = useState(true);

  const totalDuration = lesson.durationSeconds;

  // Reset player position when switching lessons
  useEffect(() => {
    setCurrentTime(0);
    setIsPlaying(false);
  }, [lesson.id]);

  // Active chapter based on currentTime
  const activeChapter = useMemo(() => {
    let matched = lesson.chapters[0];
    for (const ch of lesson.chapters) {
      if (currentTime >= ch.seconds) {
        matched = ch;
      }
    }
    return matched;
  }, [lesson.chapters, currentTime]);

  // Playback timer
  useEffect(() => {
    if (!isPlaying) return;
    let lastTick = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const dt = (now - lastTick) / 1000;
      lastTick = now;
      setCurrentTime((prev) => {
        const next = prev + dt * playbackSpeed;
        if (next >= totalDuration) {
          setIsPlaying(false);
          return totalDuration;
        }
        return next;
      });
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isPlaying, playbackSpeed, totalDuration]);

  // Draw crisp animated educational whiteboard onto HTML5 canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const width = 960;
    const height = 540;
    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    // Slate blackboard background
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(0, 0, width, height);

    // Subtle coordinate grid
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 40; x < width; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 40; y < height; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    const phase = currentTime * 1.4;
    const progressRatio = totalDuration > 0 ? currentTime / totalDuration : 0;

    // Header band inside blackboard
    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.fillRect(0, 0, width, 68);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
    ctx.beginPath();
    ctx.moveTo(0, 68);
    ctx.lineTo(width, 68);
    ctx.stroke();

    ctx.fillStyle = '#34D399';
    ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(lesson.moduleTitle, 36, 28);

    ctx.fillStyle = '#F8FAFC';
    ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(activeChapter.topic, 36, 52);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '500 13px "DM Sans", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(`Instructor: ${instructor}`, width - 36, 42);
    ctx.textAlign = 'left';

    // Domain-specific animated diagram on left/center stage
    const stageCenterX = 320;
    const stageCenterY = 275;

    if (lesson.visualTheme === 'optics') {
      // Optical prism & refracted spectrum
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(stageCenterX, 145);
      ctx.lineTo(stageCenterX - 95, 345);
      ctx.lineTo(stageCenterX + 95, 345);
      ctx.closePath();
      ctx.fillStyle = 'rgba(148, 163, 184, 0.12)';
      ctx.fill();
      ctx.stroke();

      // Incident white beam
      ctx.strokeStyle = '#F8FAFC';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(80, 265);
      ctx.lineTo(stageCenterX - 46, 245);
      ctx.stroke();

      // Animated wave pulse along incident ray
      const pulse = (phase * 60) % 190;
      ctx.fillStyle = '#FDE68A';
      ctx.beginPath();
      ctx.arc(80 + pulse, 265 - (pulse / 190) * 20, 4, 0, Math.PI * 2);
      ctx.fill();

      // Refracted rainbow dispersion rays
      const colors = ['#EF4444', '#F59E0B', '#10B981', '#38BDF8', '#A78BFA'];
      colors.forEach((color, idx) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(stageCenterX - 46, 245);
        ctx.lineTo(stageCenterX + 46, 248 + idx * 8);
        ctx.lineTo(540, 225 + idx * 28);
        ctx.stroke();
      });

      ctx.fillStyle = '#CBD5E1';
      ctx.font = '500 13px "IBM Plex Mono", monospace';
      ctx.fillText('n₁ sin(θ₁) = n₂ sin(θ₂)', 105, 392);
    } else if (lesson.visualTheme === 'calculus') {
      // Coordinate axes
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(90, 360);
      ctx.lineTo(540, 360);
      ctx.moveTo(130, 125);
      ctx.lineTo(130, 390);
      ctx.stroke();

      // Riemann rectangles
      const bars = 8;
      const startX = 165;
      const endX = 465;
      const barW = (endX - startX) / bars;
      for (let i = 0; i < bars; i++) {
        const bx = startX + i * barW;
        const normX = (i + 0.5) / bars;
        const curveY = 350 - Math.pow(normX, 1.8) * 185;
        ctx.fillStyle = 'rgba(16, 185, 129, 0.22)';
        ctx.fillRect(bx, curveY, barW - 3, 360 - curveY);
        ctx.strokeStyle = 'rgba(52, 211, 153, 0.55)';
        ctx.strokeRect(bx, curveY, barW - 3, 360 - curveY);
      }

      // Smooth curve f(x)
      ctx.strokeStyle = '#34D399';
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let px = 130; px <= 510; px += 6) {
        const t = (px - 130) / 380;
        const py = 355 - Math.pow(t, 1.8) * 205;
        if (px === 130) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Moving tangent point
      const activeT = 0.25 + 0.6 * (0.5 + 0.5 * Math.sin(phase * 0.7));
      const ptX = 130 + activeT * 380;
      const ptY = 355 - Math.pow(activeT, 1.8) * 205;
      ctx.fillStyle = '#FBBF24';
      ctx.beginPath();
      ctx.arc(ptX, ptY, 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#CBD5E1';
      ctx.font = '500 13px "IBM Plex Mono", monospace';
      ctx.fillText('Area = ∫ₐᵇ f(x) dx', 165, 405);
    } else if (lesson.visualTheme === 'python') {
      // Structured Python code execution block
      ctx.fillStyle = '#1E293B';
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(72, 122, 460, 260, 10);
      ctx.fill();
      ctx.stroke();

      const lines = [
        'scores = {"Lahore": 92, "Karachi": 88, "Quetta": 95}',
        'honors = [city for city, s in scores.items() if s >= 90]',
        'avg_score = sum(scores.values()) / len(scores)',
        'print(f"Top cohorts: {honors} | Avg: {avg_score:.1f}")',
      ];
      const highlightIdx = Math.floor(phase * 0.6) % lines.length;

      lines.forEach((line, idx) => {
        const ly = 165 + idx * 48;
        if (idx === highlightIdx) {
          ctx.fillStyle = 'rgba(16, 185, 129, 0.18)';
          ctx.fillRect(84, ly - 22, 436, 34);
        }
        ctx.fillStyle = idx === highlightIdx ? '#6EE7B7' : '#CBD5E1';
        ctx.font = '500 13px "IBM Plex Mono", monospace';
        ctx.fillText(`${idx + 1}  ${line}`, 96, ly);
      });

      ctx.fillStyle = '#94A3B8';
      ctx.font = '500 13px "IBM Plex Mono", monospace';
      ctx.fillText('Output: Top cohorts: ["Lahore", "Quetta"] | Avg: 91.7', 86, 355);
    } else if (lesson.visualTheme === 'algebra') {
      // Parabola and circle geometry preview
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(85, 290);
      ctx.lineTo(525, 290);
      ctx.moveTo(305, 115);
      ctx.lineTo(305, 395);
      ctx.stroke();

      ctx.strokeStyle = '#34D399';
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let x = -140; x <= 140; x += 4) {
        const px = 305 + x;
        const py = 340 - (x * x) / 110;
        if (x === -140) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Highlight real roots
      const rootOffset = 74;
      [305 - rootOffset, 305 + rootOffset].forEach((rx) => {
        ctx.fillStyle = '#FBBF24';
        ctx.beginPath();
        ctx.arc(rx, 290, 6, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.fillStyle = '#CBD5E1';
      ctx.font = '500 13px "IBM Plex Mono", monospace';
      ctx.fillText('Roots: x₁, x₂ where y = 0  (Δ > 0)', 160, 410);
    } else if (lesson.visualTheme === 'chemistry') {
      // Carbon double bond sp2 trigonal planar diagram
      const cx1 = 235;
      const cx2 = 375;
      const cy = 260;

      ctx.strokeStyle = '#34D399';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(cx1, cy - 6);
      ctx.lineTo(cx2, cy - 6);
      ctx.moveTo(cx1, cy + 6);
      ctx.lineTo(cx2, cy + 6);
      ctx.stroke();

      // Substituent bonds at 120 deg
      const branches = [
        [cx1, cy, cx1 - 65, cy - 75, 'H'],
        [cx1, cy, cx1 - 65, cy + 75, 'H'],
        [cx2, cy, cx2 + 65, cy - 75, 'H'],
        [cx2, cy, cx2 + 65, cy + 75, 'R'],
      ] as const;

      branches.forEach(([x1, y1, x2, y2, label]) => {
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.fillStyle = '#E2E8F0';
        ctx.font = '600 16px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(label, x2 - 6, y2 + (y2 < cy ? -10 : 20));
      });

      [cx1, cx2].forEach((cx) => {
        ctx.fillStyle = '#0F172A';
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(cx, cy, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#F8FAFC';
        ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('C', cx - 6, cy + 6);
      });

      ctx.fillStyle = '#CBD5E1';
      ctx.font = '500 13px "IBM Plex Mono", monospace';
      ctx.fillText('sp² Hybridization · 120° Trigonal Planar', 145, 395);
    } else {
      // Communication & Proposal Architecture flow
      const steps = ['1. Client Diagnosis', '2. Milestone Plan', '3. Verified Proof'];
      steps.forEach((step, idx) => {
        const bx = 95 + idx * 155;
        const active = Math.floor(phase * 0.5) % 3 === idx;
        ctx.fillStyle = active ? 'rgba(16, 185, 129, 0.22)' : '#1E293B';
        ctx.strokeStyle = active ? '#34D399' : '#334155';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(bx, 205, 132, 95, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = active ? '#6EE7B7' : '#E2E8F0';
        ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(step, bx + 12, 258);
      });
    }

    // Right side Key Equation / Board Note Card
    ctx.fillStyle = '#1E293B';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(585, 122, 335, 260, 10);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#94A3B8';
    ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('KEY BOARD FORMULA / SYNTAX', 610, 156);

    ctx.fillStyle = '#6EE7B7';
    ctx.font = '500 15px "IBM Plex Mono", monospace';
    ctx.fillText(activeChapter.boardFormula, 610, 198, 285);

    ctx.fillStyle = '#CBD5E1';
    ctx.font = '400 14px "DM Sans", sans-serif';
    // Wrap caption inside note card
    const words = activeChapter.caption.split(' ');
    let line = '';
    let y = 248;
    for (const w of words) {
      const test = line ? `${line} ${w}` : w;
      if (ctx.measureText(test).width > 285) {
        ctx.fillText(line, 610, y);
        line = w;
        y += 22;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, 610, y);

    // Subtle progress line at very bottom of canvas
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.fillRect(0, height - 4, width, 4);
    ctx.fillStyle = '#10B981';
    ctx.fillRect(0, height - 4, width * progressRatio, 4);

    ctx.restore();
  }, [activeChapter, currentTime, instructor, lesson, totalDuration]);

  const cycleSpeed = () => {
    const speeds: Array<1 | 1.25 | 1.5 | 2> = [1, 1.25, 1.5, 2];
    const nextIdx = (speeds.indexOf(playbackSpeed) + 1) % speeds.length;
    setPlaybackSpeed(speeds[nextIdx]);
  };

  return (
    <div className="bg-slate-900 rounded-xl overflow-hidden border border-slate-800">
      {/* 16:9 Lecture Canvas Stage */}
      <div className="relative aspect-video bg-slate-950">
        <canvas
          ref={canvasRef}
          onClick={() => setIsPlaying((p) => !p)}
          aria-label={`Interactive lecture board for ${lesson.title}`}
          className="w-full h-full block cursor-pointer"
        />

        {/* Centered Play Overlay when paused at start */}
        {!isPlaying && currentTime === 0 && (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-950/35 pointer-events-none">
            <div className="flex items-center gap-3 px-5 py-3 rounded-lg bg-emerald-700 text-white font-semibold text-sm shadow-lg">
              <Play className="w-4 h-4 fill-current" aria-hidden="true" />
              <span>Play Video Lecture</span>
            </div>
          </div>
        )}

        {/* Closed Captions Bar */}
        {showCaptions && (
          <div className="absolute bottom-4 inset-x-4 flex justify-center pointer-events-none">
            <div className="bg-slate-950/85 text-slate-100 text-xs sm:text-sm px-4 py-2 rounded-md border border-slate-700/70 max-w-2xl text-center">
              {activeChapter.caption}
            </div>
          </div>
        )}
      </div>

      {/* Player Controls Bar */}
      <div className="px-4 py-3 bg-slate-900 border-t border-slate-800 space-y-3">
        {/* Scrubber */}
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-slate-300 tabular-nums w-11">
            {formatClock(currentTime)}
          </span>
          <input
            type="range"
            min={0}
            max={totalDuration}
            step={1}
            value={Math.floor(currentTime)}
            aria-label="Seek lecture timeline"
            onChange={(e) => setCurrentTime(Number(e.target.value))}
            className="flex-1 h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
          />
          <span className="font-mono text-xs text-slate-400 tabular-nums w-11 text-right">
            {formatClock(totalDuration)}
          </span>
        </div>

        {/* Action Buttons Row */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold transition-colors cursor-pointer min-h-[40px]"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  <span>{currentTime > 0 && currentTime < totalDuration ? 'Resume' : 'Play'}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setCurrentTime(0);
                setIsPlaying(true);
              }}
              aria-label="Restart lecture"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={cycleSpeed}
              aria-label={`Playback speed ${playbackSpeed}x`}
              className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono text-xs tabular-nums transition-colors cursor-pointer min-h-[40px]"
            >
              {playbackSpeed}x
            </button>

            <button
              type="button"
              onClick={() => setShowCaptions((c) => !c)}
              aria-pressed={showCaptions}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer min-h-[40px] ${
                showCaptions
                  ? 'bg-slate-700 text-white'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <Subtitles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Captions</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleComplete}
            aria-pressed={isCompleted}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer min-h-[40px] ${
              isCompleted
                ? 'bg-emerald-950 text-emerald-300 border border-emerald-700'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            <span>{isCompleted ? 'Completed' : 'Mark Complete'}</span>
          </button>
        </div>

        {/* Clickable Chapters Strip */}
        <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-400 mr-1">Chapters:</span>
          {lesson.chapters.map((ch) => {
            const isCurrent = activeChapter.timeLabel === ch.timeLabel;
            return (
              <button
                key={ch.timeLabel}
                type="button"
                onClick={() => setCurrentTime(ch.seconds)}
                className={`px-2.5 py-1.5 rounded-md text-xs transition-colors cursor-pointer whitespace-nowrap ${
                  isCurrent
                    ? 'bg-slate-700 text-white font-medium'
                    : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <span className="font-mono text-emerald-400 mr-1.5 tabular-nums">
                  {ch.timeLabel}
                </span>
                {ch.topic}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
