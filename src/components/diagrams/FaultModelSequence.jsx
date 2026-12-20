// lost-update 결함 모델(ips/model.py, scope=trigger-dir)이 정상 ACK를 드롭하는 순서.
// ① peer→VM 재전송(트리거) → 그 방향만 검증 경로로 hold. ② hold 중 VM→peer 응답 데이터는 가속 경로로 지나가 검증 경로 기록(db) 미갱신.
// ③ 그 응답을 확인하는 peer→VM ACK가 검증 경로에서 db 기준 범위 밖 → 드롭. 대량 전송(peer→VM)은 ②가 순수 ACK뿐이라 어긋남이 없음.
const XP = 90;    // peer
const XD0 = 290;  // 장비 왼쪽
const XD1 = 470;  // 장비 오른쪽
const XV = 670;   // VM
const Y1 = 140;
const Y2 = 236;
const Y3 = 332;

export default function FaultModelSequence() {
  const ink = 'var(--cds-text-primary)';
  const muted = 'var(--cds-text-secondary)';
  const axis = 'var(--cds-chart-axis)';
  const tint = 'var(--cds-chart-reference-tint)';
  const c1 = 'var(--cds-chart-categorical-1)';
  const c2 = 'var(--cds-chart-categorical-2)';
  const crit = 'var(--cds-chart-status-critical)';
  const XC = (XD0 + XD1) / 2;
  return (
    <svg viewBox="0 0 760 560" role="img" aria-labelledby="fms-title fms-desc">
      <title id="fms-title">lost-update 결함 모델이 정상 ACK를 드롭하는 순서</title>
      <desc id="fms-desc">
        첫째, peer가 보낸 재전송이 장비에 도착하면 장비는 peer에서 VM으로 가는 방향만 검증 경로로 넘깁니다. 둘째, 그 사이 VM의 응답 데이터는 가속 경로로 지나가고,
        검증 경로의 seq 기록은 갱신되지 않습니다. 셋째, 그 응답을 확인하는 peer의 정상 ACK가 검증 경로에서 범위 밖으로 판정되어 드롭됩니다.
        대량 전송처럼 반대 방향이 순수 ACK뿐이면 둘째 단계에서 seq가 전진하지 않아 차단이 생기지 않습니다.
      </desc>
      <defs>
        <marker id="fms-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 Z" fill={axis} />
        </marker>
      </defs>

      {/* 레인 */}
      <text x={XP} y="34" textAnchor="middle" fill={ink} fontSize="21" fontWeight="700">peer</text>
      <text x={XC} y="34" textAnchor="middle" fill={ink} fontSize="21" fontWeight="700">보안 장비 (결함 모델)</text>
      <text x={XV} y="34" textAnchor="middle" fill={ink} fontSize="21" fontWeight="700">VM</text>
      <line x1={XP} y1="50" x2={XP} y2="400" stroke={axis} strokeWidth="1.5" strokeDasharray="4 5" />
      <line x1={XV} y1="50" x2={XV} y2="400" stroke={axis} strokeWidth="1.5" strokeDasharray="4 5" />
      <rect x={XD0} y="50" width={XD1 - XD0} height="350" rx="8" fill={tint} />
      {/* hold 구간 (peer→VM 방향이 검증 경로에 머무는 시간) */}
      <rect x={XD0 + 8} y={Y1 + 14} width={XD1 - XD0 - 16} height={Y3 - Y1 + 4} rx="6" fill="none" stroke={c1} strokeWidth="2.5" strokeDasharray="7 5" />
      <text x={XC} y={Y1 + 42} textAnchor="middle" fill={muted} fontSize="20">hold 구간</text>

      {/* ① 재전송 */}
      <line x1={XP} y1={Y1} x2={XV - 4} y2={Y1} stroke={c2} strokeWidth="3" markerEnd="url(#fms-arrow)" />
      <text x={XP + 6} y={Y1 - 14} fill={ink} fontSize="20">① 재전송·SACK</text>
      <text x={XC} y={Y1 - 14} textAnchor="middle" fill={muted} fontSize="20">검증 경로로 전환</text>

      {/* ② 응답 데이터 */}
      <line x1={XV} y1={Y2} x2={XP + 4} y2={Y2} stroke={c2} strokeWidth="3" markerEnd="url(#fms-arrow)" />
      <text x={XV - 6} y={Y2 - 14} textAnchor="end" fill={ink} fontSize="20">② 응답 데이터</text>
      <text x={XC} y={Y2 - 14} textAnchor="middle" fill={muted} fontSize="20">가속 경로로 통과</text>
      <text x={XC} y={Y2 + 32} textAnchor="middle" fill={crit} fontSize="20" fontWeight="700">seq 기록 누락</text>

      {/* ③ 정상 ACK 드롭 */}
      <line x1={XP} y1={Y3} x2={XD0 + 20} y2={Y3} stroke={c2} strokeWidth="3" />
      <g stroke={crit} strokeWidth="4" strokeLinecap="round">
        <line x1={XD0 + 22} y1={Y3 - 12} x2={XD0 + 46} y2={Y3 + 12} />
        <line x1={XD0 + 22} y1={Y3 + 12} x2={XD0 + 46} y2={Y3 - 12} />
      </g>
      <text x={XP + 6} y={Y3 - 14} fill={ink} fontSize="20">③ ②에 대한 ACK</text>
      <text x={XC} y={Y3 + 50} textAnchor="middle" fill={crit} fontSize="20" fontWeight="700">범위 밖 → 드롭</text>

      {/* 트래픽별 대비 */}
      <rect x="20" y="424" width="350" height="120" rx="8" fill="none" stroke={axis} strokeWidth="2" />
      <text x="40" y="454" fill={ink} fontSize="20" fontWeight="700">요청-응답</text>
      <text x="40" y="486" fill={muted} fontSize="20">②에 응답 데이터가 있음</text>
      <text x="40" y="518" fill={ink} fontSize="20">→ 차단 5회 중 5회</text>
      <rect x="390" y="424" width="350" height="120" rx="8" fill="none" stroke={axis} strokeWidth="2" />
      <text x="410" y="454" fill={ink} fontSize="20" fontWeight="700">대량 전송 peer→VM</text>
      <text x="410" y="486" fill={muted} fontSize="20">②가 순수 ACK뿐 (seq 그대로)</text>
      <text x="410" y="518" fill={ink} fontSize="20">→ 차단 0</text>
    </svg>
  );
}
