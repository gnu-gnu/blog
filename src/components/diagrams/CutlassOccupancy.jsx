import React from 'react';
// 이름을 넣었을 때의 속도 변화(%). RTX PRO 6000, 분기 안 계산 16개, 독립 실행 2회 평균. round4/map/ortx1,2.jsonl
const X = [1, 2, 4, 8, 16, 32, 64];
const S = [
  { name: '조마다 일꾼 절반쯤이 계산', v: [49.4, 49.4, 49.2, 19.8, 5.6, 6.6, 5.3], c: 'var(--cds-chart-categorical-1)', d: '' },
  { name: '절반의 조만 통째로 계산', v: [17.6, 17.5, 17.6, 1.7, -6.7, -5.5, -7.2], c: 'var(--cds-chart-categorical-3)', d: '9 5' },
  { name: '계산할 일꾼이 없음', v: [7.2, 7.3, 7.2, -9.3, -15.9, -16.7, -17.8], c: 'var(--cds-chart-categorical-2)', d: '3 5' },
];
const fmt = (v) => `${v > 0 ? '+' : ''}${v.toFixed(1)}%`;
export default function CutlassOccupancy() {
  const L = 88, R = 650, top = 62, bot = 452, hi = 60, lo = -25;
  const x = (i) => L + 22 + (i * (R - L - 34)) / (X.length - 1);
  const y = (v) => top + ((hi - v) / (hi - lo)) * (bot - top);
  return (
    <svg viewBox="0 0 760 540" role="img" aria-label="SM 하나에 요청한 조의 수에 따른 이름의 효과. 4조까지는 세 경우 모두 빨라지고, 16조부터는 조마다 일꾼 절반쯤이 계산하는 경우만 빨라진다.">
      {[50, 25, 0, -20].map((t) => (
        <g key={t}>
          <line x1={L} x2={R} y1={y(t)} y2={y(t)} stroke={t === 0 ? 'var(--cds-chart-axis)' : 'var(--cds-chart-grid)'} strokeWidth={t === 0 ? 2 : 1} />
          <text x={L - 8} y={y(t) + 7} textAnchor="end" fontSize="24" fill="var(--cds-text-secondary)">{t === 0 ? '기준' : t > 0 ? `+${t}%` : `${t}%`}</text>
        </g>
      ))}
      <text x={6} y={28} fontSize="24" fill="var(--cds-text-secondary)">속도 변화 (위쪽이 빠름)</text>
      {X.map((w, i) => <text key={w} x={x(i)} y={bot + 34} textAnchor="middle" fontSize="24" fill="var(--cds-text-secondary)">{w}</text>)}
      <text x={(L + R) / 2} y={bot + 74} textAnchor="middle" fontSize="24" fill="var(--cds-text-secondary)">SM 하나에 요청한 조의 수</text>
      {S.map((s, k) => (
        <g key={s.name}>
          <polyline points={s.v.map((v, i) => `${x(i)},${y(v)}`).join(' ')} fill="none" stroke={s.c} strokeWidth="3" strokeDasharray={s.d} strokeLinejoin="round" />
          {s.v.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r="5" fill={s.c} stroke="var(--surface)" strokeWidth="2"><title>{`${s.name}, ${X[i]}조: ${fmt(v)}`}</title></circle>)}
          <text x={x(0) - 4} y={y(s.v[0]) - 12} fontSize="24" fill="var(--cds-text-primary)">{fmt(s.v[0])}</text>
          <line x1={392} x2={432} y1={130 + k * 34} y2={130 + k * 34} stroke={s.c} strokeWidth="3" strokeDasharray={s.d} />
          <text x={442} y={138 + k * 34} fontSize="24" fill="var(--cds-text-primary)">{s.name}</text>
          <text x={x(6) + 12} y={y(s.v[6]) + 7} fontSize="24" fill="var(--cds-text-primary)">{fmt(s.v[6])}</text>
        </g>
      ))}
    </svg>
  );
}
