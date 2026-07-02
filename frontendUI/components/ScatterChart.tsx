'use client'

import {
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid,
  Tooltip, ReferenceLine, ResponsiveContainer
} from 'recharts'

interface Props {
  data: { ground_truth: number; predicted: number }[]
}

export default function ScatterChartComp({ data }: Props) {
  const chartData = data.map(d => ({ x: d.ground_truth, y: d.predicted }))

  return (
    <ResponsiveContainer width="100%" height={280}>
      <ScatterChart margin={{ top: 10, right: 10, bottom: 30, left: 10 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis
          type="number" dataKey="x" domain={[0, 5]} ticks={[0,1,2,3,4,5]}
          label={{ value: 'Ground Truth', position: 'insideBottom', offset: -16, fontSize: 11, fill: '#9ca3af' }}
          tick={{ fontSize: 10, fill: '#9ca3af' }}
        />
        <YAxis
          type="number" dataKey="y" domain={[0, 5]} ticks={[0,1,2,3,4,5]}
          label={{ value: 'Predicted', angle: -90, position: 'insideLeft', offset: 16, fontSize: 11, fill: '#9ca3af' }}
          tick={{ fontSize: 10, fill: '#9ca3af' }}
        />
        <Tooltip
          cursor={{ strokeDasharray: '3 3' }}
          content={({ active, payload }) => {
            if (!active || !payload?.length) return null
            const d = payload[0].payload
            return (
              <div className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs shadow-sm">
                <div>GT: <span className="font-mono font-medium">{d.x.toFixed(2)}</span></div>
                <div>Pred: <span className="font-mono font-medium text-blue-600">{d.y.toFixed(2)}</span></div>
              </div>
            )
          }}
        />
        {/* Garis ideal */}
        <ReferenceLine segment={[{ x: 0, y: 0 }, { x: 5, y: 5 }]} stroke="#ef4444" strokeDasharray="4 3" strokeWidth={1.5} />
        <Scatter data={chartData} fill="#3b82f6" fillOpacity={0.5} r={3} />
      </ScatterChart>
    </ResponsiveContainer>
  )
}
