"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useState } from "react"

const stocks = ["OGDC", "PPL", "ENGRO", "HBL", "UBL", "MCB", "LUCK", "PSO"]

// Sample historical data for academic demonstration
const marketData = [
  { date: "2024-01-15", open: 188.5, high: 192.8, low: 187.2, close: 191.75, volume: 2450000 },
  { date: "2024-01-14", open: 186.0, high: 189.5, low: 185.0, close: 188.5, volume: 1980000 },
  { date: "2024-01-13", open: 184.25, high: 187.0, low: 183.5, close: 186.0, volume: 2120000 },
  { date: "2024-01-12", open: 182.0, high: 185.75, low: 181.25, close: 184.25, volume: 1750000 },
  { date: "2024-01-11", open: 180.5, high: 183.0, low: 179.75, close: 182.0, volume: 2280000 },
  { date: "2024-01-10", open: 178.75, high: 181.5, low: 177.5, close: 180.5, volume: 1920000 },
  { date: "2024-01-09", open: 176.0, high: 179.25, low: 175.0, close: 178.75, volume: 2050000 },
  { date: "2024-01-08", open: 174.5, high: 177.0, low: 173.75, close: 176.0, volume: 1680000 },
]

export default function MarketDataPage() {
  const [selectedStock, setSelectedStock] = useState("OGDC")

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Market Data</h1>
          <p className="text-muted-foreground">
            Historical PSX stock price data used for analysis and model input
          </p>
        </div>

        {/* Filters */}
        <Card className="border border-border">
          <CardContent className="p-4">
            <div className="flex flex-wrap gap-4">
              <div className="w-48">
                <label className="text-sm text-muted-foreground mb-2 block">
                  Select Stock
                </label>
                <Select value={selectedStock} onValueChange={setSelectedStock}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {stocks.map((stock) => (
                      <SelectItem key={stock} value={stock}>
                        {stock}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="w-48">
                <label className="text-sm text-muted-foreground mb-2 block">
                  Date Range
                </label>
                <Select defaultValue="30d">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7d">Last 7 Days</SelectItem>
                    <SelectItem value="30d">Last 30 Days</SelectItem>
                    <SelectItem value="90d">Last 90 Days</SelectItem>
                    <SelectItem value="1y">Last Year</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Data Table */}
        <Card className="border border-border">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">
              Historical OHLC Data – {selectedStock}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Open</TableHead>
                    <TableHead className="text-right">High</TableHead>
                    <TableHead className="text-right">Low</TableHead>
                    <TableHead className="text-right">Close</TableHead>
                    <TableHead className="text-right">Volume</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {marketData.map((row) => (
                    <TableRow key={row.date}>
                      <TableCell className="font-medium">{row.date}</TableCell>
                      <TableCell className="text-right">{row.open.toFixed(2)}</TableCell>
                      <TableCell className="text-right">{row.high.toFixed(2)}</TableCell>
                      <TableCell className="text-right">{row.low.toFixed(2)}</TableCell>
                      <TableCell className="text-right">{row.close.toFixed(2)}</TableCell>
                      <TableCell className="text-right">
                        {(row.volume / 1000000).toFixed(2)}M
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <p className="mt-3 text-xs text-muted-foreground">
              *Displayed values are sample historical records provided for academic
              demonstration and system prototyping purposes.
            </p>
          </CardContent>
        </Card>

        {/* Note */}
        <Card className="bg-secondary/50 border-0">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">
              <strong>Data Usage:</strong> Historical market data is utilized for
              analysis, visualization, and as input to the prediction and decision
              models after basic preprocessing.
            </p>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
