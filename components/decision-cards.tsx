import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Minus, AlertTriangle, Target } from "lucide-react"
import { cn } from "@/lib/utils"

export function DecisionCards() {
  const signal = "BUY" // This would come from the AI model
  const confidence = 78
  const riskLevel = "Medium"

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* Decision Signal */}
      <Card
        className={cn(
          "border-2",
          signal === "BUY" && "border-success bg-success/5",
          signal === "SELL" && "border-destructive bg-destructive/5",
          signal === "HOLD" && "border-warning bg-warning/5",
        )}
      >
        <CardContent className="p-6 text-center">
          <div
            className={cn(
              "w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center",
              signal === "BUY" && "bg-success",
              signal === "SELL" && "bg-destructive",
              signal === "HOLD" && "bg-warning",
            )}
          >
            {signal === "BUY" && <TrendingUp className="w-6 h-6 text-success-foreground" />}
            {signal === "SELL" && <TrendingDown className="w-6 h-6 text-destructive-foreground" />}
            {signal === "HOLD" && <Minus className="w-6 h-6 text-warning-foreground" />}
          </div>
          <p className="text-sm text-muted-foreground mb-1">AI Decision</p>
          <p
            className={cn(
              "text-2xl font-bold",
              signal === "BUY" && "text-success",
              signal === "SELL" && "text-destructive",
              signal === "HOLD" && "text-warning",
            )}
          >
            {signal}
          </p>
        </CardContent>
      </Card>

      {/* Confidence Score */}
      <Card className="border border-border">
        <CardContent className="p-6 text-center">
          <div className="w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center bg-primary/10">
            <Target className="w-6 h-6 text-primary" />
          </div>
          <p className="text-sm text-muted-foreground mb-1">Confidence Score</p>
          <p className="text-2xl font-bold text-foreground">{confidence}%</p>
          <div className="mt-2 h-2 bg-secondary rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${confidence}%` }} />
          </div>
        </CardContent>
      </Card>

      {/* Risk Level */}
      <Card className="border border-border">
        <CardContent className="p-6 text-center">
          <div
            className={cn(
              "w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center",
              riskLevel === "Low" && "bg-success/10",
              riskLevel === "Medium" && "bg-warning/10",
              riskLevel === "High" && "bg-destructive/10",
            )}
          >
            <AlertTriangle
              className={cn(
                "w-6 h-6",
                riskLevel === "Low" && "text-success",
                riskLevel === "Medium" && "text-warning",
                riskLevel === "High" && "text-destructive",
              )}
            />
          </div>
          <p className="text-sm text-muted-foreground mb-1">Risk Level</p>
          <p
            className={cn(
              "text-2xl font-bold",
              riskLevel === "Low" && "text-success",
              riskLevel === "Medium" && "text-warning",
              riskLevel === "High" && "text-destructive",
            )}
          >
            {riskLevel}
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
