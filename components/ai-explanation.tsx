import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Brain } from "lucide-react"

export function AIExplanation() {
  return (
    <Card className="border border-border">
      <CardHeader>
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <Brain className="w-5 h-5 text-primary" />
          AI Decision Explanation
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4 text-sm text-muted-foreground">
          <p>
            <strong className="text-foreground">LSTM Price Prediction:</strong> The model predicts a 3.2% price increase
            over the next 5 trading days based on historical price patterns and technical indicators.
          </p>
          <p>
            <strong className="text-foreground">DQN Decision Rationale:</strong> The reinforcement learning agent
            recommends a BUY action based on the predicted upward trend, current portfolio allocation, and risk-adjusted
            return optimization.
          </p>
          <p>
            <strong className="text-foreground">Key Factors:</strong> Positive momentum indicators (RSI: 58, MACD:
            bullish crossover), favorable market sentiment, and historical support level confirmation.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
