"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"

const chartData = [
  { date: "Jan", actual: 145, predicted: 147 },
  { date: "Feb", actual: 152, predicted: 150 },
  { date: "Mar", actual: 148, predicted: 151 },
  { date: "Apr", actual: 160, predicted: 158 },
  { date: "May", actual: 165, predicted: 163 },
  { date: "Jun", actual: 158, predicted: 162 },
  { date: "Jul", actual: 172, predicted: 168 },
  { date: "Aug", actual: 178, predicted: 175 },
  { date: "Sep", actual: 182, predicted: 180 },
  { date: "Oct", actual: 175, predicted: 179 },
  { date: "Nov", actual: 188, predicted: 184 },
  { date: "Dec", actual: 192, predicted: 190 },
]

export function PriceChart() {
  return (
    <Card className="border border-border">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Price Chart - Historical vs Predicted</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[350px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis dataKey="date" className="text-xs" tick={{ fill: "var(--muted-foreground)" }} />
              <YAxis className="text-xs" tick={{ fill: "var(--muted-foreground)" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="actual"
                stroke="var(--chart-1)"
                strokeWidth={2}
                dot={false}
                name="Actual Price"
              />
              <Line
                type="monotone"
                dataKey="predicted"
                stroke="var(--chart-2)"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={false}
                name="Predicted Price"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
