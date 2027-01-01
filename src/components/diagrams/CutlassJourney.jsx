import React from 'react';
// 사용자의 질문이 GPU에 닿기까지(왼쪽)와 커널이 기계어가 되기까지(오른쪽). 주황 번호는 이 글에서 손대거나 재는 곳
const INK = 'var(--cds-text-primary)', SUB = 'var(--cds-text-secondary)', AX = 'var(--cds-chart-axis)', BLUE = 'var(--cds-chart-categorical-1)', ORG = 'var(--cds-chart-categorical-2)';
const Box = ({ x, y, w = 330, h = 80, a, b, c = AX }) => <g><rect x={x} y={y} width={w} height={h} rx="12" fill="var(--surface)" stroke={c} strokeWidth="2.5" /><text x={x + w / 2} y={y + 34} textAnchor="middle" fontSize="22" fontWeight="700" fill={INK}>{a}</text><text x={x + w / 2} y={y + 62} textAnchor="middle" fontSize="20" fill={SUB}>{b}</text></g>;
const Down = ({ x, a, b, c = SUB }) => <g><line x1={x} x2={x} y1={a + 4} y2={b - 14} stroke={c} strokeWidth="3.5" /><polygon points={`${x},${b - 2} ${x - 9},${b - 16} ${x + 9},${b - 16}`} fill={c} /></g>;
const No = ({ x, y, n }) => <g><circle cx={x} cy={y} r="18" fill="var(--surface)" stroke={ORG} strokeWidth="4" /><text x={x} y={y + 8} textAnchor="middle" fontSize="22" fontWeight="700" fill={INK}>{n}</text></g>;
export default function CutlassJourney() {
  return (
    <svg viewBox="0 0 760 790" role="img" aria-label="왼쪽은 사용자가 쓸 때의 흐름이다. 질문을 보내면 LLM 프로그램이 행렬 곱이나 어텐션 커널을 부르고 GPU에 실행을 요청한다. 오른쪽은 개발자가 만들 때의 흐름이다. CUDA 코드가 앞단 번역기를 거쳐 중간 코드가 되고, 뒷단 번역기를 거쳐 기계어가 된다. 두 흐름은 GPU에서 만나 답이 나온다. 이 글에서 손대는 곳은 1번 CUDA 코드, 2번 중간 코드, 3번 뒷단 번역기이고, 4번 GPU 실행에서 시간을 잰다.">
      <text x="179" y="32" textAnchor="middle" fontSize="23" fontWeight="700" fill={INK}>쓸 때 (사용자)</text>
      <text x="565" y="32" textAnchor="middle" fontSize="23" fontWeight="700" fill={INK}>만들 때 (개발자)</text>
      <Box x={14} y={56} a="질문을 보낸다" b="“이 글을 요약해 줘”" c={BLUE} />
      <Down x={179} a={136} b={206} />
      <Box x={14} y={206} a="LLM 프로그램" b="필요한 계산을 정한다" />
      <Down x={179} a={286} b={356} />
      <Box x={14} y={356} a="커널을 부른다" b="행렬 곱, 어텐션 …" />
      <Down x={179} a={436} b={516} />
      <text x="196" y="482" fontSize="20" fill={SUB}>실행 요청</text>

      <Box x={400} y={56} a="CUDA 코드" b="add → add_cutlass" />
      <Down x={565} a={136} b={206} />
      <text x="584" y="176" fontSize="20" fill={INK}>앞단 번역기</text>
      <Box x={400} y={206} a="중간 코드 (PTX)" b="함수 이름이 남아 있음" />
      <Down x={565} a={286} b={356} c={ORG} />
      <text x="584" y="326" fontSize="20" fill={INK}>뒷단 번역기</text>
      <Box x={400} y={356} a="기계어 (SASS)" b="이름에 따라 달라질 수 있음" />
      <Down x={565} a={436} b={516} />
      <text x="582" y="482" fontSize="20" fill={SUB}>실행할 때 올림</text>

      <Box x={14} y={516} w={716} a="GPU" b="수많은 일꾼이 기계어를 동시에 실행" />
      <Down x={179} a={596} b={666} c={BLUE} />
      <Box x={14} y={666} a="답이 나온다" b="끝날 때까지 커널을 반복 호출" c={BLUE} />
      <text x="400" y="700" fontSize="20" fill={INK}>①②③ 이 글에서 손대는 곳</text>
      <text x="400" y="732" fontSize="20" fill={INK}>④ 걸린 시간을 재는 곳</text>

      <No x={730} y={56} n="1" /><No x={730} y={206} n="2" /><No x={536} y={320} n="3" /><No x={730} y={516} n="4" />
    </svg>
  );
}
