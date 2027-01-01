import React from 'react';
// 어텐션 커널에서 타일이 지나가는 길: 기준 / cutlass 이름 / 이름 + 분기 복원
const INK = 'var(--cds-text-primary)', SUB = 'var(--cds-text-secondary)', BLUE = 'var(--cds-chart-categorical-1)', ORG = 'var(--cds-chart-categorical-2)';
const Box = ({ x, y, t, stroke = 'var(--cds-chart-axis)', w = 2, dash }) => (
  <g><rect x={x} y={y} width="150" height="44" rx="8" fill="var(--surface)" stroke={stroke} strokeWidth={w} strokeDasharray={dash} />
    <text x={x + 75} y={y + 29} textAnchor="middle" fontSize="20" fill={dash ? SUB : INK}>{t}</text></g>
);
const Head = ({ x, y, c, left }) => <polygon fill={c} points={left ? `${x},${y} ${x + 12},${y - 7} ${x + 12},${y + 7}` : `${x},${y} ${x - 7},${y - 12} ${x + 7},${y - 12}`} />;
const Down = ({ x, a, b, c = SUB, w = 2 }) => <g><line x1={x} x2={x} y1={a} y2={b - 10} stroke={c} strokeWidth={w} /><Head x={x} y={b} c={c} /></g>;
function Col({ x, title, skip, time, diff }) {
  const c = x + 81;
  return (
    <g>
      <text x={c} y="28" textAnchor="middle" fontSize="21" fontWeight="700" fill={INK}>{title}</text>
      <Box x={x + 6} y={48} t="타일" />
      {skip ? <Down x={c} a={92} b={124} /> : <Down x={c} a={92} b={236} c={ORG} w={5} />}
      {skip ? <Box x={x + 6} y={124} t="가릴 칸 있나?" stroke={BLUE} w={3} /> : <Box x={x + 6} y={124} t="분기 없음" dash="5 5" />}
      {skip && <Down x={c} a={168} b={236} />}
      {skip && <text x={c + 10} y="206" fontSize="20" fill={SUB}>예</text>}
      <Box x={x + 6} y={236} t="가림 계산" stroke={skip ? undefined : ORG} w={skip ? 2 : 3} />
      <Down x={c} a={280} b={326} c={skip ? SUB : ORG} w={skip ? 2 : 5} />
      <Box x={x + 6} y={326} t="어텐션 계산" />
      {skip && <g>
        <path d={`M${x + 156},146 H${x + 200} V348 H${x + 168}`} fill="none" stroke={BLUE} strokeWidth="5" />
        <Head x={x + 158} y={348} c={BLUE} left />
        <text x={x + 168} y="134" fontSize="20" fill={INK}>아니오</text>
      </g>}
      <text x={c} y="408" textAnchor="middle" fontSize="24" fontWeight="700" fill={INK}>{time}</text>
      <text x={c} y="436" textAnchor="middle" fontSize="20" fill={SUB}>{diff}</text>
    </g>
  );
}
export default function CutlassMaskPath() {
  return (
    <svg viewBox="0 0 760 450" role="img" aria-label="기준 커널은 가릴 칸이 없는 타일에서 가림 계산을 건너뛴다. cutlass 이름이 붙으면 분기가 없어져 처리하는 모든 타일이 그 계산을 지나가고 1.67ms가 1.92ms로 늘어난다. 분기를 되살리면 1.70ms로 돌아온다.">
      <Col x={0} title="기준" skip time="1.67ms" diff="기준" />
      <Col x={262} title="cutlass 이름" time="1.92ms" diff="속도 -13.5%" />
      <Col x={524} title="이름 + 분기 복원" skip time="1.70ms" diff="1.66ms 대비 -2.5%" />
    </svg>
  );
}
