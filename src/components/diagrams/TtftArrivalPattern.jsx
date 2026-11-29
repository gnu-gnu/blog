// kanana-2-3b-instruct, vLLM v0.31.0, 입력 2,000 / 출력 500 고정. P95 TTFT(ms).
// closed-loop은 동시성, Poisson은 Little's Law로 계산한 시스템 안 평균 요청 수(처리량 × 평균 E2E).
// 원자료: /data/llm-serving-capacity-model/closed-loop.csv, poisson.csv
const SERIES = [
  {
    key: 'rtx-closed', color: 'var(--cds-chart-categorical-1)', dash: '8 7',
    pts: [[1, 81], [2, 118], [4, 212], [8, 369], [16, 699], [32, 1344], [64, 2416], [128, 5407], [256, 12601]],
  },
  {
    key: 'rtx-poisson', color: 'var(--cds-chart-categorical-1)',
    pts: [[7.1, 112], [23.0, 162], [30.4, 189], [43.4, 214], [62.7, 260], [166.3, 7229]],
    label: 'RTX PRO 6000',
  },
  {
    key: 'gb10-closed', color: 'var(--cds-chart-categorical-2)', dash: '8 7',
    pts: [[1, 245], [2, 419], [4, 785], [8, 2446], [16, 2598], [32, 5276], [64, 11444], [128, 34369]],
  },
  {
    key: 'gb10-poisson', color: 'var(--cds-chart-categorical-2)',
    pts: [[3.4, 321], [8.5, 385], [13.9, 587], [30.9, 1003], [76.7, 4930]],
    label: 'GB10',
  },
];
const X0 = 110, X1 = 720, Y0 = 70, Y1 = 430;
const lx = (n) => X0 + (Math.log2(n) / 8) * (X1 - X0);
const LO = Math.log10(50), HI = Math.log10(40000);
const ly = (v) => Y1 - ((Math.log10(v) - LO) / (HI - LO)) * (Y1 - Y0);

export default function TtftArrivalPattern() {
  const text = 'var(--cds-text-primary)';
  const muted = 'var(--cds-text-secondary)';
  const grid = 'var(--cds-chart-grid)';
  const axis = 'var(--cds-chart-axis)';
  return (
    <svg viewBox="0 0 760 540" role="img" aria-labelledby="tap-title tap-desc">
      <title id="tap-title">도착 방식별 P95 TTFT</title>
      <desc id="tap-desc">
        RTX PRO 6000은 closed-loop에서 동시성 32일 때 P95 TTFT 1.3초였지만 Poisson에서는 시스템 안 요청 약 63개까지 260 ms였습니다.
        GB10은 closed-loop 동시성 8에서 2.4초, Poisson에서는 약 14개까지 587 ms였습니다.
      </desc>
      <line x1="20" x2="64" y1="28" y2="28" stroke={muted} strokeWidth="4" />
      <text x="74" y="35" fill={muted} fontSize="20">Poisson (도착 분산)</text>
      <line x1="300" x2="344" y1="28" y2="28" stroke={muted} strokeWidth="3" strokeDasharray="8 7" />
      <text x="354" y="35" fill={muted} fontSize="20">closed-loop (묶음 도착)</text>

      {[100, 1000, 10000].map((v) => (
        <g key={v}>
          <line x1={X0} x2={X1} y1={ly(v)} y2={ly(v)} stroke={grid} strokeWidth="1" />
          <text x={X0 - 12} y={ly(v) + 7} textAnchor="end" fill={muted} fontSize="20">{v >= 1000 ? `${v / 1000}초` : `${v}ms`}</text>
        </g>
      ))}
      <line x1={X0} x2={X1} y1={ly(1000)} y2={ly(1000)} stroke={text} strokeWidth="2" strokeDasharray="3 5" />
      <text x={X0 + 10} y={ly(1000) - 10} fill={text} fontSize="20">SLO 1초</text>
      <line x1={X0} x2={X0} y1={Y0} y2={Y1} stroke={axis} strokeWidth="2" />
      <line x1={X0} x2={X1} y1={Y1} y2={Y1} stroke={axis} strokeWidth="2" />
      {[1, 4, 16, 64, 256].map((n) => (
        <text key={n} x={lx(n)} y={Y1 + 32} textAnchor="middle" fill={muted} fontSize="20">{n}</text>
      ))}
      <text x={(X0 + X1) / 2} y={Y1 + 68} textAnchor="middle" fill={muted} fontSize="20">시스템 안 동시 요청 수 (로그 축)</text>

      {SERIES.map((s) => {
        const d = s.pts.map(([n, v], i) => `${i ? 'L' : 'M'}${lx(n).toFixed(1)} ${ly(v).toFixed(1)}`).join(' ');
        return (
          <g key={s.key}>
            <path d={d} fill="none" stroke={s.color} strokeWidth={s.dash ? 3 : 4.5} strokeDasharray={s.dash || undefined} opacity={s.dash ? 0.75 : 1} />
            {!s.dash && s.pts.map(([n, v]) => (
              <circle key={n} cx={lx(n)} cy={ly(v)} r="5.5" fill={s.color} stroke="var(--surface)" strokeWidth="1.5" />
            ))}
          </g>
        );
      })}
      <text x={lx(64) + 8} y={ly(130)} fill="var(--cds-chart-categorical-1)" fontSize="21" fontWeight="700">RTX PRO 6000</text>
      <text x={lx(13.9) + 4} y={ly(587) + 34} textAnchor="middle" fill="var(--cds-chart-categorical-2)" fontSize="21" fontWeight="700">GB10</text>
    </svg>
  );
}
