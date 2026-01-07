"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function FearGreedGauge() {
  const value = 65 // 0-100 scale: 0=Extreme Fear, 100=Extreme Greed
  const angle = (value / 100) * 180 - 90 // Convert to -90 to 90 degrees

  const getLabel = (val: number) => {
    if (val <= 20) return "Extreme Fear"
    if (val <= 40) return "Fear"
    if (val <= 60) return "Neutral"
    if (val <= 80) return "Greed"
    return "Extreme Greed"
  }

  const getColor = (val: number) => {
    if (val <= 20) return "var(--destructive)"
    if (val <= 40) return "var(--chart-3)"
    if (val <= 60) return "var(--warning)"
    if (val <= 80) return "var(--chart-2)"
    return "var(--success)"
  }

  return (
    <Card className="border border-border">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Fear & Greed Index</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center">
          {/* Gauge */}
          <div className="relative w-48 h-24 mb-4">
            {/* Background arc */}
            <svg viewBox="0 0 200 100" className="w-full h-full">
              <defs>
                <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="var(--destructive)" />
                  <stop offset="25%" stopColor="var(--chart-3)" />
                  <stop offset="50%" stopColor="var(--warning)" />
                  <stop offset="75%" stopColor="var(--chart-2)" />
                  <stop offset="100%" stopColor="var(--success)" />
                </linearGradient>
              </defs>
              <path
                d="M 20 90 A 80 80 0 0 1 180 90"
                fill="none"
                stroke="url(#gaugeGradient)"
                strokeWidth="12"
                strokeLinecap="round"
              />
              {/* Needle */}
              <line
                x1="100"
                y1="90"
                x2="100"
                y2="30"
                stroke="var(--foreground)"
                strokeWidth="3"
                strokeLinecap="round"
                transform={`rotate(${angle}, 100, 90)`}
              />
              <circle cx="100" cy="90" r="6" fill="var(--foreground)" />
            </svg>
          </div>

          {/* Value Display */}
          <div className="text-center">
            <p className="text-3xl font-bold" style={{ color: getColor(value) }}>
              {value}
            </p>
            <p className="text-sm text-muted-foreground mt-1">{getLabel(value)}</p>
          </div>

          {/* Scale Labels */}
          <div className="flex justify-between w-full mt-4 text-xs text-muted-foreground">
            <span>Extreme Fear</span>
            <span>Neutral</span>
            <span>Extreme Greed</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
