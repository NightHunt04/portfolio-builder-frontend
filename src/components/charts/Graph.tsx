import { AreaChart, Area, XAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { format, parseISO } from "date-fns"
import { useMemo } from "react"

export interface Deployed {
  _id: string
  sessionId: string
  projectName: string
  deployedUrl: string
  alias: string
  deploymentId: string
  createdAt: string
}

interface DeployedChartProps {
  data: Deployed[]
}

interface ChartDataItem {
  month: string
  count: number
}

function groupByMonth(deployments: Deployed[]): ChartDataItem[] {
  const monthlyCount: Record<string, number> = {}

  deployments.forEach((item) => {
    const date = parseISO(item.createdAt)
    const key = format(date, "yyyy-MM")
    monthlyCount[key] = (monthlyCount[key] || 0) + 1
  })

  return Object.entries(monthlyCount)
    .sort(([a], [b]) => (a > b ? 1 : -1))
    .map(([key, count]) => {
      const date = parseISO(key + "-01")
      return {
        month: format(date, "MMM yyyy"), 
        count,
      }
    })
}

export function DeployedChart({ data }: DeployedChartProps) {
  const chartData = useMemo(() => groupByMonth(data), [data])

  return (
    <div className="w-full h-full flex flex-col gap-2 items-center justify-center bg-neutral-50 dark:bg-neutral-900 shadow-sm rounded-md p-3">
        <div className="w-full h-[300px]">
            <ResponsiveContainer>
                <AreaChart
                    data={chartData}
                    margin={{ top: 20, right: 20, left: 0, bottom: 0 }}>
                <defs>
                    <linearGradient id="colorDeploy" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0.1} />
                    </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="4 4" />
                <XAxis dataKey="month" style={{ fontSize: 12, color: "black" }}/>
                <Tooltip contentStyle={{ fontWeight: "500", fontSize: 12, color: "black", backgroundColor: "white", borderRadius: 8, border: "1px solid #ccc", boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)" }}/>
                <Area
                    type="monotone"
                    dataKey="count"
                    stroke="#4f46e5"
                    fill="url(#colorDeploy)"
                    strokeWidth={2} />
                </AreaChart>
            </ResponsiveContainer>
        </div>
        <div className="w-full flex items-center justify-center">
                <p className="text-sm text-neutral-600 dark:text-neutral-400 font-semibold">Total Deployments: {chartData.reduce((acc, item) => acc + item.count, 0)}</p>
        </div>
    </div>
  )
}
