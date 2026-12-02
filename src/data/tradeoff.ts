// Exact per-task aggregates from fig4/data/plot_data.json, independently
// cross-checked against the 50-task evaluation records. Do not replace these
// with ratios of aggregate completion times.
export const tradeoffPoints = [
  { id: 'fixed1', label: '1×', name: 'Fixed 1×', success: 89.82, simulation: 1, endToEnd: 1, adaptive: false },
  { id: 'fixed4', label: '4×', name: 'Fixed 4×', success: 89.68, simulation: 2.6588757402597665, endToEnd: 2.1152857063833497, adaptive: false },
  { id: 'fixed8', label: '8×', name: 'Fixed 8×', success: 88.86, simulation: 4.019544889269816, endToEnd: 3.5020319611722353, adaptive: false },
  { id: 'fixed12', label: '12×', name: 'Fixed 12×', success: 86.34, simulation: 5.010759792197405, endToEnd: 5.4452218995980495, adaptive: false },
  { id: 'adaptive', label: 'Adaptive', name: 'Adaptive', success: 92.72, simulation: 2.5808464497941, endToEnd: 1.77367539000019, adaptive: true },
] as const;

export const tradeoffModes = [
  { key: 'simulation', title: 'Simulation', description: 'Simulation execution time' },
  { key: 'endToEnd', title: 'End-to-end', description: 'Generation, selection and execution' },
] as const;

// Both modes deliberately share the same linear scales.
export const tradeoffScale = { xMin: 0.5, xMax: 6, yMin: 85, yMax: 94.5 };
export const chartX = (value: number) => 100 * (value - tradeoffScale.xMin) / (tradeoffScale.xMax - tradeoffScale.xMin);
export const chartY = (value: number) => 100 * (tradeoffScale.yMax - value) / (tradeoffScale.yMax - tradeoffScale.yMin);
