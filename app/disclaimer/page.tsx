import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { AlertTriangle, GraduationCap, Scale } from "lucide-react"

export default function DisclaimerPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-3xl">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Disclaimer</h1>
          <p className="text-muted-foreground">
            Academic and usage-related information
          </p>
        </div>

        {/* Academic Purpose */}
        <Card className="border-2 border-primary/20 bg-primary/5">
          <CardContent className="p-6">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="font-semibold text-foreground mb-2">
                  Educational & Academic Purpose
                </h2>
                <p className="text-muted-foreground text-sm">
                  This AI-Based Stock Trading Decision Support System is developed
                  solely for academic and educational purposes as part of a Final
                  Year Project. The system demonstrates the application of deep
                  learning and reinforcement learning techniques using historical
                  stock market data.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* No Financial Advice */}
        <Card className="border-2 border-warning/20 bg-warning/5">
          <CardContent className="p-6">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-warning/10 flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="w-6 h-6 text-warning" />
              </div>
              <div>
                <h2 className="font-semibold text-foreground mb-2">
                  Not Financial Advice
                </h2>
                <p className="text-muted-foreground text-sm mb-3">
                  The predictions, indicators, and trading signals presented by
                  this system are provided for academic demonstration only and do
                  not constitute financial, investment, or trading advice.
                </p>
                <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                  <li>The system does not execute real trades</li>
                  <li>Decisions should not be based solely on system outputs</li>
                  <li>Financial markets involve inherent risks</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Limitation of Scope */}
        <Card className="border border-border">
          <CardContent className="p-6">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                <Scale className="w-6 h-6 text-muted-foreground" />
              </div>
              <div>
                <h2 className="font-semibold text-foreground mb-2">
                  Limitation of Scope
                </h2>
                <p className="text-muted-foreground text-sm">
                  This system is intended as a prototype for research and learning
                  purposes. The results may vary depending on market conditions,
                  data quality, and model assumptions. No guarantees regarding
                  prediction accuracy or trading performance are claimed.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Closing Note */}
        <Card className="bg-secondary/50 border-0">
          <CardContent className="p-6 text-center">
            <p className="text-sm text-muted-foreground">
              This disclaimer ensures clarity regarding the academic intent and
              responsible use of the proposed system.
            </p>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
