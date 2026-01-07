import { DashboardLayout } from "@/components/dashboard-layout"
import { PriceChart } from "@/components/price-chart"
import { DecisionCards } from "@/components/decision-cards"
import { FearGreedGauge } from "@/components/fear-greed-gauge"
import { AIExplanation } from "@/components/ai-explanation"
import { Card, CardContent } from "@/components/ui/card"

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Trading Dashboard
          </h1>
          <p className="text-muted-foreground">
            AI-based trading decision support using historical PSX data
          </p>
        </div>

        {/* Selected Stock Info (Sample / Historical) */}
        <Card className="border border-border bg-secondary/30">
          <CardContent className="p-4">
            <div className="flex flex-wrap items-center gap-4 md:gap-8">
              <div>
                <p className="text-sm text-muted-foreground">Selected Stock</p>
                <p className="text-lg font-semibold text-foreground">OGDC</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">
                  Reference Price (Historical)
                </p>
                <p className="text-lg font-semibold text-foreground">
                  PKR 192.50
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">
                  Price Movement
                </p>
                <p className="text-lg font-semibold text-foreground">
                  +2.35%
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">
                  Trading Volume
                </p>
                <p className="text-lg font-semibold text-foreground">
                  2.4M
                </p>
              </div>
            </div>

            <p className="mt-3 text-xs text-muted-foreground">
              *Displayed values are based on historical data and are shown for
              academic demonstration purposes only.
            </p>
          </CardContent>
        </Card>

        {/* Decision Cards */}
        <DecisionCards />

        {/* Charts Row */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <PriceChart />
          </div>
          <div>
            <FearGreedGauge />
          </div>
        </div>

        {/* AI Explanation */}
        <AIExplanation />
      </div>
    </DashboardLayout>
  )
}
