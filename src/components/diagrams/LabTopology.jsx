// 랩 구성: peer — router(보안 장비 역할 + 캡처①) — bridge — tap-src/tap-dst(캡처②③) — 원본/대상 QEMU.
// 장비(라우터) 시야에서는 두 위치 재전송이 일반 재전송과 같고, tap을 나눠 캡처해야 구분된다.
export default function LabTopology() {
  const ink = 'var(--cds-text-primary)';
  const muted = 'var(--cds-text-secondary)';
  const axis = 'var(--cds-chart-axis)';
  const tint = 'var(--cds-chart-reference-tint)';
  const c1 = 'var(--cds-chart-categorical-1)';
  const c3 = 'var(--cds-chart-categorical-3)';
  const box = (x, y, w, h, stroke = axis, fill = 'none') => (
    <rect x={x} y={y} width={w} height={h} rx="8" fill={fill} stroke={stroke} strokeWidth="2" />
  );
  return (
    <svg viewBox="0 0 760 420" role="img" aria-labelledby="lt-title lt-desc">
      <title id="lt-title">실험 랩 구성과 캡처 지점</title>
      <desc id="lt-desc">
        peer와 VM 사이 라우터에 IPS 모사기와 conntrack을 두고 캡처했습니다. 라우터 뒤 브리지에 원본 QEMU의 tap-src와 대상 QEMU의 tap-dst가 붙고,
        두 tap을 따로 캡처했습니다. 라우터에서는 같은 seq 재전송이 일반 재전송으로 보이고, 두 tap을 나눠 봐야 원본 쪽과 새 위치에서 한 번씩 관측된 것을 알 수 있습니다.
      </desc>

      {/* 윗줄: peer — router — bridge */}
      {box(20, 40, 120, 70)}
      <text x="80" y="82" textAnchor="middle" fill={ink} fontSize="21" fontWeight="700">peer</text>

      <line x1="140" y1="75" x2="230" y2="75" stroke={axis} strokeWidth="2.5" />
      <text x="185" y="62" textAnchor="middle" fill={muted} fontSize="20">RTT</text>

      {box(230, 20, 300, 110, c1, tint)}
      <text x="380" y="54" textAnchor="middle" fill={ink} fontSize="21" fontWeight="700">라우터 (보안 장비 역할)</text>
      <text x="380" y="86" textAnchor="middle" fill={ink} fontSize="20">IPS 모사기 · conntrack</text>
      <text x="380" y="114" textAnchor="middle" fill={muted} fontSize="20">캡처①</text>

      <line x1="530" y1="75" x2="610" y2="75" stroke={axis} strokeWidth="2.5" />
      {box(610, 40, 130, 70)}
      <text x="675" y="82" textAnchor="middle" fill={ink} fontSize="21" fontWeight="700">bridge</text>

      {/* 브리지 → 두 tap */}
      <line x1="640" y1="110" x2="455" y2="200" stroke={axis} strokeWidth="2.5" />
      <line x1="690" y1="110" x2="655" y2="200" stroke={axis} strokeWidth="2.5" />

      {box(370, 200, 170, 76)}
      <text x="455" y="232" textAnchor="middle" fill={ink} fontSize="20" fontWeight="700">tap-src</text>
      <text x="455" y="262" textAnchor="middle" fill={muted} fontSize="20">캡처②</text>
      {box(570, 200, 170, 76)}
      <text x="655" y="232" textAnchor="middle" fill={ink} fontSize="20" fontWeight="700">tap-dst</text>
      <text x="655" y="262" textAnchor="middle" fill={muted} fontSize="20">캡처③</text>

      <line x1="455" y1="276" x2="455" y2="320" stroke={axis} strokeWidth="2.5" />
      <line x1="655" y1="276" x2="655" y2="320" stroke={axis} strokeWidth="2.5" />
      {box(370, 320, 170, 64, c3)}
      <text x="455" y="360" textAnchor="middle" fill={ink} fontSize="20">원본 QEMU</text>
      {box(570, 320, 170, 64, c3)}
      <text x="655" y="360" textAnchor="middle" fill={ink} fontSize="20">대상 QEMU</text>

      {/* 시야 비교 */}
      <text x="20" y="200" fill={ink} fontSize="20" fontWeight="700">장비가 보는 것 (①)</text>
      <text x="20" y="230" fill={muted} fontSize="20">같은 seq가 한 번 더 지나가는</text>
      <text x="20" y="258" fill={muted} fontSize="20">일반 재전송</text>
      <text x="20" y="316" fill={ink} fontSize="20" fontWeight="700">tap을 나눠 봐야 보이는 것</text>
      <text x="20" y="346" fill={muted} fontSize="20">② 원본 쪽에 한 번,</text>
      <text x="20" y="374" fill={muted} fontSize="20">③ 새 위치에 한 번</text>
    </svg>
  );
}
