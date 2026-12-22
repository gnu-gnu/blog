// 자가진화 연구 여섯 단계(계단)와 모든 단계에 걸친 7절의 질문(띠).
const STEPS = [
  { n: 1, t: '언어적 회고', s: 'Reflexion, ExpeL' },
  { n: 2, t: '자기교정과 피드백', s: 'Huang et al., Kamoi et al.' },
  { n: 3, t: '프롬프트와 문맥', s: 'GEPA, ACE, MCE' },
  { n: 4, t: '스킬과 워크플로', s: 'Voyager, AWM, ADAS, AFlow' },
  { n: 5, t: '하네스·옵티마이저 코드', s: 'DGM, Self-Harness, STOP' },
  { n: 6, t: '과제 출제와 셀프 플레이', s: 'Absolute Zero, SESA, Autodata' },
];
const ROW = 80;
const W = 390;
const TOP = 10;

export default function SelfEvolveLadder() {
  const text = 'var(--cds-text-primary)';
  const muted = 'var(--cds-text-secondary)';
  const bandY = TOP + STEPS.length * ROW + 10;
  return (
    <svg viewBox={`0 0 760 ${bandY + 80}`} role="img" aria-labelledby="sel-title sel-desc">
      <title id="sel-title">자가진화 연구의 여섯 단계</title>
      <desc id="sel-desc">언어적 회고에서 과제 출제까지 진화 대상이 넓어지는 여섯 단계와, 모든 단계에 걸친 진화 신호의 신뢰 문제.</desc>
      {STEPS.map((st, i) => {
        const x = 10 + i * 70;
        const y = TOP + (STEPS.length - 1 - i) * ROW;
        const strong = i >= 4;
        return (
          <g key={st.n}>
            <rect x={x} y={y} width={W - (i === 5 ? 30 : 0)} height={ROW - 10} rx="8"
              fill={strong ? 'var(--cds-chart-categorical-1)' : 'var(--cds-chart-reference-tint)'}
              opacity={strong ? (i === 5 ? 1 : 0.85) : 1} />
            <text x={x + 18} y={y + 47} fill={strong ? 'var(--surface)' : text} fontSize="34" fontWeight="700">{st.n}</text>
            <text x={x + 54} y={y + 30} fill={strong ? 'var(--surface)' : text} fontSize="21" fontWeight="600">{st.t}</text>
            <text x={x + 54} y={y + 56} fill={strong ? 'var(--surface)' : muted} fontSize="20">{st.s}</text>
          </g>
        );
      })}
      <rect x="10" y={bandY} width="740" height="64" rx="8" fill="none" stroke="var(--cds-chart-categorical-3)" strokeWidth="2.5" />
      <text x="380" y={bandY + 41} textAnchor="middle" fill={text} fontSize="22" fontWeight="600">7 · 모든 단계에 걸친 질문: 진화 신호를 믿을 수 있는가</text>
    </svg>
  );
}
