import Layout from "@/components/Layout";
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
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

interface Bank {
  id: number;
  name: string;
}

interface LoanType {
  id: number;
  name: string;
  default_min_rate: number;
  default_max_rate: number;
}

interface BankRate {
  bank_id: number;
  loan_type_id: number;
  min_rate: number;
  max_rate: number;
}

export default function NewPage() {
  const [banksList, setBanksList] = useState<Bank[]>([]);
  const [loanTypesList, setLoanTypesList] = useState<LoanType[]>([]);
  const [bankRatesList, setBankRatesList] = useState<BankRate[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedBankId, setSelectedBankId] = useState<string>("");
  const [selectedLoanTypeId, setSelectedLoanTypeId] = useState<string>("");
  const [selectedComparisonBankIds, setSelectedComparisonBankIds] = useState<string[]>([]);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const [banksRes, loansRes, ratesRes] = await Promise.all([
          supabase.from('banks').select('*').order('name'),
          supabase.from('loan_types').select('*').order('name'),
          supabase.from('bank_rates').select('*')
        ]);

        if (banksRes.data) setBanksList(banksRes.data);
        if (loansRes.data) setLoanTypesList(loansRes.data);
        if (ratesRes.data) setBankRatesList(ratesRes.data);
      } catch (error) {
        console.error("Error fetching bank data:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const handleComparisonBankToggle = (bankId: string) => {
    setSelectedComparisonBankIds((prev) =>
      prev.includes(bankId) ? prev.filter((item) => item !== bankId) : [...prev, bankId]
    );
  };

  const clearComparison = () => setSelectedComparisonBankIds([]);

  const getRateString = (bankId: number | undefined, loanTypeId: number | undefined) => {
    if (!loanTypeId) return "Select Loan Type";

    // specific bank rate
    if (bankId) {
      const specificRate = bankRatesList.find(
        (r) => r.bank_id === bankId && r.loan_type_id === loanTypeId
      );
      if (specificRate) {
        return `${specificRate.min_rate}% - ${specificRate.max_rate}%`;
      }
    }

    // fallback to default loan type rate
    const loanType = loanTypesList.find((l) => l.id === loanTypeId);
    if (loanType && loanType.default_min_rate && loanType.default_max_rate) {
      return `${loanType.default_min_rate}% - ${loanType.default_max_rate}%`;
    }

    return "N/A";
  };

  const selectedBankName = banksList.find((b) => b.id.toString() === selectedBankId)?.name;
  const selectedLoanTypeName = loanTypesList.find((l) => l.id.toString() === selectedLoanTypeId)?.name;

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Loan Interest Rate Finder</h1>
          <p className="text-muted-foreground">
            Select a bank and loan type to view the interest rate range
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center p-12">Loading...</div>
        ) : (
          <>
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
                    <Select value={selectedBankId} onValueChange={setSelectedBankId}>
                      <SelectTrigger id="bank-select" className="w-full">
                        <SelectValue placeholder="Select a bank" />
                      </SelectTrigger>
                      <SelectContent>
                        {banksList.map((bank) => (
                          <SelectItem key={bank.id} value={bank.id.toString()}>
                            {bank.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  {selectedBankName && (
                    <div className="p-3 bg-accent rounded-lg">
                      <p className="text-sm text-muted-foreground">Selected:</p>
                      <p className="font-medium text-foreground">{selectedBankName}</p>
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
                    <Select value={selectedLoanTypeId} onValueChange={setSelectedLoanTypeId}>
                      <SelectTrigger id="loan-select" className="w-full">
                        <SelectValue placeholder="Select a loan type" />
                      </SelectTrigger>
                      <SelectContent>
                        {loanTypesList.map((loan) => (
                          <SelectItem key={loan.id} value={loan.id.toString()}>
                            {loan.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  {selectedLoanTypeName && (
                    <div className="p-3 bg-accent rounded-lg">
                      <p className="text-sm text-muted-foreground">Selected:</p>
                      <p className="font-medium text-foreground">{selectedLoanTypeName}</p>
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
                  {banksList.map((bank) => (
                    <label
                      key={`cmp-${bank.id}`}
                      className={`flex items-center gap-3 rounded-lg border px-4 py-3 cursor-pointer transition-colors ${selectedComparisonBankIds.includes(bank.id.toString()) ? "border-primary bg-primary/5" : "border-border"
                        }`}
                    >
                      <Checkbox
                        checked={selectedComparisonBankIds.includes(bank.id.toString())}
                        onCheckedChange={() => handleComparisonBankToggle(bank.id.toString())}
                        className="data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
                      />
                      <span className="text-sm font-medium text-foreground">{bank.name}</span>
                    </label>
                  ))}
                </div>
                {selectedComparisonBankIds.length > 0 && (
                  <div className="flex items-center justify-between flex-wrap gap-3">
                    <p className="text-sm text-muted-foreground">
                      Selected for comparison: {selectedComparisonBankIds.map(id => banksList.find(b => b.id.toString() === id)?.name).join(", ")}
                    </p>
                    <Button variant="ghost" onClick={clearComparison}>
                      Clear selection
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Multi-bank comparison table */}
            {selectedComparisonBankIds.length > 0 && (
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
                          {selectedComparisonBankIds.map((bankId) => (
                            <th key={`head-${bankId}`} className="text-right p-3 font-semibold text-foreground">
                              {banksList.find(b => b.id.toString() === bankId)?.name}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {loanTypesList.map((loan) => (
                          <tr key={`row-${loan.id}`} className="border-b border-border hover:bg-accent/30 transition-colors">
                            <td className="p-3 text-foreground font-medium">{loan.name}</td>
                            {selectedComparisonBankIds.map((bankId) => (
                              <td
                                key={`${bankId}-${loan.id}`}
                                className={`p-3 text-right font-semibold ${selectedLoanTypeId === loan.id.toString() && selectedBankId === bankId
                                  ? "text-primary"
                                  : "text-foreground"
                                  }`}
                              >
                                {getRateString(parseInt(bankId), loan.id)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="text-xs text-muted-foreground mt-4 pt-4 border-t border-border">
                    * Comparison data is indicative.
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Interest Rate Display Card */}
            {selectedBankId && selectedLoanTypeId && (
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
                        <p className="text-lg font-semibold text-foreground">{selectedBankName}</p>
                        <p className="text-lg font-semibold text-foreground">{selectedLoanTypeName}</p>
                      </div>
                      <div className="pt-4 border-t border-border">
                        <p className="text-sm text-muted-foreground mb-2">Interest Rate Range</p>
                        <p className="text-3xl font-bold text-primary">
                          {getRateString(parseInt(selectedBankId), parseInt(selectedLoanTypeId))}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Selected Bank Loan Category Comparison */}
            {selectedBankId && (
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-primary" />
                    {selectedBankName} Loan Categories
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Review how {selectedBankName} prices each loan category.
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
                        {loanTypesList.map((loan) => (
                          <tr
                            key={`${selectedBankId}-${loan.id}`}
                            className={`border-b border-border hover:bg-accent/50 transition-colors ${selectedLoanTypeId === loan.id.toString() ? "bg-primary/10" : ""
                              }`}
                          >
                            <td className="p-3 text-foreground font-medium">{loan.name}</td>
                            <td className="p-3 text-right font-semibold text-primary">
                              {getRateString(parseInt(selectedBankId), loan.id)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* View All Rates Button */}
            <div className="flex justify-center">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="lg" className="gap-2">
                    <Table2 className="w-4 h-4" />
                    View All Loan Types & Interest Rates (Global Average)
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                      <Table2 className="w-5 h-5 text-primary" />
                      All Loan Types & Interest Rates
                    </DialogTitle>
                    <DialogDescription>
                      Reference table showing default interest rate ranges for all loan types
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
                          {loanTypesList.map((loan) => (
                            <tr
                              key={loan.id}
                              className={`border-b border-border hover:bg-accent/50 transition-colors ${selectedLoanTypeId === loan.id.toString() ? "bg-primary/10" : ""
                                }`}
                            >
                              <td className="p-3 text-foreground font-medium">{loan.name}</td>
                              <td className="p-3 text-right font-semibold text-primary">
                                {loan.default_min_rate}% - {loan.default_max_rate}%
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </>
        )}
      </div>
    </Layout>
  );
}


