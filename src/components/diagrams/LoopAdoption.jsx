// 안쪽 루프(조사 에이전트가 만든 변경)와 바깥 루프(사람 + 코딩 에이전트)의 채택 비교.
export default function LoopAdoption() {
  const text = 'var(--cds-text-primary)';
  const muted = 'var(--cds-text-secondary)';
  return (
    <svg viewBox="0 0 760 360" role="img" aria-labelledby="loop-title loop-desc">
      <title id="loop-title">안쪽 루프와 바깥 루프의 채택 비교</title>
      <desc id="loop-desc">바깥 루프(사람과 코딩 에이전트)에서 채택된 변경이 모두 나왔고, 안쪽 루프에서 조사 에이전트가 만든 반례 메모와 분석기 변환은 채택 0건.</desc>
      <rect x="10" y="10" width="740" height="340" rx="16" fill="var(--cds-chart-reference-tint)" stroke="var(--cds-chart-categorical-4)" strokeWidth="2.5" />
      <text x="34" y="50" fill={text} fontSize="22" fontWeight="600">바깥 루프 · 사람 + 코딩 에이전트</text>
      <rect x="34" y="68" width="300" height="40" rx="20" fill="var(--cds-chart-categorical-4)" />
      <text x="184" y="95" textAnchor="middle" fill="var(--surface)" fontSize="20" fontWeight="600">채택된 변경은 모두 여기서</text>
      <text x="360" y="95" fill={muted} fontSize="20">회복 경로, 결정적 규칙, 파이프라인</text>
      <rect x="60" y="140" width="640" height="180" rx="14" fill="var(--surface)" stroke="var(--cds-chart-axis)" strokeWidth="2" strokeDasharray="7 6" />
      <text x="84" y="180" fill={text} fontSize="22" fontWeight="600">안쪽 루프 · 조사 에이전트</text>
      <text x="84" y="222" fill={muted} fontSize="20">반례 메모 (1절)</text>
      <text x="84" y="256" fill={muted} fontSize="20">증거 코드의 분석기 변환 (4절)</text>
      <rect x="84" y="272" width="150" height="36" rx="18" fill="var(--cds-chart-status-critical)" />
      <text x="159" y="297" textAnchor="middle" fill="var(--surface)" fontSize="20" fontWeight="600">채택 0건</text>
    </svg>
  );
}
