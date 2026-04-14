import Layout from "@/admin/components1/Layout";
import { Button } from "@/admin/components1/ui/button";
import { Card, CardContent } from "@/admin/components1/ui/card";
import { Link } from "react-router-dom";
import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { BackgroundWrapper } from "./components/BackgroundWrapper";
import {
  TrendingUp,
  BarChart3,
  Shield,
  Zap,
  FileText,
  Percent,
  Table2,
  ArrowRight,
  CheckCircle2
} from "lucide-react";

const features = [
  {
    name: "Advanced Topic Modeling",
    description: "Utilize LDA to discover hidden patterns in loan applications and identify risk factors.",
    icon: FileText,
  },
  {
    name: "Real-time Predictions",
    description: "Get instant default risk assessments for new loan applications with AI-powered analysis.",
    icon: Zap,
  },
  {
    name: "Comprehensive Analytics",
    description: "Visualize trends, patterns, and insights through interactive dashboards and charts.",
    icon: BarChart3,
  },
  {
    name: "Secure & Compliant",
    description: "Bank-grade security ensuring your sensitive financial data remains protected.",
    icon: Shield,
  },
];

const loanTypes = [
  "Home Loan",
  "Personal Loan",
  "Car/Auto Loan",
  "Education Loan",
  "Business Loan",
  "Gold Loan",
  "Credit Card Loan",
  "Loan Against Property",
  "Two-Wheeler Loan",
  "Agriculture Loan",
];

const interestRates: Record<string, string> = {
  "Home Loan": "7.8% - 9.5%",
  "Personal Loan": "10% - 24%",
  "Car/Auto Loan": "8.5% - 12.5%",
  "Education Loan": "8% - 13.5%",
  "Business Loan": "10% - 22%",
  "Gold Loan": "8% - 15%",
  "Credit Card Loan": "24% - 42% (APR)",
  "Loan Against Property": "8.5% - 13.5%",
  "Two-Wheeler Loan": "9% - 18%",
  "Agriculture Loan": "7% - 13%",
};

export default function Index() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <>
      <Helmet>
        <title>Loan Matrix - Advanced Loan Default Prediction</title>
        <meta name="description" content="AI-powered loan default prediction using LDA topic modeling. Analyze loan applications, identify risk patterns, and make data-driven lending decisions." />
        <meta name="keywords" content="loan prediction, AI, machine learning, default risk, LDA, topic modeling, financial analysis" />
      </Helmet>
      <Layout>
        <BackgroundWrapper />
        <div className="relative isolate overflow-hidden z-10">
          {/* Floating % Rates Box */}
          <div
            className="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden lg:block"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div className="relative">
              <Card className="w-20 h-20 flex flex-col items-center justify-center bg-background/80 backdrop-blur-md border-2 border-primary/20 hover:border-primary transition-all duration-300 hover:scale-110 hover:shadow-lg rounded-xl shadow-md cursor-pointer group">
                <Percent className="w-8 h-8 text-primary mb-1 transition-transform group-hover:rotate-12" />
                <span className="text-xs font-bold text-primary">Rates</span>
              </Card>

              {isHovered && (
                <div
                  className="absolute right-full mr-4 top-1/2 -translate-y-1/2 w-[600px] max-w-[90vw] animate-in fade-in-0 zoom-in-95 duration-200"
                >
                  <Card className="bg-background/95 backdrop-blur-md border-primary/20 shadow-2xl rounded-xl overflow-hidden">
                    <div className="p-6 max-h-[80vh] overflow-y-auto">
                      <div className="mb-4">
                        <h3 className="flex items-center gap-2 text-xl font-semibold leading-none tracking-tight mb-2">
                          <Table2 className="w-5 h-5 text-primary" />
                          All Loan Types & Interest Rates
                        </h3>
                        <p className="text-sm text-muted-foreground mt-2">
                          Complete reference table showing interest rate ranges for all loan types across all banks
                        </p>
                      </div>
                      <div className="mt-4">
                        <div className="overflow-x-auto">
                          <table className="w-full border-collapse">
                            <thead>
                              <tr className="border-b border-border bg-accent/50">
                                <th className="text-left p-3 font-semibold text-foreground">Loan Type</th>
                                <th className="text-right p-3 font-semibold text-foreground">Interest Rate Range</th>
                              </tr>
                            </thead>
                            <tbody>
                              {loanTypes.map((loan) => (
                                <tr
                                  key={loan}
                                  className="border-b border-border hover:bg-accent/50 transition-colors"
                                >
                                  <td className="p-3 text-foreground font-medium">{loan}</td>
                                  <td className="p-3 text-right font-semibold text-primary">
                                    {interestRates[loan]}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                        <p className="text-xs text-muted-foreground mt-4 pt-4 border-t border-border">
                          * Interest rates are subject to change and may vary based on individual eligibility.
                        </p>
                      </div>
                    </div>
                  </Card>
                </div>
              )}
            </div>
          </div>

          {/* Hero Section */}
          <div className="relative px-6 pt-14 lg:px-8 pb-20">
            <div className="mx-auto max-w-7xl">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Left Content */}
                <div className="text-center lg:text-left pt-10 sm:pt-16">
                  <div className="flex justify-center lg:justify-start mb-6">
                    {/* <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary ring-1 ring-inset ring-primary/20">
                      <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
                      New AI Model v2.5 Live
                    </div> */}
                  </div>
                  <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl mb-6 leading-tight">
                    Welcome to Credit Duard <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600">
                      Smart Data Insights
                    </span>
                  </h1>
                  <p className="text-lg leading-8 text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0">
                    Harness the power of advanced topic modeling and machine learning. Analyze applications, detect hidden risks, and make data-driven decisions with confidence.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                    <Link to="/dashboard" className="w-full sm:w-auto">
                      <Button size="lg" className="w-full sm:w-auto text-base px-8 shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all hover:-translate-y-1">
                        <BarChart3 className="w-5 h-5 mr-2" />
                        View Dashboard
                      </Button>
                    </Link>
                    <Link to="/predict" className="w-full sm:w-auto">
                      <Button size="lg" variant="outline" className="w-full sm:w-auto text-base px-8 hover:bg-secondary/50">
                        <TrendingUp className="w-5 h-5 mr-2" />
                        Try Prediction
                      </Button>
                    </Link>
                  </div>
                  <div className="mt-10 flex items-center justify-center lg:justify-start gap-6 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                      <span>99.9% Uptime</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                      <span>Bank Grade Security</span>
                    </div>
                  </div>
                </div>

                {/* Right Graphic - 3D Card Effect */}
                <div className="relative hidden lg:block h-[500px]">
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-purple-500/20 rounded-full blur-3xl opacity-30 animate-pulse" />

                  <div className="relative h-full flex items-center justify-center perspective-1000">
                    <div className="relative w-80 h-96 bg-background/40 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-6 flex flex-col justify-between transform rotate-y-12 hover:rotate-y-0 transition-transform duration-500 ease-out">
                      {/* Card Header */}
                      <div className="flex justify-between items-center border-b border-white/5 pb-4">
                        <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center">
                          <Shield className="w-4 h-4 text-primary" />
                        </div>
                        <span className="text-xs font-mono text-muted-foreground">ID: #LN-8832</span>
                      </div>

                      {/* Card Body - Chart Simulation */}
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Risk Score</span>
                          <span className="font-bold text-green-500">Low (12%)</span>
                        </div>
                        <div className="h-2 bg-secondary rounded-full overflow-hidden">
                          <div className="h-full w-[12%] bg-green-500 rounded-full" />
                        </div>

                        <div className="flex justify-between text-sm mt-4">
                          <span className="text-muted-foreground">Confidence</span>
                          <span className="font-bold">98.5%</span>
                        </div>
                        <div className="h-32 mt-4 bg-gradient-to-t from-primary/10 to-transparent rounded-lg border border-primary/10 flex items-end justify-between px-2 pb-2 gap-1">
                          {[30, 50, 40, 70, 50, 80, 60].map((h, i) => (
                            <div key={i} className="w-full bg-primary/60 rounded-t-sm hover:bg-primary transition-colors" style={{ height: `${h}%` }} />
                          ))}
                        </div>
                      </div>

                      {/* Floating Element */}
                      <div className="absolute -right-12 top-10 bg-background/80 backdrop-blur-md p-3 rounded-xl shadow-xl border border-white/10 animate-bounce">
                        <div className="flex items-center gap-3">
                          <div className="p-1.5 bg-green-500/20 rounded-lg">
                            <CheckCircle2 className="w-4 h-4 text-green-500" />
                          </div>
                          <div className="text-xs">
                            <p className="font-bold">Approved</p>
                            <p className="text-muted-foreground">Just now</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Features Section */}
          <div className="mx-auto max-w-7xl px-6 lg:px-8 pb-24">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Powerful Features for Smarter Lending
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Everything you need to analyze, predict, and manage loan default risks effectively.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <Card key={feature.name} className="border-border/50 bg-background/50 backdrop-blur-sm hover:shadow-xl hover:border-primary/50 transition-all duration-300 group">
                  <CardContent className="p-6">
                    <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4 group-hover:scale-110 transition-transform duration-300">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {feature.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="mx-auto max-w-7xl px-6 lg:px-8 pb-24">
            <Card className="bg-primary text-primary-foreground border-0 shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-soft-light" />
              <div className="absolute -right-20 -top-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
              <CardContent className="p-12 text-center relative z-10">
                <h2 className="text-3xl font-bold mb-4">
                  Ready to Transform Your Lending Process?
                </h2>
                <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
                  Start analyzing loan applications and predicting default risks with our advanced AI platform today.
                </p>
                <Link to="/predict">
                  <Button size="lg" variant="secondary" className="text-base px-8 shadow-xl hover:scale-105 transition-transform">
                    <TrendingUp className="w-5 h-5 mr-2" />
                    Start Predicting
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </Layout>
    </>
  );
}
