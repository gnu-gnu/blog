import React from 'react';
// 커널별 속도 변화를 작은 순서로 늘어놓은 막대. kind: name(이름 효과 168개) | o2(-O2 효과 106개)
const NAME = [[-95.04,"Triton"],[-92.45,"Triton"],[-27.2,"CUTLASS"],[-20.52,"Triton"],[-16.75,"CUTLASS"],[-13.62,"FlashInfer"],[-13.58,"FlashInfer"],[-11.36,"CUTLASS"],[-9.71,"FlashInfer"],[-9.47,"FlashInfer"],[-9.1,"FlashInfer"],[-7.09,"SGEMM_CUDA"],[-6.98,"Triton"],[-5.83,"Triton"],[-5.69,"FlashInfer"],[-5.38,"FlashInfer"],[-5.25,"CUTLASS"],[-5.03,"Triton"],[-3.48,"Triton"],[-3.38,"FlashInfer"],[-3.33,"CUTLASS"],[-2.86,"SGEMM_CUDA"],[-2.72,"CUTLASS"],[-2.65,"FlashInfer"],[-2.46,"Triton"],[-2.38,"FlashInfer"],[-2.28,"FlashInfer"],[-2.17,"FlashInfer"],[-2.06,"CUTLASS"],[-2.05,"Triton"],[-1.99,"Triton"],[-1.91,"Triton"],[-1.81,"Triton"],[-1.72,"FlashInfer"],[-1.5,"FlashInfer"],[-1.46,"Triton"],[-1.4,"Triton"],[-1.25,"Triton"],[-1.1,"FlashInfer"],[-1.09,"CUTLASS"],[-1.08,"Triton"],[-1.01,"CUTLASS"],[-0.83,"FlashInfer"],[-0.52,"CUTLASS"],[-0.45,"Triton"],[-0.43,"CUTLASS"],[-0.43,"CUTLASS"],[-0.37,"FlashInfer"],[-0.32,"Triton"],[-0.3,"CUTLASS"],[-0.29,"CUTLASS"],[-0.27,"CUTLASS"],[-0.23,"CUTLASS"],[-0.23,"CUTLASS"],[-0.18,"Triton"],[-0.15,"CUTLASS"],[-0.14,"CUTLASS"],[-0.14,"Triton"],[-0.13,"CUTLASS"],[-0.12,"CUTLASS"],[-0.1,"CUTLASS"],[-0.1,"Triton"],[-0.08,"CUTLASS"],[-0.07,"CUTLASS"],[-0.06,"CUTLASS"],[-0.06,"CUTLASS"],[-0.05,"FlashInfer"],[-0.04,"CUTLASS"],[-0.04,"CUTLASS"],[-0.04,"FlashInfer"],[-0.03,"CUTLASS"],[-0.02,"CUTLASS"],[-0.01,"CUTLASS"],[-0.01,"FlashInfer"],[-0.01,"FlashInfer"],[-0.01,"FlashInfer"],[-0.01,"SGEMM_CUDA"],[0.0,"CUTLASS"],[0.0,"CUTLASS"],[0.0,"CUTLASS"],[0.0,"CUTLASS"],[0.0,"CUTLASS"],[0.0,"CUTLASS"],[0.0,"CUTLASS"],[0.0,"CUTLASS"],[0.0,"CUTLASS"],[0.0,"CUTLASS"],[0.0,"CUTLASS"],[-0.0,"CUTLASS"],[0.0,"CUTLASS"],[0.0,"CUTLASS"],[0.0,"CUTLASS"],[0.0,"CUTLASS"],[0.0,"CUTLASS"],[0.0,"CUTLASS"],[0.0,"CUTLASS"],[0.0,"CUTLASS"],[0.01,"FlashInfer"],[0.01,"FlashInfer"],[0.03,"CUTLASS"],[0.03,"FlashInfer"],[0.04,"CUTLASS"],[0.05,"CUTLASS"],[0.05,"FlashInfer"],[0.07,"CUTLASS"],[0.08,"FlashInfer"],[0.1,"CUTLASS"],[0.1,"CUTLASS"],[0.14,"CUTLASS"],[0.14,"CUTLASS"],[0.14,"Triton"],[0.15,"CUTLASS"],[0.15,"CUTLASS"],[0.16,"CUTLASS"],[0.18,"CUTLASS"],[0.19,"FlashInfer"],[0.2,"Triton"],[0.21,"FlashInfer"],[0.28,"CUTLASS"],[0.3,"CUTLASS"],[0.3,"Triton"],[0.39,"SGEMM_CUDA"],[0.4,"CUTLASS"],[0.43,"SGEMM_CUDA"],[0.46,"Triton"],[0.53,"CUTLASS"],[0.53,"Triton"],[0.55,"Triton"],[0.57,"CUTLASS"],[0.66,"FlashInfer"],[0.72,"Triton"],[0.96,"CUTLASS"],[1.23,"CUTLASS"],[1.32,"Triton"],[1.69,"CUTLASS"],[1.78,"SGEMM_CUDA"],[2.22,"Triton"],[2.24,"SGEMM_CUDA"],[2.27,"Triton"],[2.29,"Triton"],[2.53,"Triton"],[2.63,"Triton"],[2.98,"Triton"],[3.27,"CUTLASS"],[3.35,"SGEMM_CUDA"],[3.46,"FlashInfer"],[3.78,"Triton"],[3.81,"SGEMM_CUDA"],[3.87,"Triton"],[4.0,"SGEMM_CUDA"],[4.1,"CUTLASS"],[4.13,"CUTLASS"],[4.19,"CUTLASS"],[4.24,"Triton"],[4.39,"CUTLASS"],[4.43,"Triton"],[5.02,"CUTLASS"],[5.12,"FlashInfer"],[5.17,"CUTLASS"],[5.18,"CUTLASS"],[5.43,"CUTLASS"],[6.78,"CUTLASS"],[8.08,"SGEMM_CUDA"],[17.01,"CUTLASS"],[18.01,"SGEMM_CUDA"],[19.0,"CUTLASS"],[22.65,"CUTLASS"],[25.13,"CUTLASS"]];
const O2 = [[-19.68,"CUTLASS"],[-12.59,"CUTLASS"],[-10.36,"CUTLASS"],[-10.28,"CUTLASS"],[-8.83,"CUTLASS"],[-8.37,"CUTLASS"],[-8.07,"CUTLASS"],[-7.77,"CUTLASS"],[-7.37,"CUTLASS"],[-6.95,"CUTLASS"],[-6.94,"CUTLASS"],[-6.91,"CUTLASS"],[-6.48,"CUTLASS"],[-6.44,"CUTLASS"],[-6.01,"CUTLASS"],[-5.7,"CUTLASS"],[-5.68,"CUTLASS"],[-5.67,"CUTLASS"],[-5.63,"CUTLASS"],[-5.4,"CUTLASS"],[-5.0,"CUTLASS"],[-4.98,"CUTLASS"],[-4.83,"CUTLASS"],[-4.81,"CUTLASS"],[-4.77,"CUTLASS"],[-4.59,"CUTLASS"],[-4.58,"CUTLASS"],[-4.53,"CUTLASS"],[-4.39,"CUTLASS"],[-4.25,"CUTLASS"],[-3.93,"CUTLASS"],[-3.87,"CUTLASS"],[-3.85,"CUTLASS"],[-3.7,"CUTLASS"],[-3.61,"CUTLASS"],[-3.51,"CUTLASS"],[-3.48,"CUTLASS"],[-3.46,"CUTLASS"],[-3.43,"CUTLASS"],[-3.36,"CUTLASS"],[-3.21,"CUTLASS"],[-3.19,"CUTLASS"],[-3.16,"CUTLASS"],[-3.15,"CUTLASS"],[-2.96,"CUTLASS"],[-2.94,"CUTLASS"],[-2.9,"CUTLASS"],[-2.88,"CUTLASS"],[-2.84,"CUTLASS"],[-2.7,"CUTLASS"],[-2.63,"CUTLASS"],[-2.55,"CUTLASS"],[-2.54,"CUTLASS"],[-2.51,"CUTLASS"],[-2.44,"CUTLASS"],[-2.38,"CUTLASS"],[-2.38,"CUTLASS"],[-2.28,"CUTLASS"],[-2.17,"CUTLASS"],[-2.15,"CUTLASS"],[-2.06,"CUTLASS"],[-2.04,"CUTLASS"],[-2.04,"CUTLASS"],[-2.0,"CUTLASS"],[-1.93,"CUTLASS"],[-1.72,"CUTLASS"],[-1.65,"CUTLASS"],[-1.65,"CUTLASS"],[-1.62,"CUTLASS"],[-1.48,"CUTLASS"],[-1.44,"CUTLASS"],[-1.35,"CUTLASS"],[-1.28,"CUTLASS"],[-1.28,"CUTLASS"],[-1.25,"CUTLASS"],[-1.2,"CUTLASS"],[-1.15,"CUTLASS"],[-1.11,"CUTLASS"],[-1.02,"CUTLASS"],[-0.98,"CUTLASS"],[-0.95,"CUTLASS"],[-0.78,"CUTLASS"],[-0.51,"CUTLASS"],[-0.45,"CUTLASS"],[-0.44,"CUTLASS"],[-0.34,"CUTLASS"],[-0.33,"CUTLASS"],[-0.26,"CUTLASS"],[-0.15,"CUTLASS"],[0.0,"CUTLASS"],[0.09,"CUTLASS"],[0.37,"CUTLASS"],[0.85,"CUTLASS"],[1.03,"CUTLASS"],[1.04,"CUTLASS"],[1.38,"CUTLASS"],[1.44,"CUTLASS"],[1.53,"CUTLASS"],[2.65,"CUTLASS"],[3.74,"CUTLASS"],[7.15,"CUTLASS"],[7.64,"CUTLASS"],[9.02,"CUTLASS"],[16.57,"CUTLASS"],[20.24,"CUTLASS"],[50.19,"CUTLASS"]];
const CFG = {
  name: { data: NAME, lo: -100, hi: 30, ticks: [25, 0, -50, -100], cut: 1, h: 430,
    label: '커널 168개의 속도 변화. 42개는 1% 이상 느려지고 90개는 거의 그대로이며 36개는 1% 이상 빨라졌다. 최저 -95%, 최고 +25%.' },
  o2: { data: O2, lo: -25, hi: 55, ticks: [50, 25, 0, -20], cut: 3, h: 380,
    label: '-O2로 바꾼 커널 106개의 속도 변화. 44개는 3% 이상 느려지고 7개는 3% 이상 빨라졌다. 최저 -20%, 최고 +50%.' },
};
const T = (p) => <text fontSize="20" fill="var(--cds-text-primary)" {...p} />;
export default function CutlassNameBars({ kind = 'name' }) {
  const { data, lo, hi, ticks, cut, h, label } = CFG[kind];
  const L = 78, R = 748, top = 24, bot = h - 20;
  const y = (v) => top + ((hi - v) / (hi - lo)) * (bot - top);
  const step = (R - L) / data.length, w = Math.max(2, step - 1.2);
  const nl = data.filter((d) => d[0] <= -cut).length, ng = data.filter((d) => d[0] >= cut).length;
  const mid = L + step * (nl + (data.length - nl - ng) / 2);
  return (
    <svg viewBox={`0 0 760 ${h}`} role="img" aria-label={label}>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={L} x2={R} y1={y(t)} y2={y(t)} stroke={t === 0 ? 'var(--cds-chart-axis)' : 'var(--cds-chart-grid)'} strokeWidth={t === 0 ? 2 : 1} />
          <text x={L - 8} y={y(t) + 7} textAnchor="end" fontSize="20" fill="var(--cds-text-secondary)">{t > 0 ? `+${t}%` : t === 0 ? '기준' : `${t}%`}</text>
        </g>
      ))}
      {data.map(([v, p], i) => {
        const hgt = Math.max(1.5, Math.abs(y(v) - y(0)));
        const c = v <= -cut ? 'var(--cds-chart-categorical-2)' : v >= cut ? 'var(--cds-chart-categorical-1)' : 'var(--cds-chart-axis)';
        return <rect key={i} x={L + i * step} y={v < 0 ? y(0) : y(0) - hgt} width={w} height={hgt} rx="1" fill={c}><title>{`${p} ${v > 0 ? '+' : ''}${v.toFixed(1)}%`}</title></rect>;
      })}
      {kind === 'name' ? (
        <g>
          <T x={L + 26} y={y(-88)}>Triton 어텐션 커널 2개: 13배, 20배 느림</T>
          <T x={L + 4} y={y(0) - 14}>1% 이상 느려짐 {nl}개</T>
          <T x={mid + 20} y={y(0) + 30} textAnchor="middle" fill="var(--cds-text-secondary)">1% 미만 {data.length - nl - ng}개</T>
          <T x={R} y={y(0) + 30} textAnchor="end">1% 이상 빨라짐 {ng}개</T>
        </g>
      ) : (
        <g>
          <T x={L + 4} y={y(0) - 14}>3% 이상 느려짐 {nl}개</T>
          <T x={mid - 50} y={y(0) + 46} textAnchor="middle" fill="var(--cds-text-secondary)">3% 미만 {data.length - nl - ng}개</T>
          <T x={R} y={y(0) + 46} textAnchor="end">3% 이상 빨라짐 {ng}개</T>
        </g>
      )}
    </svg>
  );
}
