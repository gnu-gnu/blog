// pre-copy 라이브 마이그레이션 단계와 랩에서 관측한 흔적. 시간축은 비례가 아니다.
// 수치: B6(1GiB/s) pre-copy 중앙값 955 ms, 메모리 스파이크 감지 중앙값 정지 933 ms 전, 평시 쓰기 37 µs.
// B1 30ms 설정 실측 정지 약 59 ms, vmclock marker 감지 지연 중앙값 재개 후 6.4 ms.
const LX = 20;            // 행 라벨
const X0 = 180;           // 타임라인 시작
const XS = 520;           // 정지 시작
const XR = 590;           // 재개
const X1 = 740;           // 끝
const ROW = { phase: 56, mem: 156, net: 266, vmc: 366 };

export default function LiveMigrationTraces() {
  const ink = 'var(--cds-text-primary)';
  const muted = 'var(--cds-text-secondary)';
  const grid = 'var(--cds-chart-grid)';
  const tint = 'var(--cds-chart-reference-tint)';
  const c1 = 'var(--cds-chart-categorical-1)';
  const c2 = 'var(--cds-chart-categorical-2)';
  const c3 = 'var(--cds-chart-categorical-3)';
  const crit = 'var(--cds-chart-status-critical)';
  const spikes = [196, 214, 236, 262, 290, 318, 350, 384, 420, 452, 480, 504];
  const spikeH = [30, 22, 34, 18, 26, 30, 20, 36, 24, 28, 38, 42];
  const lost = [534, 556, 578];
  const retrans = [604, 626, 648, 670];
  return (
    <svg viewBox="0 0 760 440" role="img" aria-labelledby="lmt-title lmt-desc">
      <title id="lmt-title">pre-copy 라이브 마이그레이션 단계별 흔적</title>
      <desc id="lmt-desc">
        반복 복사 동안 게스트의 메모리 쓰기 시간이 튀고, 정지 중 들어온 패킷은 원본 쪽에서 사라진 뒤 새 위치로 같은 seq가 재전송되며,
        재개 직후 vmclock disruption_marker가 오릅니다.
      </desc>
      {/* 정지 구간 강조 */}
      <rect x={XS} y={20} width={XR - XS} height={392} fill={tint} />
      {[ROW.mem, ROW.net, ROW.vmc].map((y) => (
        <line key={y} x1={X0} x2={X1} y1={y} y2={y} stroke={grid} strokeWidth="1.5" />
      ))}

      {/* 행 라벨 */}
      <text x={LX} y={ROW.phase + 8} fill={ink} fontSize="21" fontWeight="700">단계</text>
      <text x={LX} y={ROW.mem + 8} fill={ink} fontSize="21" fontWeight="700">메모리 쓰기</text>
      <text x={LX} y={ROW.net + 8} fill={ink} fontSize="21" fontWeight="700">peer→VM</text>
      <text x={LX} y={ROW.vmc + 8} fill={ink} fontSize="21" fontWeight="700">vmclock</text>

      {/* 단계 막대 */}
      <rect x={X0} y={ROW.phase - 22} width={XS - X0 - 4} height={44} rx="6" fill="none" stroke={c1} strokeWidth="2.5" />
      <text x={(X0 + XS) / 2} y={ROW.phase + 7} textAnchor="middle" fill={ink} fontSize="20">반복 복사 ≈ 0.95초</text>
      <rect x={XS} y={ROW.phase - 22} width={XR - XS} height={44} rx="6" fill="none" stroke={crit} strokeWidth="2.5" />
      <text x={(XS + XR) / 2} y={ROW.phase + 7} textAnchor="middle" fill={ink} fontSize="20">정지</text>
      <rect x={XR + 4} y={ROW.phase - 22} width={X1 - XR - 4} height={44} rx="6" fill="none" stroke={c3} strokeWidth="2.5" />
      <text x={(XR + X1) / 2} y={ROW.phase + 7} textAnchor="middle" fill={ink} fontSize="20">재개</text>

      {/* 메모리 쓰기 스파이크 */}
      {spikes.map((x, i) => (
        <line key={x} x1={x} x2={x} y1={ROW.mem} y2={ROW.mem - spikeH[i]} stroke={c1} strokeWidth="4" strokeLinecap="round" />
      ))}
      <text x={X0} y={ROW.mem + 36} fill={muted} fontSize="20">평시 37µs → 1~6ms, 정지 약 0.93초 전부터</text>

      {/* 네트워크: 소실과 재전송 */}
      {lost.map((x) => (
        <g key={x} stroke={crit} strokeWidth="4" strokeLinecap="round">
          <line x1={x - 8} x2={x + 8} y1={ROW.net - 8} y2={ROW.net + 8} />
          <line x1={x - 8} x2={x + 8} y1={ROW.net + 8} y2={ROW.net - 8} />
        </g>
      ))}
      {retrans.map((x) => (
        <circle key={x} cx={x} cy={ROW.net} r="8" fill={c2} stroke="var(--surface)" strokeWidth="2" />
      ))}
      <text x={X0} y={ROW.net + 7} fill={muted} fontSize="20">정지 중 도착한 패킷</text>
      <text x={556} y={ROW.net - 22} textAnchor="middle" fill={muted} fontSize="20">소실</text>
      <text x={(XR + X1) / 2} y={ROW.net + 40} textAnchor="middle" fill={muted} fontSize="20">같은 seq 재전송</text>

      {/* vmclock marker */}
      <path d={`M ${XR + 10} ${ROW.vmc - 12} L ${XR + 22} ${ROW.vmc} L ${XR + 10} ${ROW.vmc + 12} L ${XR - 2} ${ROW.vmc} Z`} fill={c3} stroke="var(--surface)" strokeWidth="2" />
      <text x={XS - 12} y={ROW.vmc + 7} textAnchor="end" fill={muted} fontSize="20">marker 증가 (재개 후 6.4ms) →</text>
    </svg>
  );
}
