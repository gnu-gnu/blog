// GB10, kanana-2-3b-instruct, Poisson 도착률 스윕 중 vLLM num_requests_running (1초 수집, 직전 10초 평균을 5초마다).
// 같은 구간에서 waiting은 세 도착률 모두 0이었다. 원자료: /data/llm-serving-capacity-model/gb10-poisson-engine-metrics.csv
const SERIES = [
  { lam: '0.20', ttft: '321 ms', color: 'var(--cds-chart-categorical-3)', w: 3,
    v: [0, 0, 0, 0, 0.5, 1.4, 2.6, 3.9, 4.8, 4.9, 4.1, 3.2, 2.0, 1.3, 1.8, 2.4, 3.4, 3.8, 3.1, 3.9, 4.8, 4.8, 5.4, 3.9, 2.2, 2.0, 1.3, 1.1, 1.2, 1.9, 3.1, 4.0, 4.9, 4.7, 3.8, 3.6, 3.8] },
  { lam: '0.55', ttft: '587 ms', color: 'var(--cds-chart-categorical-2)', w: 3.5,
    v: [0, 0, 0, 0.1, 1.2, 3.8, 6.4, 7.6, 8.0, 8.1, 8.0, 9.0, 10.2, 9.5, 8.3, 7.2, 7.2, 8.2, 9.9, 12.5, 13.6, 12.7, 13.2, 14.7, 16.1, 16.2, 15.5, 18.3, 22.2, 23.8, 22.6, 20.2, 19.5, 18.9, 17.4, 17.2, 18.2] },
  { lam: '0.85', ttft: '4.9초', color: 'var(--cds-chart-categorical-1)', w: 5,
    v: [0, 0, 0, 0.1, 2.1, 5.8, 8.7, 11.9, 15.9, 17.2, 16.3, 17.7, 21.2, 24.1, 25.2, 26.8, 30.4, 34.9, 41.5, 46.9, 48.1, 48.5, 53.2, 60.0, 65.4, 70.9, 74.4, 76.5, 79.3, 82.5, 85.5, 88.0, 90.5, 95.0, 100.9, 105.0, 107.6] },
];
const X0 = 90, X1 = 560, Y0 = 40, Y1 = 380;
const lx = (t) => X0 + (t / 180) * (X1 - X0);
const ly = (v) => Y1 - (v / 120) * (Y1 - Y0);
const LABEL_DY = { '0.20': -6, '0.55': -22, '0.85': 0 };

export default function RunningTrend() {
  const muted = 'var(--cds-text-secondary)';
  const grid = 'var(--cds-chart-grid)';
  const axis = 'var(--cds-chart-axis)';
  return (
    <svg viewBox="0 0 760 470" role="img" aria-labelledby="rt-title rt-desc">
      <title id="rt-title">GB10 도착률별 실행 중 요청 수</title>
      <desc id="rt-desc">
        λ 0.20과 0.55 req/s에서는 실행 중 요청 수가 각각 5와 20 근처에 머물렀고, λ_max(약 0.48)를 넘긴 0.85 req/s에서는 3분 동안 108까지 계속 올랐습니다.
        세 경우 모두 waiting은 0이었습니다.
      </desc>
      <text x="20" y="24" fill={muted} fontSize="20">실행 중 요청 수 (running)</text>
      {[0, 40, 80, 120].map((v) => (
        <g key={v}>
          <line x1={X0} x2={X1} y1={ly(v)} y2={ly(v)} stroke={grid} strokeWidth="1" />
          <text x={X0 - 12} y={ly(v) + 7} textAnchor="end" fill={muted} fontSize="20">{v}</text>
        </g>
      ))}
      <line x1={X0} x2={X0} y1={Y0} y2={Y1} stroke={axis} strokeWidth="2" />
      <line x1={X0} x2={X1} y1={Y1} y2={Y1} stroke={axis} strokeWidth="2" />
      {[0, 60, 120, 180].map((t) => (
        <text key={t} x={lx(t)} y={Y1 + 32} textAnchor="middle" fill={muted} fontSize="20">{t}</text>
      ))}
      <text x={(X0 + X1) / 2} y={Y1 + 68} textAnchor="middle" fill={muted} fontSize="20">단계 시작 후 경과 (초)</text>
      {SERIES.map((s) => {
        const d = s.v.map((v, i) => `${i ? 'L' : 'M'}${lx(i * 5).toFixed(1)} ${ly(v).toFixed(1)}`).join(' ');
        const last = s.v[s.v.length - 1];
        const y = ly(last) + LABEL_DY[s.lam];
        return (
          <g key={s.lam}>
            <path d={d} fill="none" stroke={s.color} strokeWidth={s.w} strokeLinejoin="round" />
            <text x={X1 + 14} y={y} fill={s.color} fontSize="21" fontWeight="700">λ {s.lam} req/s</text>
            <text x={X1 + 14} y={y + 26} fill={muted} fontSize="20">P95 TTFT {s.ttft}</text>
          </g>
        );
      })}
    </svg>
  );
}
