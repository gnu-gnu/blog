import React from 'react';
// 내 커널에 적용할 때의 판단 순서
const INK = 'var(--cds-text-primary)', SUB = 'var(--cds-text-secondary)', AX = 'var(--cds-chart-axis)', BLUE = 'var(--cds-chart-categorical-1)', ORG = 'var(--cds-chart-categorical-2)';
const Box = ({ x, y, w, h = 62, a, b, c = AX, sw = 2 }) => <g><rect x={x} y={y} width={w} height={h} rx="10" fill="var(--surface)" stroke={c} strokeWidth={sw} /><text x={x + w / 2} y={b ? y + 27 : y + h / 2 + 7} textAnchor="middle" fontSize="20" fontWeight="700" fill={INK}>{a}</text>{b && <text x={x + w / 2} y={y + 51} textAnchor="middle" fontSize="20" fill={SUB}>{b}</text>}</g>;
const V = ({ x, a, b }) => <g><line x1={x} x2={x} y1={a} y2={b - 10} stroke={SUB} strokeWidth="2.5" /><polygon points={`${x},${b} ${x - 7},${b - 12} ${x + 7},${b - 12}`} fill={SUB} /></g>;
export default function CutlassDecision() {
  return (
    <svg viewBox="0 0 760 478" role="img" aria-label="판단 순서. 이름에 cutlass가 있는지 확인하고, 이름만 바꾼 두 벌의 속도와 계산 결과를 실제 입력으로 비교한다. 빨라지면 넣고, 차이가 없으면 그대로 두고, 느려지면 이름을 뺀다. 뺄 수 없으면 -O2를 재 본다. 컴파일러를 바꾸면 다시 잰다.">
      <Box x={170} y={8} w={420} a="1. 이름에 cutlass가 이미 있나?" b="cuobjdump로 확인" />
      <V x={380} a={70} b={104} />
      <Box x={170} y={104} w={420} a="2. 이름만 다른 두 벌을 비교" b="실제 입력으로 속도와 계산 결과를" />
      <path d="M380,166 V190 M130,214 V190 H630 V214" fill="none" stroke={SUB} strokeWidth="2.5" />
      <V x={130} a={196} b={226} /><V x={380} a={186} b={226} /><V x={630} a={196} b={226} />
      <Box x={16} y={226} w={228} a="꾸준히 빨라짐" b="이름을 넣는다" c={BLUE} sw={3} />
      <Box x={266} y={226} w={228} a="차이 없음" b="그대로 둔다" />
      <Box x={516} y={226} w={228} a="느려짐" b="이름을 뺀다" c={ORG} sw={3} />
      <V x={630} a={288} b={324} />
      <Box x={516} y={324} w={228} a="뺄 수 없다면" b="뒷단 -O2로 재 본다" />
      <path d="M130,288 V416 M380,288 V416 M630,386 V416" fill="none" stroke={AX} strokeWidth="1.5" strokeDasharray="5 5" />
      <Box x={16} y={416} w={728} h={50} a="컴파일러 버전이나 GPU가 바뀌면 2번부터 다시" />
    </svg>
  );
}
