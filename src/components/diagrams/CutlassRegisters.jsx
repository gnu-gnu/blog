import React from 'react';
// 밖으로 뺀 값이 레지스터에 들어갈 때와 넘칠 때
const INK = 'var(--cds-text-primary)', SUB = 'var(--cds-text-secondary)', AX = 'var(--cds-chart-axis)', ORG = 'var(--cds-chart-categorical-2)', BLUE = 'var(--cds-chart-categorical-1)';
function Panel({ x, title, n, over, note }) {
  return (
    <g>
      <text x={x + 170} y="30" textAnchor="middle" fontSize="22" fontWeight="700" fill={INK}>{title}</text>
      <rect x={x} y="48" width="340" height="132" rx="12" fill="var(--surface)" stroke={AX} strokeWidth="2" />
      <text x={x + 16} y="76" fontSize="20" fill={SUB}>레지스터 (빠름, 최대 255개)</text>
      {Array.from({ length: 16 }, (_, i) => <rect key={i} x={x + 18 + (i % 8) * 39} y={92 + Math.floor(i / 8) * 39} width="32" height="32" rx="5" fill={i < n ? BLUE : 'none'} fillOpacity="0.75" stroke={AX} strokeWidth="1.5" />)}
      <rect x={x} y="238" width="340" height="88" rx="12" fill="var(--surface)" stroke={AX} strokeWidth="2" />
      <text x={x + 16} y="266" fontSize="20" fill={SUB}>메모리 (느림)</text>
      {Array.from({ length: over }, (_, i) => <rect key={i} x={x + 18 + i * 39} y="280" width="32" height="32" rx="5" fill={ORG} stroke={AX} strokeWidth="1.5" />)}
      {over > 0 ? <g>
        <line x1={x + 60} x2={x + 60} y1="184" y2="224" stroke={ORG} strokeWidth="4" /><polygon points={`${x + 60},236 ${x + 51},222 ${x + 69},222`} fill={ORG} />
        <line x1={x + 92} x2={x + 92} y1="196" y2="236" stroke={ORG} strokeWidth="4" /><polygon points={`${x + 92},184 ${x + 83},198 ${x + 101},198`} fill={ORG} />
        <text x={x + 116} y="217" fontSize="20" fill={INK}>스필: 내려놓고 다시 읽기</text></g>
        : <text x={x + 170} y="217" textAnchor="middle" fontSize="20" fill={SUB}>스필 없음</text>}
      <text x={x + 170} y="360" textAnchor="middle" fontSize="21" fontWeight="700" fill={INK}>{note}</text>
    </g>
  );
}
export default function CutlassRegisters() {
  return (
    <svg viewBox="0 0 760 376" role="img" aria-label="기억할 값이 레지스터에 모두 들어가면 계산이 줄어 빨라질 수 있다. 넘치면 값을 느린 메모리에 내려놓았다가 다시 읽는 스필이 생겨 느려질 수 있다.">
      <Panel x={8} title="적당히 밖으로 뺐을 때" n={11} over={0} note="계산이 줄어 빨라질 수 있음" />
      <Panel x={412} title="너무 많이 뺐을 때" n={16} over={6} note="오가느라 느려질 수 있음" />
    </svg>
  );
}
