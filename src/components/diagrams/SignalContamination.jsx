// 채점기를 수정 범위 밖에 두어도, 입력 단계와 집계 단계의 오류가 신호에 섞였다. 두 평가는 사후 감사에서 무효 처리.
const BOXES = ['입력 파일', '조사 실행', '판정·증거', '결정적 채점', '결과 집계'];
const BW = 128, GAP = 25, X0 = 10, BY = 160, BH = 70;
const cx = (i) => X0 + i * (BW + GAP) + BW / 2;

export default function SignalContamination() {
  const text = 'var(--cds-text-primary)';
  const crit = 'var(--cds-chart-status-critical)';
  const tag = (x, w, l1, l2, anchorX) => (
    <g>
      <rect x={x} y="40" width={w} height="74" rx="8" fill={crit} />
      <text x={x + w / 2} y="70" textAnchor="middle" fill="var(--surface)" fontSize="20" fontWeight="600">{l1}</text>
      <text x={x + w / 2} y="98" textAnchor="middle" fill="var(--surface)" fontSize="20" fontWeight="600">{l2}</text>
      <line x1={anchorX} y1="114" x2={anchorX} y2={BY} stroke={crit} strokeWidth="2.5" />
    </g>
  );
  const bx = X0 + 3 * (BW + GAP) - GAP / 2;
  return (
    <svg viewBox="0 0 760 390" role="img" aria-labelledby="sig-title sig-desc">
      <title id="sig-title">평가 신호에 섞여 든 오류</title>
      <desc id="sig-desc">입력 파일, 조사 실행, 판정과 증거, 결정적 채점, 결과 집계로 이어지는 흐름. 조사 실행 단계에서 138회 모두 파일 읽기가 막혔고, 결과 집계 단계에서 API 오류 135회가 경보로 집계됐다. 사후 감사에서 두 평가를 모두 무효 처리했다.</desc>
      <defs>
        <marker id="sig-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--cds-chart-axis)" />
        </marker>
      </defs>
      {tag(cx(1) - 120, 240, '파일 읽기 차단', '138회 모두', cx(1))}
      {tag(520, 230, 'API 오류를 경보로', '집계 135회', cx(4))}
      {BOXES.map((b, i) => (
        <g key={b}>
          <rect x={X0 + i * (BW + GAP)} y={BY} width={BW} height={BH} rx="10" fill="var(--surface)" stroke="var(--cds-chart-categorical-4)" strokeWidth="2" />
          <text x={cx(i)} y={BY + 43} textAnchor="middle" fill={text} fontSize="20" fontWeight="600">{b}</text>
          {i < 4 && <line x1={X0 + i * (BW + GAP) + BW} y1={BY + BH / 2} x2={X0 + (i + 1) * (BW + GAP) - 2} y2={BY + BH / 2} stroke="var(--cds-chart-axis)" strokeWidth="2.5" markerEnd="url(#sig-arrow)" />}
        </g>
      ))}
      <line x1={bx} y1={BY - 14} x2={bx} y2={BY + BH + 30} stroke="var(--cds-chart-axis)" strokeWidth="2" strokeDasharray="6 5" />
      <text x={bx} y={BY + BH + 54} textAnchor="middle" fill="var(--cds-text-secondary)" fontSize="20">← 고치는 범위 | 범위 밖 →</text>
      <rect x="150" y="310" width="180" height="60" rx="10" fill="var(--surface)" stroke="var(--cds-chart-categorical-4)" strokeWidth="2" />
      <text x="240" y="347" textAnchor="middle" fill={text} fontSize="20" fontWeight="600">사후 감사</text>
      <line x1="330" y1="340" x2="398" y2="340" stroke="var(--cds-chart-axis)" strokeWidth="2.5" markerEnd="url(#sig-arrow)" />
      <rect x="400" y="310" width="240" height="60" rx="10" fill={crit} />
      <text x="520" y="347" textAnchor="middle" fill="var(--surface)" fontSize="20" fontWeight="600">두 평가 모두 무효 처리</text>
    </svg>
  );
}
