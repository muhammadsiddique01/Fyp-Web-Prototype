import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Database, Globe } from "lucide-react"

const researchPapers = [
  {
    authors: "Awad, M. et al.",
    year: "2023",
    title: "Stock Market Prediction Using Deep Reinforcement Learning",
    journal: "Applied System Innovation",
  },
  {
    authors: "IEEE Access",
    year: "2024",
    title: "A Multifaceted Approach to Stock Market Trading Using Reinforcement Learning",
    journal: "IEEE Access",
  },
]

const dataSources = [
  "Pakistan Stock Exchange (PSX) – Historical Stock Data",
  "PSX Data Portal (DPS) – Downloaded CSV Files",
]

const competitors = [
  "TradingView",
  "QuantConnect",
  "MetaTrader",
]

export default function ReferencesPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">References</h1>
          <p className="text-muted-foreground">
            Research papers, data sources, and related platforms
          </p>
        </div>

        {/* Research Papers */}
        <Card className="border border-border">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              Research Paper Citations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {researchPapers.map((paper, index) => (
                <div key={index} className="p-4 bg-secondary/30 rounded-lg">
                  <p className="text-sm text-foreground">
                    <span className="font-medium">{paper.authors}</span> ({paper.year}).{" "}
                    <em>{paper.title}</em>.{" "}
                    <span className="text-muted-foreground">{paper.journal}</span>.
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Data Sources */}
        <Card className="border border-border">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Database className="w-5 h-5 text-primary" />
              Data Sources
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {dataSources.map((source, index) => (
                <li key={index} className="flex items-center gap-3 text-muted-foreground">
                  <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                  {source}
                </li>
              ))}
            </ul>
            <p className="text-xs text-muted-foreground mt-3">
              *Only historical data is used for academic analysis. No real-time or paid data sources are integrated.
            </p>
          </CardContent>
        </Card>

        {/* Competitor Platforms */}
        <Card className="border border-border">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Globe className="w-5 h-5 text-primary" />
              Related Trading Platforms
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {competitors.map((platform) => (
                <div
                  key={platform}
                  className="px-3 py-2 bg-secondary/50 rounded-lg text-sm text-muted-foreground"
                >
                  {platform}
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-4">
              *These platforms are listed solely for feature comparison and are not used in the system implementation.
            </p>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
