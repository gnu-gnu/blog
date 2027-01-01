import React from 'react';
// 가려야 하는 어텐션 표: 대각선 타일만 칸마다 확인이 필요하다
export default function CutlassTiles() {
  const S = 74, X = 96, Y = 62, INK = 'var(--cds-text-primary)', SUB = 'var(--cds-text-secondary)', AX = 'var(--cds-chart-axis)';
  const look = (r, c) => r === c ? { fill: 'var(--cds-chart-categorical-2)' } : c < r ? { fill: 'var(--cds-chart-categorical-1)', fillOpacity: 0.28 } : { fill: 'var(--surface)' };
  const L = [[1, 1, '대각선에 걸친 타일', '칸마다 가릴지 따져야 함'], [1, 0, '앞 단어만 있는 타일', '전부 참고하므로 따질 필요 없음'], [0, 1, '뒤 단어만 있는 타일', '전부 가려지므로 계산하지 않음']];
  return (
    <svg viewBox="0 0 760 380" role="img" aria-label="4×4 타일로 나눈 어텐션 표. 대각선의 타일 4개만 칸마다 가릴지 따져야 하고, 아래쪽 타일은 전부 참고하며, 위쪽 타일은 계산하지 않는다.">
      <text x={X + 2 * S} y="34" textAnchor="middle" fontSize="20" fill={SUB}>참고할 단어 →</text>
      <text x="44" y={Y + 2 * S - 10} textAnchor="middle" fontSize="20" fill={SUB}>읽는</text>
      <text x="44" y={Y + 2 * S + 16} textAnchor="middle" fontSize="20" fill={SUB}>단어 ↓</text>
      {[0, 1, 2, 3].flatMap((r) => [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} x={X + c * S} y={Y + r * S} width={S - 4} height={S - 4} rx="6" stroke={AX} strokeWidth="1.5" {...look(r, c)} />))}
      {L.map(([r, c, a, b], i) => (
        <g key={a}>
          <rect x="424" y={82 + i * 96} width="32" height="32" rx="5" stroke={AX} strokeWidth="1.5" {...look(r, c)} />
          <text x="470" y={98 + i * 96} fontSize="21" fontWeight="700" fill={INK}>{a}</text>
          <text x="470" y={126 + i * 96} fontSize="20" fill={SUB}>{b}</text>
        </g>
      ))}
    </svg>
  );
}
