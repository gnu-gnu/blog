// 홀드아웃 20쌍: 사람이 쓴 문구 vs 코치가 고친 문구. 쌍 점수는 올랐지만 상승분은 정상 경보 감소에서만 나왔고 미탐은 늘었다.
const GROUPS = [
  { l1: '정상 사례에', l2: '낸 경보', h: 12, c: 5 },
  { l1: '침해 증거', l2: '회수', h: 8, c: 8 },
  { l1: '침해를 정상으로', l2: '제출(미탐)', h: 1, c: 6, miss: true },
];
const BASE = 330;
const PLOT = 230; // 20건 = 230px

export default function CoachHoldout() {
  const text = 'var(--cds-text-primary)';
  const muted = 'var(--cds-text-secondary)';
  const human = 'var(--cds-chart-axis)';
  const coach = 'var(--cds-chart-categorical-1)';
  const y = (v, max) => BASE - (v / max) * PLOT;
  return (
    <svg viewBox="0 0 760 440" role="img" aria-labelledby="coach-title coach-desc">
      <title id="coach-title">코치가 고친 문구의 홀드아웃 결과</title>
      <desc id="coach-desc">쌍 점수 0.400에서 0.575. 정상 사례 경보 12건에서 5건, 침해 증거 회수 8건과 8건, 침해를 정상으로 제출한 미탐 1건에서 6건. 20쌍 기준.</desc>
      <rect x="20" y="14" width="18" height="18" rx="3" fill={human} />
      <text x="46" y="30" fill={muted} fontSize="20">사람이 쓴 문구</text>
      <rect x="220" y="14" width="18" height="18" rx="3" fill={coach} />
      <text x="246" y="30" fill={muted} fontSize="20">코치가 고친 문구</text>
      <line x1="20" y1={BASE} x2="190" y2={BASE} stroke="var(--cds-chart-axis)" />
      {[['0.400', 0.4, human, 40], ['0.575', 0.575, coach, 110]].map(([lab, v, col, x]) => (
        <g key={lab}>
          <rect x={x} y={y(v, 0.8)} width="56" height={BASE - y(v, 0.8)} rx="3" fill={col} />
          <text x={x + 28} y={y(v, 0.8) - 10} textAnchor="middle" fill={text} fontSize="21" fontWeight="600">{lab}</text>
        </g>
      ))}
      <text x="105" y={BASE + 34} textAnchor="middle" fill={text} fontSize="20" fontWeight="600">쌍 점수</text>
      <line x1="222" y1="70" x2="222" y2={BASE + 60} stroke="var(--cds-chart-grid)" />
      <line x1="250" y1={BASE} x2="745" y2={BASE} stroke="var(--cds-chart-axis)" />
      <text x="250" y="62" fill={muted} fontSize="20">건수 (20쌍 중)</text>
      {GROUPS.map((g, i) => {
        const gx = 262 + i * 165;
        return (
          <g key={g.l1}>
            {[['h', g.h, human, 0], ['c', g.c, g.miss ? 'var(--cds-chart-status-critical)' : coach, 64]].map(([k, v, col, dx]) => (
              <g key={k}>
                <rect x={gx + dx} y={y(v, 20)} width="56" height={Math.max(BASE - y(v, 20), 2)} rx="3" fill={col} />
                <text x={gx + dx + 28} y={y(v, 20) - 10} textAnchor="middle" fill={text} fontSize="21" fontWeight="600">{v}</text>
              </g>
            ))}
            <text x={gx + 60} y={BASE + 34} textAnchor="middle" fill={text} fontSize="20">{g.l1}</text>
            <text x={gx + 60} y={BASE + 60} textAnchor="middle" fill={text} fontSize="20">{g.l2}</text>
          </g>
        );
      })}
      <text x="380" y="428" textAnchor="middle" fill={muted} fontSize="20">점수식은 미탐을 다른 회수 실패와 구별하지 않았습니다</text>
    </svg>
  );
}
