// vmclock disruption_marker 동작. 출처: include/uapi/linux/vmclock-abi.h, QEMU hw/acpi/vmclock.c(post_load → vmclock_update_guest),
// 랩 실측: 마이그레이션 1회에 marker 188→189, seq_count 376→378. 단순 정지(stop/cont)에서는 변화 없음.
export default function VmclockMechanism() {
  const ink = 'var(--cds-text-primary)';
  const muted = 'var(--cds-text-secondary)';
  const axis = 'var(--cds-chart-axis)';
  const grid = 'var(--cds-chart-grid)';
  const tint = 'var(--cds-chart-reference-tint)';
  const c1 = 'var(--cds-chart-categorical-1)';
  const c3 = 'var(--cds-chart-categorical-3)';
  const crit = 'var(--cds-chart-status-critical)';
  const reads = [
    { x: 250, v: '188' }, { x: 320, v: '188' }, { x: 390, v: '188' },
    { x: 580, v: '189', hit: true }, { x: 660, v: '189' },
  ];
  return (
    <svg viewBox="0 0 760 560" role="img" aria-labelledby="vmc-title vmc-desc">
      <title id="vmc-title">vmclock disruption_marker가 마이그레이션에서만 바뀌는 이유</title>
      <desc id="vmc-desc">
        원본 호스트의 vmclock 페이지 상태가 마이그레이션 스트림으로 대상 호스트에 옮겨지고, 대상 호스트가 상태를 복원할 때 seq_count를 홀수로 올리고
        disruption_marker를 바꾼 뒤 seq_count를 짝수로 되돌립니다. 게스트는 이 페이지를 읽다가 값이 바뀐 것을 보고 마이그레이션을 감지합니다.
        같은 호스트에서 멈췄다 재개하는 정지에는 상태 복원 단계가 없어 marker가 그대로입니다.
      </desc>
      <defs>
        <marker id="vmc-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 Z" fill={axis} />
        </marker>
      </defs>

      {/* 원본 호스트 */}
      <rect x="20" y="20" width="250" height="200" rx="10" fill="none" stroke={axis} strokeWidth="2" />
      <text x="40" y="54" fill={ink} fontSize="21" fontWeight="700">원본 호스트</text>
      <rect x="40" y="76" width="210" height="120" rx="8" fill={tint} />
      <text x="56" y="108" fill={muted} fontSize="20">vmclock 페이지</text>
      <text x="56" y="142" fill={ink} fontSize="20">seq 376</text>
      <text x="56" y="174" fill={ink} fontSize="20">marker 188</text>

      {/* 전송 화살표 */}
      <line x1="276" y1="136" x2="388" y2="136" stroke={axis} strokeWidth="2.5" markerEnd="url(#vmc-arrow)" />
      <text x="332" y="118" textAnchor="middle" fill={muted} fontSize="20">상태 전송</text>

      {/* 대상 호스트 */}
      <rect x="394" y="20" width="346" height="200" rx="10" fill="none" stroke={c1} strokeWidth="2.5" />
      <text x="414" y="54" fill={ink} fontSize="21" fontWeight="700">대상 호스트: 상태 복원</text>
      <text x="414" y="92" fill={ink} fontSize="20">① post_load 호출</text>
      <text x="414" y="126" fill={ink} fontSize="20">② seq 377 (홀수 = 갱신 중)</text>
      <text x="414" y="160" fill={c1} fontSize="20" fontWeight="700">③ marker 188 → 189</text>
      <text x="414" y="194" fill={ink} fontSize="20">④ seq 378 (짝수 = 완료)</text>

      {/* 게스트 읽기 타임라인 */}
      <text x="20" y="282" fill={ink} fontSize="21" fontWeight="700">게스트</text>
      <text x="20" y="310" fill={muted} fontSize="20">10ms 읽기</text>
      <rect x="440" y="252" width="90" height="100" fill={tint} />
      <text x="485" y="342" textAnchor="middle" fill={muted} fontSize="20">정지</text>
      <line x1="210" x2="740" y1="296" y2="296" stroke={grid} strokeWidth="2" />
      {reads.map((r) => (
        <g key={r.x}>
          <circle cx={r.x} cy="296" r="7" fill={r.hit ? crit : axis} stroke="var(--surface)" strokeWidth="2" />
          <text x={r.x} y="276" textAnchor="middle" fill={r.hit ? crit : ink} fontSize="20" fontWeight={r.hit ? 700 : 400}>{r.v}</text>
        </g>
      ))}
      <text x="548" y="336" fill={crit} fontSize="20">값 변화 = 감지</text>
      <text x="210" y="384" fill={muted} fontSize="20">seq가 홀수거나 읽는 사이 바뀌면 다시 읽음</text>

      {/* 대조: 단순 정지 */}
      <rect x="20" y="420" width="720" height="120" rx="10" fill="none" stroke={c3} strokeWidth="2" strokeDasharray="8 6" />
      <text x="40" y="456" fill={ink} fontSize="21" fontWeight="700">단순 정지 (같은 호스트에서 stop → cont)</text>
      <text x="40" y="490" fill={ink} fontSize="20">상태 복원 단계가 없음 → marker 188 그대로</text>
      <text x="40" y="522" fill={muted} fontSize="20">랩 실측: 마이그레이션 131/131 감지, 정지 오탐 0/211</text>
    </svg>
  );
}
