// 테스트베드: ARTEX 폐루프를 모델 파일로 옮긴 구조. 정답은 봉인되어 채점기로만 가고, 채점기는 수정 범위 밖에 둔다.
export default function TestbedLoop() {
  const text = 'var(--cds-text-primary)';
  const muted = 'var(--cds-text-secondary)';
  const box = (x, label, sub) => (
    <g>
      <rect x={x} y="190" width="170" height="80" rx="10" fill="var(--surface)" stroke="var(--cds-chart-categorical-4)" strokeWidth="2" />
      <text x={x + 85} y={sub ? 225 : 237} textAnchor="middle" fill={text} fontSize="21" fontWeight="600">{label}</text>
      {sub && <text x={x + 85} y="253" textAnchor="middle" fill={muted} fontSize="20">{sub}</text>}
    </g>
  );
  return (
    <svg viewBox="0 0 760 410" role="img" aria-labelledby="tb-title tb-desc">
      <title id="tb-title">테스트베드 구조</title>
      <desc id="tb-desc">ARTEX의 폐루프를 모델 파일로 옮겼다. 출제기가 합성 패키지를 만들고 조사 에이전트가 판정과 증거를 제출하면 결정적 채점기가 봉인된 정답과 대조한다. 출제기와 조사 에이전트는 사람과 코딩 에이전트가 고치는 범위이고 채점기는 그 밖이다.</desc>
      <defs>
        <marker id="tb-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--cds-chart-axis)" />
        </marker>
        <marker id="tb-arrow-seal" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--cds-chart-categorical-3)" />
        </marker>
      </defs>
      <rect x="10" y="14" width="740" height="62" rx="10" fill="var(--cds-chart-reference-tint)" />
      <text x="380" y="52" textAnchor="middle" fill={text} fontSize="21">ARTEX: planner → worker → reporter가 그래프를 쌓는 폐루프</text>
      <line x1="245" y1="76" x2="245" y2="140" stroke="var(--cds-chart-axis)" strokeWidth="2.5" markerEnd="url(#tb-arrow)" />
      <text x="262" y="116" fill={muted} fontSize="20">대상을 모델 파일로 옮김</text>
      <rect x="8" y="142" width="462" height="160" rx="12" fill="none" stroke="var(--cds-chart-axis)" strokeWidth="2" strokeDasharray="7 6" />
      <text x="24" y="172" fill={muted} fontSize="20">사람과 코딩 에이전트가 고치는 범위</text>
      {box(20, '출제기', '위협을 숨김')}
      {box(290, '조사 에이전트', null)}
      {box(570, '결정적 채점기', '5개 조건 대조')}
      <line x1="190" y1="230" x2="288" y2="230" stroke="var(--cds-chart-axis)" strokeWidth="2.5" markerEnd="url(#tb-arrow)" />
      <text x="239" y="218" textAnchor="middle" fill={muted} fontSize="20">패키지</text>
      <line x1="460" y1="230" x2="568" y2="230" stroke="var(--cds-chart-axis)" strokeWidth="2.5" markerEnd="url(#tb-arrow)" />
      <text x="520" y="218" textAnchor="middle" fill={muted} fontSize="20">제출</text>
      <text x="655" y="298" textAnchor="middle" fill={muted} fontSize="20">고치는 범위 밖</text>
      <path d="M105 270 C105 372, 655 372, 655 312" fill="none" stroke="var(--cds-chart-categorical-3)" strokeWidth="2.5" strokeDasharray="8 6" markerEnd="url(#tb-arrow-seal)" />
      <text x="380" y="396" textAnchor="middle" fill={text} fontSize="20">봉인된 정답 (조사 에이전트는 보지 못함)</text>
    </svg>
  );
}
