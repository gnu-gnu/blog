import React from 'react';
// 이름을 넣었을 때 입력 읽기 속도 변화. 한 번에 512토큰씩 처리한 조건, 회차별 짝비교의 평균
const D = {
  'RTX PRO 6000': [['Gemma 4 12B', [-1.6022, -2.3847, -2.5171]], ['Qwen3.8 27B', [-0.3177, -1.7011, -3.792]], ['Qwen4 35B-A3B', [3.2862, 2.0187, -1.9631]]],
  'DGX Spark': [['Gemma 4 12B', [-1.1148, -2.1516, -1.8656]], ['Qwen3.8 27B', [0.157, -1.4138, -4.3683]], ['Qwen4 35B-A3B', [-0.7095, -1.4544, -3.8312]]],
};
const C = ['var(--cds-chart-categorical-1)', 'var(--cds-chart-categorical-2)', 'var(--cds-chart-categorical-3)'], DASH = [undefined, undefined, '8 5'];
const INK = 'var(--cds-text-primary)', SUB = 'var(--cds-text-secondary)';
const y = (v) => 76 + ((4 - v) / 9) * 250, fmt = (v) => `${v > 0 ? '+' : ''}${v.toFixed(1)}%`;
const Mark = ({ i, x, y: cy, t }) => i === 0 ? <circle cx={x} cy={cy} r="7" fill={C[0]} stroke="var(--surface)" strokeWidth="2">{t}</circle>
  : i === 1 ? <rect x={x - 6.5} y={cy - 6.5} width="13" height="13" fill={C[1]} stroke="var(--surface)" strokeWidth="2">{t}</rect>
  : <polygon points={`${x},${cy - 9} ${x + 8.5},${cy + 7} ${x - 8.5},${cy + 7}`} fill={C[2]} stroke="var(--surface)" strokeWidth="2">{t}</polygon>;
export default function CutlassLlmContext() {
  return (
    <svg viewBox="0 0 760 430" role="img" aria-label="문맥 길이별 입력 읽기 속도 변화(2,048토큰을 512토큰씩 나눠 읽은 조건). 문맥이 비어 있을 때는 -1.6%에서 +3.3% 사이로 흩어지고, 30,720토큰에서는 두 GPU의 세 모델이 모두 1.9%에서 4.4% 느려졌다.">
      {Object.entries(D).map(([g, S], p) => {
        const L = p ? 428 : 76, W = 300, xs = [L + 30, L + W / 2, L + W - 30];
        return (
          <g key={g}>
            <text x={L + W / 2} y="36" textAnchor="middle" fontSize="22" fontWeight="700" fill={INK}>{g}</text>
            {[4, 2, 0, -2, -4].map((t) => <g key={t}><line x1={L} x2={L + W} y1={y(t)} y2={y(t)} stroke={t ? 'var(--cds-chart-grid)' : 'var(--cds-chart-axis)'} strokeWidth={t ? 1 : 2} />{!p && <text x={L - 8} y={y(t) + 7} textAnchor="end" fontSize="20" fill={SUB}>{t ? `${t > 0 ? '+' : ''}${t}%` : '기준'}</text>}</g>)}
            {['0', '8,192', '30,720'].map((t, i) => <text key={t} x={xs[i]} y="352" textAnchor="middle" fontSize="20" fill={SUB}>{t}</text>)}
            {S.map(([m, v], i) => <g key={m}><polyline points={v.map((q, k) => `${xs[k]},${y(q)}`).join(' ')} fill="none" stroke={C[i]} strokeWidth="3" strokeDasharray={DASH[i]} />{v.map((q, k) => <Mark key={k} i={i} x={xs[k]} y={y(q)} t={<title>{`${g}, ${m}, 문맥 ${[0, 8192, 30720][k]}토큰: ${fmt(q)}`}</title>} />)}</g>)}
          </g>
        );
      })}
      <text x="402" y="380" textAnchor="middle" fontSize="20" fill={SUB}>앞선 문맥의 길이(토큰), 512토큰씩 읽은 조건</text>
      {['Gemma 4 12B', 'Qwen3.8 27B', 'Qwen4 35B-A3B'].map((m, i) => <g key={m}><Mark i={i} x={[130, 326, 522][i]} y={411} /><text x={[146, 342, 538][i]} y="418" fontSize="20" fill={INK}>{m}</text></g>)}
    </svg>
  );
}
