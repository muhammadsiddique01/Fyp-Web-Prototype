import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, Database, Cpu, Brain, LayoutDashboard, User } from "lucide-react"

const architectureSteps = [
  { icon: Database, label: "PSX Data", description: "Historical stock price data (CSV)" },
  { icon: Cpu, label: "Preprocessing", description: "Data cleaning and feature preparation" },
  { icon: Brain, label: "LSTM Prediction", description: "Price trend forecasting" },
  { icon: Brain, label: "DQN Decision", description: "Trading decision support agent" },
  { icon: LayoutDashboard, label: "Dashboard", description: "Visualization and analysis interface" },
  { icon: User, label: "User", description: "Decision interpretation and feedback" },
]

export default function ArchitecturePage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">System Architecture</h1>
          <p className="text-muted-foreground">
            High-level workflow and component interaction of the proposed system
          </p>
        </div>

        {/* Architecture Flow */}
        <Card className="border border-border">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Overall System Flow</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4">
              {architectureSteps.map((step, index) => (
                <div key={step.label} className="flex items-center gap-2 md:gap-4">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-2">
                      <step.icon className="w-8 h-8 text-primary" />
                    </div>
                    <p className="font-medium text-foreground text-sm">{step.label}</p>
                    <p className="text-xs text-muted-foreground max-w-24">
                      {step.description}
                    </p>
                  </div>
                  {index < architectureSteps.length - 1 && (
                    <ArrowRight className="w-5 h-5 text-muted-foreground hidden md:block" />
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Component Details */}
        <div className="grid md:grid-cols-2 gap-4">
          <Card className="border border-border">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">LSTM Price Prediction Module</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-2">
              <p>
                The Long Short-Term Memory (LSTM) model is used to capture temporal
                patterns in historical PSX stock price data. It learns sequential
                dependencies to forecast future price trends.
              </p>
              <p>
                <strong className="text-foreground">Input:</strong> Historical price
                sequences and derived features
              </p>
              <p>
                <strong className="text-foreground">Output:</strong> Predicted price
                movement or trend
              </p>
            </CardContent>
          </Card>

          <Card className="border border-border">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">DQN Decision Support Agent</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-2">
              <p>
                The Deep Q-Network (DQN) agent utilizes reinforcement learning to
                generate optimal trading decisions based on the predicted price
                trends and market state.
              </p>
              <p>
                <strong className="text-foreground">Actions:</strong> Buy, Sell, Hold
              </p>
              <p>
                <strong className="text-foreground">Objective:</strong> Maximize
                long-term reward while considering market risk
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Technology Stack */}
        <Card className="border border-border">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Technology Stack</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { category: "Deep Learning", tools: "TensorFlow, Keras" },
                { category: "Data Processing", tools: "Pandas, NumPy" },
                { category: "Visualization", tools: "Matplotlib, Plotly" },
                { category: "Web Interface", tools: "Streamlit" },
              ].map((item) => (
                <div key={item.category} className="p-3 bg-secondary/50 rounded-lg">
                  <p className="font-medium text-foreground text-sm">
                    {item.category}
                  </p>
                  <p className="text-xs text-muted-foreground">{item.tools}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
