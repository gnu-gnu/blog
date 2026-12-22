// 왼쪽: 증거 코드 초안 63개 중 변형 사례 검사를 통과한 1개. 오른쪽: 별도의 분석기 일반화 7사이클 → 후보 12개 → 채택 0개.
export default function SkillReuse() {
  const text = 'var(--cds-text-primary)';
  const muted = 'var(--cds-text-secondary)';
  const cells = [];
  for (let i = 0; i < 63; i++) {
    const c = i % 9, r = Math.floor(i / 9);
    cells.push(<rect key={i} x={30 + c * 36} y={100 + r * 36} width="28" height="28" rx="4"
      fill={i === 62 ? 'var(--cds-chart-categorical-3)' : 'var(--cds-chart-reference-tint)'}
      stroke={i === 62 ? 'none' : 'var(--cds-chart-axis)'} strokeWidth="1" />);
  }
  const step = (y, label, critical) => (
    <g>
      <rect x="440" y={y} width="290" height="62" rx="10"
        fill={critical ? 'var(--cds-chart-status-critical)' : 'var(--surface)'}
        stroke={critical ? 'none' : 'var(--cds-chart-categorical-4)'} strokeWidth="2" />
      <text x="585" y={y + 39} textAnchor="middle" fill={critical ? 'var(--surface)' : text} fontSize="22" fontWeight="600">{label}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 760 450" role="img" aria-labelledby="skill-title skill-desc">
      <title id="skill-title">증거 코드 재사용과 분석기 일반화</title>
      <desc id="skill-desc">증거 코드 초안 63개 중 62개는 한 사건에 고정되어 있었고 변형 사례 검사를 통과한 것은 1개. 별도로 7사이클 동안 분석기 후보 12개를 만들었으나 채택 0개.</desc>
      <defs>
        <marker id="skill-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--cds-chart-axis)" />
        </marker>
      </defs>
      <text x="30" y="40" fill={text} fontSize="22" fontWeight="600">증거 코드 초안 63개</text>
      <text x="30" y="72" fill={muted} fontSize="20">변형 사례에서 다시 써 보면</text>
      {cells}
      <text x="30" y="378" fill={muted} fontSize="20">회색 62개: 한 사건의 텐서 이름에 고정</text>
      <text x="30" y="408" fill={text} fontSize="20" fontWeight="600">초록 1개: 변형 사례 검사 통과</text>
      <line x1="400" y1="20" x2="400" y2="420" stroke="var(--cds-chart-grid)" />
      <text x="440" y="40" fill={text} fontSize="22" fontWeight="600">분석기로 일반화 (별도 시도)</text>
      {step(90, '7사이클', false)}
      <line x1="585" y1="152" x2="585" y2="196" stroke="var(--cds-chart-axis)" strokeWidth="2.5" markerEnd="url(#skill-arrow)" />
      {step(200, '분석기 후보 12개', false)}
      <line x1="585" y1="262" x2="585" y2="306" stroke="var(--cds-chart-axis)" strokeWidth="2.5" markerEnd="url(#skill-arrow)" />
      {step(310, '채택 0개', true)}
    </svg>
  );
}
