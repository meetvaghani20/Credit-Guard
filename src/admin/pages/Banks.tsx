import Layout from "@/admin/components1/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Building2, Percent, TrendingUp, Table2 } from "lucide-react";
import { useState } from "react";

const banks = [
  "HDFC Bank",
  "ICICI Bank",
  "State Bank of India (SBI)",
  "Kotak Mahindra Bank",
  "Axis Bank",
  "Bank of Baroda",
  "Punjab National Bank (PNB)",
  "Union Bank of India",
  "IndusInd Bank",
  "Indian Overseas Bank",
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

// Interest rate data based on the image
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

const bankInterestRates: Record<string, Partial<Record<string, string>>> = {
  "HDFC Bank": {
    "Home Loan": "8.25% - 9.65%",
    "Personal Loan": "10.99% - 21%",
    "Car/Auto Loan": "8.6% - 11.75%",
    "Education Loan": "8.75% - 12.9%",
    "Business Loan": "11% - 20%",
    "Gold Loan": "8.4% - 13.5%",
    "Credit Card Loan": "30% - 42% (APR)",
    "Loan Against Property": "8.9% - 12.9%",
    "Two-Wheeler Loan": "9.25% - 16.5%",
    "Agriculture Loan": "7.35% - 11.5%",
  },
  "ICICI Bank": {
    "Home Loan": "8.4% - 9.75%",
    "Personal Loan": "11.5% - 22%",
    "Car/Auto Loan": "8.75% - 12%",
    "Education Loan": "9% - 13%",
    "Business Loan": "11.25% - 21%",
    "Gold Loan": "8.2% - 14%",
    "Credit Card Loan": "32% - 40% (APR)",
    "Loan Against Property": "9% - 13%",
    "Two-Wheeler Loan": "9.5% - 17%",
    "Agriculture Loan": "7.4% - 12%",
  },
  "State Bank of India (SBI)": {
    "Home Loan": "8.1% - 9.4%",
    "Personal Loan": "10.5% - 18.5%",
    "Car/Auto Loan": "8.45% - 11.5%",
    "Education Loan": "8.1% - 11.75%",
    "Business Loan": "10.5% - 19%",
    "Gold Loan": "7.8% - 12.5%",
    "Credit Card Loan": "25% - 38% (APR)",
    "Loan Against Property": "8.6% - 12.5%",
    "Two-Wheeler Loan": "9% - 16%",
    "Agriculture Loan": "7% - 11%",
  },
  "Kotak Mahindra Bank": {
    "Home Loan": "8.35% - 9.85%",
    "Personal Loan": "11% - 24%",
    "Car/Auto Loan": "8.9% - 12.25%",
    "Education Loan": "8.75% - 13.25%",
    "Business Loan": "11.25% - 22%",
    "Gold Loan": "8.5% - 15%",
    "Credit Card Loan": "30% - 41% (APR)",
    "Loan Against Property": "9.05% - 13.35%",
    "Two-Wheeler Loan": "9.4% - 17.5%",
    "Agriculture Loan": "7.5% - 12.5%",
  },
  "Axis Bank": {
    "Home Loan": "8.3% - 9.7%",
    "Personal Loan": "10.99% - 23%",
    "Car/Auto Loan": "8.7% - 12%",
    "Education Loan": "8.6% - 13%",
    "Business Loan": "10.9% - 21.5%",
    "Gold Loan": "8.25% - 14.4%",
    "Credit Card Loan": "31% - 41% (APR)",
    "Loan Against Property": "8.75% - 13.1%",
    "Two-Wheeler Loan": "9.15% - 16.85%",
    "Agriculture Loan": "7.35% - 11.9%",
  },
  "Bank of Baroda": {
    "Home Loan": "8.15% - 9.45%",
    "Personal Loan": "10.3% - 19%",
    "Car/Auto Loan": "8.4% - 11.6%",
    "Education Loan": "8.1% - 12.5%",
    "Business Loan": "10.4% - 19.5%",
    "Gold Loan": "8% - 13%",
    "Credit Card Loan": "26% - 38% (APR)",
    "Loan Against Property": "8.55% - 12.75%",
    "Two-Wheeler Loan": "8.95% - 16.3%",
    "Agriculture Loan": "7.05% - 11.25%",
  },
  "Punjab National Bank (PNB)": {
    "Home Loan": "8.2% - 9.6%",
    "Personal Loan": "10.5% - 20.5%",
    "Car/Auto Loan": "8.5% - 11.75%",
    "Education Loan": "8.2% - 12.75%",
    "Business Loan": "10.75% - 20.25%",
    "Gold Loan": "8.1% - 14.2%",
    "Credit Card Loan": "27% - 39% (APR)",
    "Loan Against Property": "8.7% - 12.95%",
    "Two-Wheeler Loan": "9.1% - 16.7%",
    "Agriculture Loan": "7.2% - 11.4%",
  },
  "Union Bank of India": {
    "Home Loan": "8.25% - 9.55%",
    "Personal Loan": "10.9% - 20%",
    "Car/Auto Loan": "8.55% - 11.9%",
    "Education Loan": "8.25% - 12.6%",
    "Business Loan": "10.85% - 20.5%",
    "Gold Loan": "8.25% - 13.75%",
    "Credit Card Loan": "28% - 39% (APR)",
    "Loan Against Property": "8.8% - 13.1%",
    "Two-Wheeler Loan": "9.2% - 16.9%",
    "Agriculture Loan": "7.3% - 11.6%",
  },
  "IndusInd Bank": {
    "Home Loan": "8.45% - 9.9%",
    "Personal Loan": "11.25% - 23.5%",
    "Car/Auto Loan": "8.9% - 12.4%",
    "Education Loan": "8.9% - 13.4%",
    "Business Loan": "11.4% - 22.2%",
    "Gold Loan": "8.35% - 14.6%",
    "Credit Card Loan": "32% - 42% (APR)",
    "Loan Against Property": "9.15% - 13.45%",
    "Two-Wheeler Loan": "9.4% - 17.25%",
    "Agriculture Loan": "7.45% - 12%",
  },
  "Indian Overseas Bank": {
    "Home Loan": "8.3% - 9.6%",
    "Personal Loan": "10.75% - 19.75%",
    "Car/Auto Loan": "8.55% - 11.85%",
    "Education Loan": "8.3% - 12.9%",
    "Business Loan": "10.65% - 20%",
    "Gold Loan": "8.05% - 13.8%",
    "Credit Card Loan": "27% - 38.5% (APR)",
    "Loan Against Property": "8.7% - 12.85%",
    "Two-Wheeler Loan": "9.05% - 16.5%",
    "Agriculture Loan": "7.25% - 11.7%",
  },
};

const getBankLoanRate = (bank: string, loanType: string) => {
  const bankRates = bankInterestRates[bank];
  if (bankRates && bankRates[loanType]) {
    return bankRates[loanType];
  }
  return interestRates[loanType];
};

export default function NewPage() {
  const [selectedBank, setSelectedBank] = useState<string>("");
  const [selectedLoan, setSelectedLoan] = useState<string>("");
  const [selectedComparisonBanks, setSelectedComparisonBanks] = useState<string[]>([]);

  const handleComparisonBankToggle = (bank: string) => {
    setSelectedComparisonBanks((prev) =>
      prev.includes(bank) ? prev.filter((item) => item !== bank) : [...prev, bank]
    );
  };

  const clearComparison = () => setSelectedComparisonBanks([]);

  const getInterestRate = () => {
    if (selectedBank && selectedLoan) {
      return getBankLoanRate(selectedBank, selectedLoan);
    }
    if (selectedLoan && interestRates[selectedLoan]) {
      return interestRates[selectedLoan];
    }
    return null;
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Loan Interest Rate Finder</h1>
          <p className="text-muted-foreground">
            Select a bank and loan type to view the interest rate range
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Bank Selection Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-primary" />
                Select Bank
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="bank-select">Choose a Bank</Label>
                <Select value={selectedBank} onValueChange={setSelectedBank}>
                  <SelectTrigger id="bank-select" className="w-full">
                    <SelectValue placeholder="Select a bank" />
                  </SelectTrigger>
                  <SelectContent>
                    {banks.map((bank) => (
                      <SelectItem key={bank} value={bank}>
                        {bank}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              {selectedBank && (
                <div className="p-3 bg-accent rounded-lg">
                  <p className="text-sm text-muted-foreground">Selected:</p>
                  <p className="font-medium text-foreground">{selectedBank}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Loan Type Selection Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Select Loan Type
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="loan-select">Choose a Loan Type</Label>
                <Select value={selectedLoan} onValueChange={setSelectedLoan}>
                  <SelectTrigger id="loan-select" className="w-full">
                    <SelectValue placeholder="Select a loan type" />
                  </SelectTrigger>
                  <SelectContent>
                    {loanTypes.map((loan) => (
                      <SelectItem key={loan} value={loan}>
                        {loan}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              {selectedLoan && (
                <div className="p-3 bg-accent rounded-lg">
                  <p className="text-sm text-muted-foreground">Selected:</p>
                  <p className="font-medium text-foreground">{selectedLoan}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Multi-bank comparison selector */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Table2 className="w-5 h-5 text-primary" />
              Compare Multiple Banks
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Select multiple banks to compare their loan category pricing side by side.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {banks.map((bank) => (
                <label
                  key={`cmp-${bank}`}
                  className={`flex items-center gap-3 rounded-lg border px-4 py-3 cursor-pointer transition-colors ${
                    selectedComparisonBanks.includes(bank) ? "border-primary bg-primary/5" : "border-border"
                  }`}
                >
                  <Checkbox
                    checked={selectedComparisonBanks.includes(bank)}
                    onCheckedChange={() => handleComparisonBankToggle(bank)}
                    className="data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
                  />
                  <span className="text-sm font-medium text-foreground">{bank}</span>
                </label>
              ))}
            </div>
            {selectedComparisonBanks.length > 0 && (
              <div className="flex items-center justify-between flex-wrap gap-3">
                <p className="text-sm text-muted-foreground">
                  Selected for comparison: {selectedComparisonBanks.join(", ")}
                </p>
                <Button variant="ghost" onClick={clearComparison}>
                  Clear selection
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Multi-bank comparison table */}
        {selectedComparisonBanks.length > 0 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Loan Category Comparison
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse min-w-[600px]">
                  <thead>
                    <tr className="border-b border-border bg-accent/50">
                      <th className="text-left p-3 font-semibold text-foreground">Loan Type</th>
                      {selectedComparisonBanks.map((bank) => (
                        <th key={`head-${bank}`} className="text-right p-3 font-semibold text-foreground">
                          {bank}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {loanTypes.map((loan) => (
                      <tr key={`row-${loan}`} className="border-b border-border hover:bg-accent/30 transition-colors">
                        <td className="p-3 text-foreground font-medium">{loan}</td>
                        {selectedComparisonBanks.map((bank) => (
                          <td
                            key={`${bank}-${loan}`}
                            className={`p-3 text-right font-semibold ${
                              selectedLoan === loan && selectedBank === bank
                                ? "text-primary"
                                : "text-foreground"
                            }`}
                          >
                            {getBankLoanRate(bank, loan)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-muted-foreground mt-4 pt-4 border-t border-border">
                * Comparison data is indicative and compiled from publicly accessible sources. Always confirm the
                latest offers directly with the bank before applying.
              </p>
            </CardContent>
          </Card>
        )}

        {/* Interest Rate Display Card */}
        {selectedBank && selectedLoan && (
          <Card className="mb-8 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Percent className="w-5 h-5 text-primary" />
                Interest Rate Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-6 bg-primary/5 rounded-lg border border-primary/10">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-muted-foreground">Bank</p>
                    <p className="text-sm text-muted-foreground">Loan Type</p>
                  </div>
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-lg font-semibold text-foreground">{selectedBank}</p>
                    <p className="text-lg font-semibold text-foreground">{selectedLoan}</p>
                  </div>
                  <div className="pt-4 border-t border-border">
                    <p className="text-sm text-muted-foreground mb-2">Interest Rate Range</p>
                    <p className="text-3xl font-bold text-primary">{getInterestRate()}</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  * Interest rates are subject to change and may vary based on individual eligibility, 
                  credit score, and other factors. Please contact the bank for the most current rates.
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Selected Bank Loan Category Comparison */}
        {selectedBank && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-primary" />
                {selectedBank} Loan Categories
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Review how {selectedBank} prices each loan category to compare against other banks or discover better-suited products.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b border-border bg-accent/50">
                      <th className="text-left p-3 font-semibold text-foreground">Loan Category</th>
                      <th className="text-right p-3 font-semibold text-foreground">Interest Rate Range</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loanTypes.map((loan) => (
                      <tr
                        key={`${selectedBank}-${loan}`}
                        className={`border-b border-border hover:bg-accent/50 transition-colors ${
                          selectedLoan === loan ? "bg-primary/10" : ""
                        }`}
                      >
                        <td className="p-3 text-foreground font-medium">{loan}</td>
                        <td className="p-3 text-right font-semibold text-primary">
                          {getBankLoanRate(selectedBank, loan)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-muted-foreground mt-4 pt-4 border-t border-border">
                * Rates are indicative, sourced from publicly available information, and may change without prior notice.
              </p>
            </CardContent>
          </Card>
        )}

        {/* View All Rates Button */}
        <div className="flex justify-center">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" size="lg" className="gap-2">
                <Table2 className="w-4 h-4" />
                View All Loan Types & Interest Rates
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Table2 className="w-5 h-5 text-primary" />
                  All Loan Types & Interest Rates
                </DialogTitle>
                <DialogDescription>
                  Complete reference table showing interest rate ranges for all loan types across all banks
                </DialogDescription>
              </DialogHeader>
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
                          className={`border-b border-border hover:bg-accent/50 transition-colors ${
                            selectedLoan === loan ? "bg-primary/10" : ""
                          }`}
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
                  * Interest rates are subject to change and may vary based on individual eligibility, 
                  credit score, and other factors. Please contact the bank for the most current rates.
                </p>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </Layout>
  );
}


