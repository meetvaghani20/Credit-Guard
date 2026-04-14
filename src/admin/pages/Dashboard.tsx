import Layout from "@/admin/components1/Layout";
import StatCard from "@/admin/components1/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/admin/components1/ui/card";
import {
  DollarSign,
  TrendingUp,
  Users,
  AlertTriangle,
  FileText,
  CheckCircle,
  Eye,
  BarChart3,
  PieChart as PieChartIcon,
  IndianRupee
} from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Pie, PieChart, Cell } from "recharts";
import { useState, Suspense, lazy, Component, ErrorInfo, ReactNode, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import PowerBIIframe from "@/components/PowerBIIframe";

// Lazy load 3D chart to prevent blocking app load
// Wrap in error handling to catch module loading errors
const Data3DChart = lazy(() =>
  import("@/components/Data3DChart").catch((error) => {
    console.warn("Failed to load 3D Chart component:", error);
    // Return a fallback component
    return {
      default: () => (
        <div className="w-full h-96 border border-border rounded-lg flex items-center justify-center bg-muted/50">
          <div className="text-center p-6">
            <AlertTriangle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-sm text-muted-foreground">
              3D visualization is temporarily unavailable
            </p>
          </div>
        </div>
      ),
    };
  })
);

// Error boundary for 3D chart
class ChartErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.warn("3D Chart error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-96 border border-border rounded-lg flex items-center justify-center bg-muted/50">
          <div className="text-center p-6">
            <AlertTriangle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-sm text-muted-foreground">
              3D visualization is temporarily unavailable
            </p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

interface Prediction {
  id: number;
  loan_id: string;
  topic: string;
  risk_level: string;
  status: string;
  risk_score: number;
  loan_amount: number;
  default_probability: number;
}

export default function Dashboard() {
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [loading, setLoading] = useState(true);

  // Derived Stats
  const [stats, setStats] = useState({
    totalLoans: 0,
    defaultRate: 0,
    avgAmount: 0,
    activeTopics: 0
  });

  const [chartData, setChartData] = useState<{
    defaultRateByTopic: { topic: string; rate: number; applications: number }[];
    riskDistribution: { name: string; value: number; color: string }[];
  }>({
    defaultRateByTopic: [],
    riskDistribution: []
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const { data, error } = await supabase
        .from('predictions')
        .select('*')
        .order('created_at', { ascending: false });

      if (data) {
        setPredictions(data);
        calculateStats(data);
      }
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (data: Prediction[]) => {
    if (data.length === 0) return;

    // 1. Total Loans
    const totalLoans = data.length;

    // 2. Default Rate (Simple heuristic: risk_score > 60 is potential default)
    const defaults = data.filter(p => p.risk_score > 60).length;
    const defaultRate = (defaults / totalLoans) * 100;

    // 3. Avg Amount
    const totalAmount = data.reduce((sum, p) => sum + (p.loan_amount || 0), 0);
    const avgAmount = totalAmount / totalLoans;

    // 4. Active Topics
    const topics = new Set(data.map(p => p.topic));
    const activeTopics = topics.size;

    setStats({
      totalLoans,
      defaultRate,
      avgAmount,
      activeTopics
    });

    // Chart 1: Default Rate by Topic
    const topicStats: Record<string, { total: number, defaults: number }> = {};
    data.forEach(p => {
      if (!topicStats[p.topic]) topicStats[p.topic] = { total: 0, defaults: 0 };
      topicStats[p.topic].total += 1;
      if (p.risk_score > 60) topicStats[p.topic].defaults += 1;
    });

    const defaultRateByTopic = Object.keys(topicStats).map(topic => ({
      topic,
      rate: parseFloat(((topicStats[topic].defaults / topicStats[topic].total) * 100).toFixed(1)),
      applications: topicStats[topic].total
    }));

    // Chart 2: Risk Distribution
    const riskCounts = { Low: 0, Medium: 0, High: 0 };
    data.forEach(p => {
      const level = p.risk_level === 'Low' || p.risk_level === 'Medium' || p.risk_level === 'High'
        ? p.risk_level
        : 'Low';
      riskCounts[level]++;
    });

    const riskDistribution = [
      { name: "Low Risk", value: riskCounts.Low, color: "hsl(var(--success))" },
      { name: "Medium Risk", value: riskCounts.Medium, color: "hsl(var(--warning))" },
      { name: "High Risk", value: riskCounts.High, color: "hsl(var(--destructive))" },
    ];

    setChartData({
      defaultRateByTopic,
      riskDistribution
    });
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Analytics Dashboard</h1>
          <p className="text-muted-foreground">Overview of loan application analytics and risk assessment</p>
        </div>

        {loading ? (
          <div className="flex justify-center p-12">Loading...</div>
        ) : (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
              <StatCard
                title="Total Loans"
                value={stats.totalLoans.toString()}
                icon={FileText}
                trend={{ value: "Live Data", isPositive: true }}
              />
              <StatCard
                title="Default Risk Rate"
                value={`${stats.defaultRate.toFixed(1)}%`}
                icon={AlertTriangle}
                variant="warning"
              />
              <StatCard
                title="Avg Loan Amount"
                value={`₹${Math.round(stats.avgAmount).toLocaleString()}`}
                icon={IndianRupee}
                variant="success"
              />
              <StatCard
                title="Active Topics"
                value={stats.activeTopics.toString()}
                icon={TrendingUp}
              />
            </div>


            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {/* Default Rate by Topic */}
              <Card className="bg-card/50 backdrop-blur-sm border-border/50 shadow-xl overflow-hidden animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-primary" />
                    Risk Rate by Topic
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={chartData.defaultRateByTopic}>
                      <XAxis
                        dataKey="topic"
                        stroke="hsl(var(--muted-foreground))"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                      />
                      <YAxis
                        stroke="hsl(var(--muted-foreground))"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(value) => `${value}%`}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--popover))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "var(--radius)",
                          boxShadow: "var(--shadow-xl)"
                        }}
                        cursor={{ fill: 'hsl(var(--accent) / 0.1)' }}
                      />
                      <Bar
                        dataKey="rate"
                        fill="url(#colorRate)"
                        radius={[6, 6, 0, 0]}
                        animationDuration={1500}
                      >
                        {/* Define gradient directly in the chart if needed, or use CSS var in fill */}
                      </Bar>
                      <defs>
                        <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8} />
                          <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0.1} />
                        </linearGradient>
                      </defs>
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Risk Distribution */}
              <Card className="bg-card/50 backdrop-blur-sm border-border/50 shadow-xl overflow-hidden animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <PieChartIcon className="w-5 h-5 text-primary" />
                    Risk Distribution
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={chartData.riskDistribution}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
                        outerRadius={100}
                        innerRadius={60}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {chartData.riskDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={2} stroke="hsl(var(--background))" />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--popover))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "var(--radius)",
                          boxShadow: "var(--shadow-xl)"
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Power BI Dashboard */}
            <div className="mb-8">
              <PowerBIIframe height="900px" />
            </div>

            {/* 3D Visualization */}
            <Card className="mb-8 bg-card/50 backdrop-blur-sm border-border/50 shadow-xl overflow-hidden animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Eye className="w-5 h-5 text-primary" />
                  3D Risk Analysis
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Interactive 3D visualization of loan risk patterns. Use mouse to rotate, zoom, and explore.
                </p>
              </CardHeader>
              <CardContent>
                <ChartErrorBoundary>
                  <Suspense
                    fallback={
                      <div className="w-full h-96 border border-border rounded-lg flex items-center justify-center bg-muted/50">
                        <div className="text-center">
                          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
                          <p className="text-sm text-muted-foreground">Loading 3D visualization...</p>
                        </div>
                      </div>
                    }
                  >
                    <Data3DChart
                      data={chartData.defaultRateByTopic.map(d => ({
                        label: d.topic,
                        value: d.rate,
                        color: "#3b82f6"
                      }))}
                    />
                  </Suspense>
                </ChartErrorBoundary>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="bg-card/50 backdrop-blur-sm border-border/50 shadow-xl animate-in fade-in slide-in-from-bottom-8 duration-700 delay-400">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary" />
                  Recent Predictions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {predictions.slice(0, 5).map((loan, index) => (
                    <div
                      key={loan.id}
                      className="flex items-center justify-between p-4 bg-background/50 hover:bg-accent/50 border border-border/50 rounded-lg transition-all duration-200 hover:scale-[1.01] hover:shadow-md"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-mono text-xs font-bold text-primary">
                          {loan.loan_id.slice(-3)}
                        </div>
                        <div>
                          <div className="font-medium text-foreground">{loan.loan_id}</div>
                          <div className="text-xs text-muted-foreground">{loan.topic}</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <span className={`px-3 py-1 text-xs font-medium rounded-full border ${loan.risk_level === "Low" ? "bg-success/10 text-success border-success/20" :
                          loan.risk_level === "Medium" ? "bg-warning/10 text-warning border-warning/20" :
                            "bg-destructive/10 text-destructive border-destructive/20"
                          }`}>
                          {loan.risk_level} Risk
                        </span>
                        <div className="text-right w-20">
                          <span className="text-sm font-bold text-foreground">{loan.risk_score}</span>
                          <span className="text-xs text-muted-foreground">/100</span>
                        </div>
                        <span className={`flex items-center text-xs font-medium px-2 py-1 rounded ${loan.status === "Approved" ? "text-success bg-success/5" :
                          loan.status === "Review" ? "text-warning bg-warning/5" :
                            "text-destructive bg-destructive/5"
                          }`}>
                          {loan.status === "Approved" && <CheckCircle className="w-3 h-3 mr-1" />}
                          {loan.status === "Review" && <AlertTriangle className="w-3 h-3 mr-1" />}
                          {loan.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </Layout>
  );
}



