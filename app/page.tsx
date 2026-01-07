import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, Brain, Shield, BarChart3 } from "lucide-react"
import Link from "next/link"

const features = [
  {
    icon: Brain,
    title: "AI-Based Analysis",
    description: "LSTM neural networks for stock price trend prediction",
  },
  {
    icon: TrendingUp,
    title: "Trading Decision Support",
    description: "DQN-based Buy, Sell, and Hold signal generation",
  },
  {
    icon: BarChart3,
    title: "Performance Evaluation",
    description: "Historical backtesting and strategy performance analysis",
  },
  {
    icon: Shield,
    title: "Risk & Sentiment Awareness",
    description: "Fear & Greed Index and risk level indicators",
  },
]

export default function HomePage() {
  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Brain className="w-4 h-4" />
            Final Year Project
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            AI-Based Stock Trading Decision Support System for PSX
          </h1>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8 text-pretty">
            An AI-based decision support system leveraging deep learning models
            (LSTM and DQN) to analyze historical data and assist trading decisions
            for Pakistan Stock Exchange securities.
          </p>

          <Link href="/dashboard">
            <Button size="lg" className="px-8">
              Go to Dashboard
              <TrendingUp className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-4">
          {features.map((feature) => (
            <Card key={feature.title} className="border border-border">
              <CardContent className="p-6">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Academic Note */}
        <Card className="mt-8 bg-secondary/50 border-0">
          <CardContent className="p-6 text-center">
            <p className="text-sm text-muted-foreground">
              This system is developed strictly for academic and educational
              purposes. It does not perform real-time trading or provide
              financial advice.
            </p>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
