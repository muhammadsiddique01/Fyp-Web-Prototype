import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Target, Lightbulb, Award, Wrench } from "lucide-react"

export default function AboutPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">About Project</h1>
          <p className="text-muted-foreground">
            Research background, objectives, and academic contribution
          </p>
        </div>

        {/* Problem Statement */}
        <Card className="border border-border">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              Problem Statement
            </CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            <p>
              Traditional stock trading largely depends on manual analysis and
              subjective decision-making, which is often time-consuming and
              influenced by emotional biases. The Pakistan Stock Exchange (PSX),
              as an emerging market, exhibits higher volatility and limited
              availability of intelligent decision support tools for individual
              investors, motivating the need for AI-assisted trading analysis.
            </p>
          </CardContent>
        </Card>

        {/* Objectives */}
        <Card className="border border-border">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-primary" />
              Research Objectives
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex gap-3">
                <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-sm flex items-center justify-center flex-shrink-0">
                  1
                </span>
                <span>
                  Develop an LSTM-based model for forecasting stock price trends
                  using historical PSX data
                </span>
              </li>
              <li className="flex gap-3">
                <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-sm flex items-center justify-center flex-shrink-0">
                  2
                </span>
                <span>
                  Design a DQN-based trading decision support agent for Buy, Sell,
                  and Hold recommendations
                </span>
              </li>
              <li className="flex gap-3">
                <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-sm flex items-center justify-center flex-shrink-0">
                  3
                </span>
                <span>
                  Develop an interactive web dashboard to visualize predictions,
                  decisions, and risk indicators
                </span>
              </li>
              <li className="flex gap-3">
                <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-sm flex items-center justify-center flex-shrink-0">
                  4
                </span>
                <span>
                  Evaluate system effectiveness through historical backtesting
                  and performance analysis
                </span>
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* Research Contribution */}
        <Card className="border border-border">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Award className="w-5 h-5 text-primary" />
              Research Contribution
            </CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground space-y-3">
            <p>This research contributes by:</p>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li>
                Proposing an AI-based trading decision support system tailored
                for PSX market characteristics
              </li>
              <li>
                Integrating deep learning (LSTM) with reinforcement learning
                (DQN) for informed trading decisions
              </li>
              <li>
                Emphasizing explainability and risk awareness in trading signals
              </li>
              <li>
                Providing an academic prototype suitable for emerging market
                studies
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* Tools & Technologies */}
        <Card className="border border-border">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Wrench className="w-5 h-5 text-primary" />
              Tools & Technologies
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {[
                "Python 3.x",
                "TensorFlow / Keras",
                "Pandas",
                "NumPy",
                "Scikit-learn",
                "Matplotlib",
                "Plotly",
                "Streamlit",
                "Jupyter Notebook",
              ].map((tool) => (
                <div
                  key={tool}
                  className="px-3 py-2 bg-secondary/50 rounded-lg text-sm text-foreground"
                >
                  {tool}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
