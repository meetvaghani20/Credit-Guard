import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState, useMemo, useEffect } from "react";
import { TrendingUp, AlertCircle, CheckCircle, Calculator, Building2, Percent, Table2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/hooks/use-toast";

// Prediction result interface
interface PredictionResult {
  riskScore: number;
  topic: string;
  defaultProbability: number;
  recommendation: string;
}

interface LoanType {
  id: number;
  name: string;
  default_min_rate: number;
  default_max_rate: number;
}

interface Bank {
  id: number;
  name: string;
}

interface BankRate {
  bank_id: number;
  loan_type_id: number;
  min_rate: number;
  max_rate: number;
}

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

// Simple topic detection based on keywords in the application text
const detectTopicFromText = (text: string): string => {
  const t = text.toLowerCase();

  if (t.includes("home") || t.includes("house") || t.includes("flat") || t.includes("property")) {
    return "Home";
  }
  if (
    t.includes("business") ||
    t.includes("startup") ||
    t.includes("shop") ||
    t.includes("company") ||
    t.includes("enterprise")
  ) {
    return "Business";
  }
  if (
    t.includes("education") ||
    t.includes("study") ||
    t.includes("college") ||
    t.includes("school") ||
    t.includes("university") ||
    t.includes("course")
  ) {
    return "Education";
  }
  if (
    t.includes("medical") ||
    t.includes("hospital") ||
    t.includes("treatment") ||
    t.includes("health") ||
    t.includes("surgery")
  ) {
    return "Medical";
  }
  if (
    t.includes("car") ||
    t.includes("vehicle") ||
    t.includes("bike") ||
    t.includes("auto")
  ) {
    return "Personal";
  }

  // Default bucket
  return "Personal";
};

// Rule-based risk score using amount + keywords
const calculateRiskScore = (amountValue: number, text: string): number => {
  let score = 40; // base

  // Amount based risk
  if (amountValue <= 100000) {
    score = 25;
  } else if (amountValue <= 500000) {
    score = 40;
  } else if (amountValue <= 1000000) {
    score = 55;
  } else {
    score = 75;
  }

  const t = text.toLowerCase();

  // Lower risk indicators
  if (
    t.includes("salary") ||
    t.includes("salaried") ||
    t.includes("government job") ||
    t.includes("permanent job") ||
    t.includes("secured") ||
    t.includes("collateral") ||
    t.includes("guarantee")
  ) {
    score -= 10;
  }

  // Higher risk indicators
  if (
    t.includes("urgent") ||
    t.includes("emergency") ||
    t.includes("loss") ||
    t.includes("losses") ||
    t.includes("default") ||
    t.includes("overdue") ||
    t.includes("due") ||
    t.includes("no income") ||
    t.includes("unemployed")
  ) {
    score += 15;
  }

  // Clamp between 5 and 95
  if (score < 5) score = 5;
  if (score > 95) score = 95;

  return Math.round(score);
};

// Convert risk score to default probability (tightly coupled)
const calculateDefaultProbability = (riskScore: number): number => {
  // Map 0–100 risk score to 5–95% probability range
  const probability = 5 + (riskScore / 100) * 90;
  return parseFloat(probability.toFixed(2));
};

// Simple recommendation based on risk score
const getRecommendationFromScore = (riskScore: number): "Approve" | "Review" => {
  return riskScore < 50 ? "Approve" : "Review";
};

export default function Predict() {
  const [loanText, setLoanText] = useState("");
  const [amount, setAmount] = useState("");
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loanTypes, setLoanTypes] = useState<LoanType[]>([]);
  const [banksList, setBanksList] = useState<Bank[]>([]);
  const [bankRatesList, setBankRatesList] = useState<BankRate[]>([]);
  const { toast } = useToast();

  // EMI Calculator states
  const [emiLoanTypeId, setEmiLoanTypeId] = useState<string>("");
  const [emiPrincipal, setEmiPrincipal] = useState<string>("");
  const [emiTenure, setEmiTenure] = useState<string>("");
  const [emiRate, setEmiRate] = useState<string>("");

  useEffect(() => {
    fetchLoanTypes();
  }, []);

  const fetchLoanTypes = async () => {
    try {
      const [loansRes, banksRes, ratesRes] = await Promise.all([
        supabase.from('loan_types').select('*').order('name'),
        supabase.from('banks').select('*').order('name'),
        supabase.from('bank_rates').select('*'),
      ]);

      if (loansRes.data) {
        setLoanTypes(loansRes.data);
        if (loansRes.data.length > 0) {
          setEmiLoanTypeId(loansRes.data[0].id.toString());
        }
      }
      if (banksRes.data) {
        setBanksList(banksRes.data);
      }
      if (ratesRes.data) {
        setBankRatesList(ratesRes.data);
      }

      if (loansRes.error) console.error("Error fetching loan types:", loansRes.error);
      if (banksRes.error) console.error("Error fetching banks:", banksRes.error);
      if (ratesRes.error) console.error("Error fetching bank rates:", ratesRes.error);
    } catch (error) {
      console.error("Error fetching reference data:", error);
    }
  };

  const selectedLoanType = loanTypes.find(l => l.id.toString() === emiLoanTypeId);

  // Initialize interest rate when component loads or loan type changes
  useEffect(() => {
    if (selectedLoanType) {
      const avgRate = ((selectedLoanType.default_min_rate + selectedLoanType.default_max_rate) / 2).toFixed(2);
      setEmiRate(avgRate);
    }
  }, [emiLoanTypeId, selectedLoanType]);

  const handlePredict = async () => {
    if (!loanText || !amount) return;

    setIsLoading(true);

    const numericAmount = parseFloat(amount) || 0;
    const topic = detectTopicFromText(loanText);
    const score = calculateRiskScore(numericAmount, loanText);
    const probability = calculateDefaultProbability(score);
    const recommendation = getRecommendationFromScore(score);
    const riskLevel = score < 33 ? "Low" : score < 67 ? "Medium" : "High";

    try {
      // Insert into Supabase
      const { error } = await supabase.from('predictions').insert({
        applicant_name: "Current User", // In real app, get from auth
        loan_amount: parseFloat(amount),
        loan_purpose: loanText,
        risk_score: score,
        risk_level: riskLevel,
        status: recommendation === "Approve" ? "Approved" : recommendation,
        topic: topic,
        default_probability: probability,
        loan_id: `L${Math.floor(Math.random() * 10000)}`
      });

      if (error) throw error;

      setPrediction({
        riskScore: score,
        topic: topic,
        defaultProbability: probability,
        recommendation: recommendation,
      });

      toast({
        title: "Prediction Complete",
        description: "The loan application has been analyzed and saved.",
      });

    } catch (error) {
      console.error("Error saving prediction:", error);
      toast({
        title: "Error",
        description: "Failed to save prediction result.",
        variant: "destructive"
      });
      // Still show result even if save failed
      setPrediction({
        riskScore: score,
        topic: topic,
        defaultProbability: probability,
        recommendation: recommendation,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getRiskLevel = (score: number) => {
    if (score < 33) return { label: "Low", color: "text-success", bg: "bg-success/10" };
    if (score < 67) return { label: "Medium", color: "text-warning", bg: "bg-warning/10" };
    return { label: "High", color: "text-destructive", bg: "bg-destructive/10" };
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

  const matchedLoanTypeForPrediction = useMemo(() => {
    if (!prediction || loanTypes.length === 0) return null;

    const topicName = prediction.topic.toLowerCase();

    // Map simple topics to loan type names for better matching
    const topicToLoanTypeName: Record<string, string> = {
      business: "Business Loan",
      personal: "Personal Loan",
      education: "Education Loan",
      medical: "Personal Loan",
      home: "Home Loan",
    };

    const desiredName = topicToLoanTypeName[topicName];
    if (desiredName) {
      const exact = loanTypes.find(
        (lt) => lt.name.toLowerCase() === desiredName.toLowerCase()
      );
      if (exact) return exact;
    }

    // Fallback: substring match
    return (
      loanTypes.find((lt) =>
        lt.name.toLowerCase().includes(topicName)
      ) || null
    );
  }, [prediction, loanTypes]);

  const getRateStringForBank = (bankId: number, loanTypeId: number) => {
    const specificRate = bankRatesList.find(
      (r) => r.bank_id === bankId && r.loan_type_id === loanTypeId
    );
    if (specificRate) {
      return `${specificRate.min_rate}% - ${specificRate.max_rate}%`;
    }

    const loanType = loanTypes.find((l) => l.id === loanTypeId);
    if (loanType) {
      return `${loanType.default_min_rate}% - ${loanType.default_max_rate}%`;
    }

    return "N/A";
  };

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
                <Label htmlFor="amount">Loan Amount ₹</Label>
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

        {/* Suggested Banks for Predicted Loan Category */}
        {prediction && matchedLoanTypeForPrediction && banksList.length > 0 && (
          <div className="mt-8">
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Table2 className="w-5 h-5 text-primary" />
                  Banks for {matchedLoanTypeForPrediction.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Based on the detected topic <span className="font-semibold text-foreground">"{prediction.topic}"</span>,
                  here are the interest rate ranges offered by all banks for this loan category.
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b border-border bg-accent/50">
                        <th className="text-left p-3 font-semibold text-foreground">Bank</th>
                        <th className="text-right p-3 font-semibold text-foreground">Interest Rate Range</th>
                      </tr>
                    </thead>
                    <tbody>
                      {banksList.map((bank) => (
                        <tr
                          key={bank.id}
                          className="border-b border-border hover:bg-accent/40 transition-colors"
                        >
                          <td className="p-3 text-foreground font-medium flex items-center gap-2">
                            <div className="p-1.5 bg-primary/10 rounded-full">
                              <Building2 className="w-4 h-4 text-primary" />
                            </div>
                            {bank.name}
                          </td>
                          <td className="p-3 text-right font-semibold text-primary">
                            {getRateStringForBank(bank.id, matchedLoanTypeForPrediction.id)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-muted-foreground mt-4 pt-4 border-t border-border">
                  * Rates are indicative and may vary based on your profile and bank policy.
                </p>
              </CardContent>
            </Card>
          </div>
        )}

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
                    <Select value={emiLoanTypeId} onValueChange={setEmiLoanTypeId}>
                      <SelectTrigger id="emi-loan-type">
                        <SelectValue placeholder="Select Loan Type" />
                      </SelectTrigger>
                      <SelectContent>
                        {loanTypes.map((type) => (
                          <SelectItem key={type.id} value={type.id.toString()}>
                            {type.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {selectedLoanType && (
                      <p className="text-xs text-muted-foreground">
                        Interest Rate: {selectedLoanType.default_min_rate}% - {selectedLoanType.default_max_rate}% p.a.
                      </p>
                    )}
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
                      min={selectedLoanType?.default_min_rate || 0}
                      max={selectedLoanType?.default_max_rate || 100}
                      step="0.01"
                    />
                    {selectedLoanType && (
                      <p className="text-xs text-muted-foreground">
                        Range: {selectedLoanType.default_min_rate}% - {selectedLoanType.default_max_rate}%
                      </p>
                    )}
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



