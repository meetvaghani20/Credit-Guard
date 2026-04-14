import Layout from "@/admin/components1/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState, useMemo, useEffect } from "react";
import { TrendingUp, AlertCircle, CheckCircle, Calculator, Building2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Prediction result interface
interface PredictionResult {
  riskScore: number;
  topic: string;
  defaultProbability: number;
  recommendation: string;
}

// Axis Bank Interest Rates
const axisBankRates: Record<string, { min: number; max: number }> = {
  "Home Loan": { min: 8.3, max: 9.7 },
  "Personal Loan": { min: 10.99, max: 23 },
  "Car/Auto Loan": { min: 8.7, max: 12 },
  "Education Loan": { min: 8.6, max: 13 },
  "Business Loan": { min: 10.9, max: 21.5 },
  "Gold Loan": { min: 8.25, max: 14.4 },
  "Loan Against Property": { min: 8.75, max: 13.1 },
  "Two-Wheeler Loan": { min: 9.15, max: 16.85 },
  "Agriculture Loan": { min: 7.35, max: 11.9 },
};

const loanTypes = Object.keys(axisBankRates);

// EMI Calculation Function
const calculateEMI = (principal: number, rate: number, tenure: number): number => {
  if (principal <= 0 || rate <= 0 || tenure <= 0) return 0;

  const monthlyRate = rate / 12 / 100;
  const tenureMonths = tenure * 12;

  if (monthlyRate === 0) {
    return principal / tenureMonths;
  }

  const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) /
    (Math.pow(1 + monthlyRate, tenureMonths) - 1);

  return emi;
};

export default function Predict() {
  const [loanText, setLoanText] = useState("");
  const [amount, setAmount] = useState("");
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // EMI Calculator states
  const [emiLoanType, setEmiLoanType] = useState<string>("Home Loan");
  const [emiPrincipal, setEmiPrincipal] = useState<string>("");
  const [emiTenure, setEmiTenure] = useState<string>("");
  const [emiRate, setEmiRate] = useState<string>("");

  // Initialize interest rate when component loads or loan type changes
  useEffect(() => {
    const rates = axisBankRates[emiLoanType];
    if (rates) {
      const avgRate = ((rates.min + rates.max) / 2).toFixed(2);
      setEmiRate(avgRate);
    }
  }, [emiLoanType]);

  const handlePredict = () => {
    if (!loanText || !amount) return;

    setIsLoading(true);
    // Simulate prediction
    setTimeout(() => {
      setPrediction({
        riskScore: Math.floor(Math.random() * 100),
        topic: ["Business", "Personal", "Education", "Medical", "Home"][Math.floor(Math.random() * 5)],
        defaultProbability: Math.random() * 100,
        recommendation: Math.random() > 0.5 ? "Approve" : "Review",
      });
      setIsLoading(false);
    }, 1500);
  };

  const getRiskLevel = (score: number) => {
    if (score < 33) return { label: "Low", color: "text-success", bg: "bg-success/10" };
    if (score < 67) return { label: "Medium", color: "text-warning", bg: "bg-warning/10" };
    return { label: "High", color: "text-destructive", bg: "bg-destructive/10" };
  };

  // EMI Calculator logic
  const handleLoanTypeChange = (value: string) => {
    setEmiLoanType(value);
    const rates = axisBankRates[value];
    if (rates) {
      // Set to average rate
      const avgRate = ((rates.min + rates.max) / 2).toFixed(2);
      setEmiRate(avgRate);
    }
  };

  const emiResults = useMemo(() => {
    const principal = parseFloat(emiPrincipal) || 0;
    const rate = parseFloat(emiRate) || 0;
    const tenure = parseFloat(emiTenure) || 0;

    if (principal <= 0 || rate <= 0 || tenure <= 0) {
      return null;
    }

    const emi = calculateEMI(principal, rate, tenure);
    const totalAmount = emi * tenure * 12;
    const totalInterest = totalAmount - principal;

    return {
      emi: emi,
      totalAmount: totalAmount,
      totalInterest: totalInterest,
      principal: principal,
    };
  }, [emiPrincipal, emiRate, emiTenure]);

  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Loan Default Prediction</h1>
          <p className="text-muted-foreground">Enter loan application details to predict default risk</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input Form */}
          <Card>
            <CardHeader>
              <CardTitle>Loan Application Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="amount">Loan Amount (₹)</Label>
                <Input
                  id="amount"
                  type="number"
                  placeholder="Enter loan amount"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="application">Application Text</Label>
                <Textarea
                  id="application"
                  placeholder="Enter the loan application text here... Include details about purpose, business plan, income, etc."
                  className="min-h-[200px]"
                  value={loanText}
                  onChange={(e) => setLoanText(e.target.value)}
                />
              </div>

              <Button
                onClick={handlePredict}
                disabled={!loanText || !amount || isLoading}
                className="w-full"
                size="lg"
              >
                {isLoading ? (
                  <>Processing...</>
                ) : (
                  <>
                    <TrendingUp className="w-5 h-5 mr-2" />
                    Predict Risk
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Prediction Results */}
          <Card>
            <CardHeader>
              <CardTitle>Prediction Results</CardTitle>
            </CardHeader>
            <CardContent>
              {!prediction && !isLoading && (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="p-4 bg-muted rounded-full mb-4">
                    <TrendingUp className="w-12 h-12 text-muted-foreground" />
                  </div>
                  <p className="text-muted-foreground">
                    Enter loan details and click "Predict Risk" to see results
                  </p>
                </div>
              )}

              {isLoading && (
                <div className="flex flex-col items-center justify-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
                  <p className="text-muted-foreground">Analyzing application...</p>
                </div>
              )}

              {prediction && !isLoading && (
                <div className="space-y-6">
                  {/* Risk Score */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-muted-foreground">Risk Score</span>
                      <span className="text-2xl font-bold text-foreground">{prediction.riskScore}/100</span>
                    </div>
                    <Progress value={prediction.riskScore} className="h-3" />
                    <div className="mt-2">
                      {(() => {
                        const risk = getRiskLevel(prediction.riskScore);
                        return (
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${risk.bg} ${risk.color}`}>
                            {risk.label} Risk
                          </span>
                        );
                      })()}
                    </div>
                  </div>

                  {/* Topic Classification */}
                  <div className="p-4 bg-accent rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Detected Topic</p>
                    <p className="text-lg font-semibold text-foreground">{prediction.topic}</p>
                  </div>

                  {/* Default Probability */}
                  <div className="p-4 bg-accent rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Default Probability</p>
                    <p className="text-lg font-semibold text-foreground">
                      {prediction.defaultProbability.toFixed(2)}%
                    </p>
                  </div>

                  {/* Recommendation */}
                  <div className={`p-4 rounded-lg ${prediction.recommendation === "Approve"
                      ? "bg-success/10 border border-success/20"
                      : "bg-warning/10 border border-warning/20"
                    }`}>
                    <div className="flex items-center space-x-2">
                      {prediction.recommendation === "Approve" ? (
                        <CheckCircle className="w-5 h-5 text-success" />
                      ) : (
                        <AlertCircle className="w-5 h-5 text-warning" />
                      )}
                      <div>
                        <p className="text-sm text-muted-foreground">Recommendation</p>
                        <p className={`text-lg font-semibold ${prediction.recommendation === "Approve" ? "text-success" : "text-warning"
                          }`}>
                          {prediction.recommendation}
                        </p>
                      </div>
                    </div>
                  </div>

                  <Button variant="outline" className="w-full" onClick={() => setPrediction(null)}>
                    Clear Results
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* EMI Calculator Section */}
        <div className="mt-8">
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="w-5 h-5 text-primary" />
                Loan EMI Calculator
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Input Section */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="emi-loan-type">Loan Type</Label>
                    <Select value={emiLoanType} onValueChange={handleLoanTypeChange}>
                      <SelectTrigger id="emi-loan-type">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {loanTypes.map((type) => (
                          <SelectItem key={type} value={type}>
                            {type}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-muted-foreground">
                      Interest Rate: {axisBankRates[emiLoanType]?.min}% - {axisBankRates[emiLoanType]?.max}% p.a.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="emi-principal">Loan Amount (₹)</Label>
                    <Input
                      id="emi-principal"
                      type="number"
                      placeholder="Enter loan amount"
                      value={emiPrincipal}
                      onChange={(e) => setEmiPrincipal(e.target.value)}
                      min="0"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="emi-rate">Interest Rate (% p.a.)</Label>
                    <Input
                      id="emi-rate"
                      type="number"
                      placeholder="Enter interest rate"
                      value={emiRate}
                      onChange={(e) => setEmiRate(e.target.value)}
                      min={axisBankRates[emiLoanType]?.min || 0}
                      max={axisBankRates[emiLoanType]?.max || 100}
                      step="0.01"
                    />
                    <p className="text-xs text-muted-foreground">
                      Range: {axisBankRates[emiLoanType]?.min}% - {axisBankRates[emiLoanType]?.max}%
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="emi-tenure">Loan Tenure (Years)</Label>
                    <Input
                      id="emi-tenure"
                      type="number"
                      placeholder="Enter tenure in years"
                      value={emiTenure}
                      onChange={(e) => setEmiTenure(e.target.value)}
                      min="1"
                      max="30"
                    />
                  </div>
                </div>

                {/* Results Section */}
                <div className="space-y-4">
                  {emiResults ? (
                    <>
                      <div className="p-6 bg-primary/5 rounded-lg border border-primary/10">
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-sm text-muted-foreground">Monthly EMI</span>
                          <Building2 className="w-5 h-5 text-primary" />
                        </div>
                        <p className="text-3xl font-bold text-primary">
                          ₹{emiResults.emi.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-4">
                        <div className="p-4 bg-accent rounded-lg">
                          <p className="text-sm text-muted-foreground mb-1">Principal Amount</p>
                          <p className="text-lg font-semibold text-foreground">
                            ₹{emiResults.principal.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                          </p>
                        </div>

                        <div className="p-4 bg-accent rounded-lg">
                          <p className="text-sm text-muted-foreground mb-1">Total Interest</p>
                          <p className="text-lg font-semibold text-foreground">
                            ₹{emiResults.totalInterest.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                          </p>
                        </div>

                        <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
                          <p className="text-sm text-muted-foreground mb-1">Total Amount Payable</p>
                          <p className="text-xl font-bold text-primary">
                            ₹{emiResults.totalAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                          </p>
                        </div>
                      </div>

                      <div className="p-4 bg-muted/50 rounded-lg">
                        <p className="text-xs text-muted-foreground">
                          <strong>Note:</strong> EMI calculation is based on reducing balance method.
                          Actual EMI may vary based on Axis Bank's terms and conditions, processing fees,
                          and other charges. Please contact Axis Bank for exact EMI calculation.
                        </p>
                      </div>
                    </>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                      <div className="p-4 bg-muted rounded-full mb-4">
                        <Calculator className="w-12 h-12 text-muted-foreground" />
                      </div>
                      <p className="text-muted-foreground">
                        Enter loan details to calculate your EMI
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}



