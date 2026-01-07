import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { EquityChart } from "@/components/equity-chart"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { TrendingUp, TrendingDown, Percent, Trophy } from "lucide-react"

// Sample backtesting statistics for academic demonstration
const performanceStats = [
  { label: "Total Return (Simulated)", value: "+12.4%", icon: TrendingUp, color: "text-success" },
  { label: "Win Rate", value: "61.8%", icon: Trophy, color: "text-primary" },
  { label: "Max Drawdown", value: "-6.5%", icon: TrendingDown, color: "text-destructive" },
  { label: "Risk-Adjusted Score", value: "Moderate", icon: Percent, color: "text-primary" },
]

// Sample trade history generated during backtesting
const tradeHistory = [
  { date: "2024-01-15", stock: "OGDC", type: "BUY", price: 185.5, quantity: "-", pnl: "+450" },
  { date: "2024-01-12", stock: "PPL", type: "SELL", price: 92.75, quantity: "-", pnl: "+320" },
  { date: "2024-01-10", stock: "ENGRO", type: "BUY", price: 245.0, quantity: "-", pnl: "+210" },
  { date: "2024-01-08", stock: "HBL", type: "SELL", price: 78.5, quantity: "-", pnl: "-180" },
  { date: "2024-01-05", stock: "LUCK", type: "BUY", price: 520.25, quantity: "-", pnl: "+520" },
]

export default function PerformancePage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Performance Analysis
          </h1>
          <p className="text-muted-foreground">
            Backtesting results based on historical PSX data
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {performanceStats.map((stat) => (
            <Card key={stat.label} className="border border-border">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      {stat.label}
                    </p>
                    <p className={`text-xl font-bold ${stat.color}`}>
                      {stat.value}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Equity Curve */}
        <EquityChart />

        {/* Trade History */}
        <Card className="border border-border">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">
              Simulated Trade History
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Stock</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead className="text-right">Reference Price</TableHead>
                    <TableHead className="text-right">Position</TableHead>
                    <TableHead className="text-right">Reward / Loss</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {tradeHistory.map((trade, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-medium">
                        {trade.date}
                      </TableCell>
                      <TableCell>{trade.stock}</TableCell>
                      <TableCell>
                        <span
                          className={
                            trade.type === "BUY"
                              ? "text-success"
                              : "text-destructive"
                          }
                        >
                          {trade.type}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        {trade.price.toFixed(2)}
                      </TableCell>
                      <TableCell className="text-right">
                        {trade.quantity}
                      </TableCell>
                      <TableCell
                        className={`text-right font-medium ${
                          trade.pnl.startsWith("+")
                            ? "text-success"
                            : "text-destructive"
                        }`}
                      >
                        {trade.pnl}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <p className="mt-3 text-xs text-muted-foreground">
              *All results shown on this page are generated through historical
              backtesting and are provided solely for academic evaluation of the
              proposed decision support system.
            </p>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
