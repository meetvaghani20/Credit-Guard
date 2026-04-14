import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Home,
  User,
  Car,
  GraduationCap,
  Building2,
  Gem,
  Key,
  Bike,
  Clock,
  TrendingUp,
  CheckCircle2,
  LucideIcon,
  FileText,
  Phone,
  Mail,
  MapPin,
  Briefcase,
  IndianRupee
} from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/hooks/use-toast";

// Map icon names to components
const iconMap: Record<string, LucideIcon> = {
  "User": User,
  "Home": Home,
  "Car": Car,
  "GraduationCap": GraduationCap,
  "Building2": Building2,
  "Gem": Gem,
  "Key": Key,
  "Bike": Bike,
  "Clock": Clock,
  "TrendingUp": TrendingUp
};

interface Loan {
  id: number;
  name: string;
  description: string;
  interest_rate: string; // mapped from interestRate
  features: string[];
  icon_name: string; // mapped from icon component name
  image: string;
  color: string;
}

interface LoanApplicationForm {
  // Personal Information
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  panNumber: string;
  aadhaarNumber: string;

  // Loan Details
  loanAmount: string;
  loanTenure: string;
  loanPurpose: string;

  // Employment Information
  employmentStatus: string;
  companyName: string;
  designation: string;
  monthlyIncome: string;
  workExperience: string;

  // Financial Information
  existingLoans: string;
  monthlyEMI: string;
  bankName: string;
  accountNumber: string;
  ifscCode: string;

  // Additional Information
  additionalInfo: string;
}

export default function AllLoan() {
  const [loans, setLoans] = useState<Loan[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedLoan, setSelectedLoan] = useState<Loan | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<LoanApplicationForm>({
    fullName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    panNumber: "",
    aadhaarNumber: "",
    loanAmount: "",
    loanTenure: "",
    loanPurpose: "",
    employmentStatus: "",
    companyName: "",
    designation: "",
    monthlyIncome: "",
    workExperience: "",
    existingLoans: "",
    monthlyEMI: "",
    bankName: "",
    accountNumber: "",
    ifscCode: "",
    additionalInfo: "",
  });
  const { toast } = useToast();

  useEffect(() => {
    fetchLoans();
  }, []);

  const fetchLoans = async () => {
    try {
      const { data, error } = await supabase
        .from('loans')
        .select('*')
        .order('id', { ascending: true });

      if (error) {
        throw error;
      }

      if (data) {
        setLoans(data);
      }
    } catch (error) {
      console.error('Error fetching loans:', error);
      toast({
        title: "Error fetching loans",
        description: "Could not load loan products. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleApplyNow = (loan: Loan) => {
    setSelectedLoan(loan);
    setIsDialogOpen(true);
    // Reset form data
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      dateOfBirth: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
      panNumber: "",
      aadhaarNumber: "",
      loanAmount: "",
      loanTenure: "",
      loanPurpose: "",
      employmentStatus: "",
      companyName: "",
      designation: "",
      monthlyIncome: "",
      workExperience: "",
      existingLoans: "",
      monthlyEMI: "",
      bankName: "",
      accountNumber: "",
      ifscCode: "",
      additionalInfo: "",
    });
  };

  const handleInputChange = (field: keyof LoanApplicationForm, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmitApplication = async () => {
    // Basic validation
    if (!formData.fullName || !formData.email || !formData.phone || !formData.loanAmount) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields (Name, Email, Phone, Loan Amount).",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Save to predictions table with comprehensive data
      const applicationText = `
Loan Type: ${selectedLoan?.name || 'N/A'}
Loan Amount: ₹${formData.loanAmount}
Loan Tenure: ${formData.loanTenure} months
Purpose: ${formData.loanPurpose}

Personal Information:
- Name: ${formData.fullName}
- Email: ${formData.email}
- Phone: ${formData.phone}
- DOB: ${formData.dateOfBirth}
- Address: ${formData.address}, ${formData.city}, ${formData.state} - ${formData.pincode}
- PAN: ${formData.panNumber}
- Aadhaar: ${formData.aadhaarNumber}

Employment:
- Status: ${formData.employmentStatus}
- Company: ${formData.companyName}
- Designation: ${formData.designation}
- Monthly Income: ₹${formData.monthlyIncome}
- Experience: ${formData.workExperience} years

Financial:
- Existing Loans: ${formData.existingLoans}
- Monthly EMI: ₹${formData.monthlyEMI}
- Bank: ${formData.bankName}
- Account: ${formData.accountNumber}
- IFSC: ${formData.ifscCode}

Additional Info: ${formData.additionalInfo}
      `.trim();

      const { error } = await supabase.from('predictions').insert({
        applicant_name: formData.fullName,
        loan_amount: parseFloat(formData.loanAmount) || 0,
        loan_purpose: applicationText,
        risk_score: 0, // Will be calculated if needed
        risk_level: "Pending",
        status: "Pending Review",
        topic: selectedLoan?.name || "Loan Application",
        default_probability: 0,
        loan_id: `APP${Date.now()}${Math.floor(Math.random() * 1000)}`
      });

      if (error) throw error;

      toast({
        title: "Application Submitted Successfully!",
        description: "Your loan application has been received. We'll review it and get back to you soon.",
      });

      setIsDialogOpen(false);
    } catch (error) {
      console.error('Error submitting application:', error);
      toast({
        title: "Submission Error",
        description: "Failed to submit your application. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">All Loan</h1>
          <p className="text-muted-foreground">
            Explore our comprehensive range of loan products designed to meet all your financial needs
          </p>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loans.map((loan) => {
              const IconComponent = iconMap[loan.icon_name] || User;
              return (
                <Card key={loan.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 group">
                  {/* Loan Image */}
                  <div className="relative h-48 overflow-hidden bg-gradient-to-br from-primary/20 to-primary/5">
                    <img
                      src={loan.image}
                      alt={loan.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      onError={(e) => {
                        // Fallback to gradient if image fails to load
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                    <div className="absolute top-4 right-4">
                      <div className={`p-3 rounded-lg ${loan.color} bg-opacity-90 backdrop-blur-sm`}>
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>

                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-xl mb-2">{loan.name}</CardTitle>
                        <Badge variant="outline" className="text-xs font-semibold">
                          {loan.interest_rate}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <div className="space-y-4">
                      {/* Description */}
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {loan.description}
                      </p>

                      {/* Features */}
                      <div>
                        <p className="text-xs font-medium text-muted-foreground mb-2">Key Features:</p>
                        <ul className="space-y-1.5">
                          {loan.features && loan.features.map((feature, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm text-foreground">
                              <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Action Button */}
                      <Button
                        className="w-full mt-4"
                        variant="default"
                        onClick={() => handleApplyNow(loan)}
                      >
                        Apply Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        {/* Additional Information */}
        <div className="mt-12 p-6 bg-accent/50 rounded-lg border border-border">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-lg">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-foreground mb-2">Why Choose Our Loans?</h3>
              <p className="text-sm text-muted-foreground mb-4">
                We offer competitive interest rates, flexible repayment options, quick processing, and excellent customer service.
                Our loans are designed to meet your specific needs with minimal documentation and hassle-free application process.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium text-foreground">Quick Approval</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium text-foreground">Competitive Rates</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium text-foreground">Flexible Repayment</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Loan Application Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl flex items-center gap-2">
              <FileText className="w-6 h-6" />
              Loan Application Form - {selectedLoan?.name}
            </DialogTitle>
            <DialogDescription>
              Please fill in all the required information to apply for the loan. All fields marked with * are mandatory.
            </DialogDescription>
          </DialogHeader>

          {/* Comprehensive Loan Details Section */}
          {selectedLoan && (
            <Card className="mb-6 border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className={`p-4 rounded-lg ${selectedLoan.color} bg-opacity-90`}>
                    {(() => {
                      const IconComponent = iconMap[selectedLoan.icon_name] || User;
                      return <IconComponent className="w-8 h-8 text-white" />;
                    })()}
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-2xl mb-2">{selectedLoan.name}</CardTitle>
                    <Badge variant="outline" className="text-base font-semibold px-3 py-1">
                      Interest Rate: {selectedLoan.interest_rate}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Full Description */}
                <div>
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-primary" />
                    Loan Overview
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed pl-6">
                    {selectedLoan.description}
                  </p>
                </div>

                {/* Key Features */}
                {selectedLoan.features && selectedLoan.features.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                      Key Features & Benefits
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pl-6">
                      {selectedLoan.features.map((feature, index) => (
                        <div key={index} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Additional Loan Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-border/50">
                  <div className="space-y-3">
                    <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-primary" />
                      Loan Information
                    </h4>
                    <div className="space-y-2 pl-6">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Loan Type:</span>
                        <span className="text-sm font-medium text-foreground">{selectedLoan.name}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Interest Rate:</span>
                        <span className="text-sm font-medium text-foreground">{selectedLoan.interest_rate}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Processing Time:</span>
                        <span className="text-sm font-medium text-foreground">Quick Approval</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Documentation:</span>
                        <span className="text-sm font-medium text-foreground">Minimal Required</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                      <IndianRupee className="w-4 h-4 text-primary" />
                      Eligibility & Terms
                    </h4>
                    <div className="space-y-2 pl-6">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Minimum Age:</span>
                        <span className="text-sm font-medium text-foreground">21 years</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Maximum Age:</span>
                        <span className="text-sm font-medium text-foreground">65 years</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Minimum Income:</span>
                        <span className="text-sm font-medium text-foreground">₹15,000/month</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Repayment Options:</span>
                        <span className="text-sm font-medium text-foreground">Flexible EMI</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Loan Amount Range & Tenure (Dynamic based on loan type) */}
                <div className="pt-4 border-t border-border/50">
                  <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                    <IndianRupee className="w-4 h-4 text-primary" />
                    Loan Amount & Tenure Details
                  </h4>
                  <div className="bg-background/50 rounded-lg p-4 pl-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div>
                        <span className="text-xs text-muted-foreground block mb-1">Minimum Amount</span>
                        <p className="text-base font-semibold text-foreground">
                          {selectedLoan.name === 'Home Loan' || selectedLoan.name === 'Loan Against Property'
                            ? '₹5 Lakhs'
                            : selectedLoan.name === 'Business Loan'
                              ? '₹1 Lakh'
                              : selectedLoan.name === 'Gold Loan'
                                ? '₹1,000'
                                : selectedLoan.name === 'Two Wheeler Loan'
                                  ? '₹10,000'
                                  : '₹25,000'}
                        </p>
                      </div>
                      <div>
                        <span className="text-xs text-muted-foreground block mb-1">Maximum Amount</span>
                        <p className="text-base font-semibold text-foreground">
                          {selectedLoan.name === 'Home Loan' || selectedLoan.name === 'Loan Against Property'
                            ? '₹5 Crores'
                            : selectedLoan.name === 'Business Loan'
                              ? '₹50 Lakhs'
                              : selectedLoan.name === 'Gold Loan'
                                ? '₹50 Lakhs'
                                : selectedLoan.name === 'Car Loan'
                                  ? '₹50 Lakhs'
                                  : selectedLoan.name === 'Two Wheeler Loan'
                                    ? '₹10 Lakhs'
                                    : '₹40 Lakhs'}
                        </p>
                      </div>
                      <div>
                        <span className="text-xs text-muted-foreground block mb-1">Tenure Range</span>
                        <p className="text-base font-semibold text-foreground">
                          {selectedLoan.name === 'Home Loan'
                            ? 'Up to 30 years'
                            : selectedLoan.name === 'Loan Against Property'
                              ? 'Up to 20 years'
                              : selectedLoan.name === 'Car Loan' || selectedLoan.name === 'Two Wheeler Loan'
                                ? 'Up to 7 years'
                                : selectedLoan.name === 'Education Loan'
                                  ? 'Up to 15 years'
                                  : 'Up to 5 years'}
                        </p>
                      </div>
                      <div>
                        <span className="text-xs text-muted-foreground block mb-1">Processing Fees</span>
                        <p className="text-base font-semibold text-foreground">
                          {selectedLoan.name === 'Home Loan' || selectedLoan.name === 'Loan Against Property'
                            ? '0.5% - 1%'
                            : selectedLoan.name === 'Gold Loan'
                              ? '0.5% - 1.5%'
                              : '2% - 6%'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Additional Loan Benefits */}
                <div className="pt-4 border-t border-border/50">
                  <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                    Additional Benefits & Features
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pl-6">
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-foreground">
                        {selectedLoan.name === 'Home Loan' ? 'Tax Benefits under Section 24 & 80C' :
                          selectedLoan.name === 'Education Loan' ? 'Tax Benefits under Section 80E' :
                            'Flexible Prepayment Options'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-foreground">
                        {selectedLoan.name === 'Home Loan' || selectedLoan.name === 'Loan Against Property'
                          ? 'Balance Transfer Facility'
                          : 'Online Account Management'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-foreground">
                        {selectedLoan.name === 'Gold Loan' ? 'Safe Gold Custody' : 'Quick Disbursement'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-foreground">
                        {selectedLoan.name === '24x7 Loans' || selectedLoan.name === '24x7 Loan Against Securities'
                          ? '24/7 Digital Application'
                          : 'Hassle-free Documentation'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-foreground">Competitive Interest Rates</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-foreground">Transparent Fee Structure</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="space-y-6 py-4">
            {/* Personal Information Section */}
            <div className="space-y-4 border-b pb-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <User className="w-5 h-5 text-primary" />
                Personal Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name *</Label>
                  <Input
                    id="fullName"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={(e) => handleInputChange('fullName', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+91 1234567890"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dateOfBirth">Date of Birth</Label>
                  <Input
                    id="dateOfBirth"
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="address">Address</Label>
                  <Textarea
                    id="address"
                    placeholder="Enter your complete address"
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    placeholder="City"
                    value={formData.city}
                    onChange={(e) => handleInputChange('city', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="state">State</Label>
                  <Input
                    id="state"
                    placeholder="State"
                    value={formData.state}
                    onChange={(e) => handleInputChange('state', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pincode">PIN Code</Label>
                  <Input
                    id="pincode"
                    placeholder="PIN Code"
                    value={formData.pincode}
                    onChange={(e) => handleInputChange('pincode', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="panNumber">PAN Number</Label>
                  <Input
                    id="panNumber"
                    placeholder="ABCDE1234F"
                    value={formData.panNumber}
                    onChange={(e) => handleInputChange('panNumber', e.target.value.toUpperCase())}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="aadhaarNumber">Aadhaar Number</Label>
                  <Input
                    id="aadhaarNumber"
                    placeholder="1234 5678 9012"
                    value={formData.aadhaarNumber}
                    onChange={(e) => handleInputChange('aadhaarNumber', e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Loan Details Section */}
            <div className="space-y-4 border-b pb-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <IndianRupee className="w-5 h-5 text-primary" />
                Loan Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="loanType">Loan Type</Label>
                  <Input
                    id="loanType"
                    value={selectedLoan?.name || ""}
                    disabled
                    className="bg-muted"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="interestRate">Interest Rate</Label>
                  <Input
                    id="interestRate"
                    value={selectedLoan?.interest_rate || ""}
                    disabled
                    className="bg-muted"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="loanAmount">Loan Amount (₹) *</Label>
                  <Input
                    id="loanAmount"
                    type="number"
                    placeholder="Enter loan amount"
                    value={formData.loanAmount}
                    onChange={(e) => handleInputChange('loanAmount', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="loanTenure">Loan Tenure (Months)</Label>
                  <Select value={formData.loanTenure} onValueChange={(value) => handleInputChange('loanTenure', value)}>
                    <SelectTrigger id="loanTenure">
                      <SelectValue placeholder="Select tenure" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="12">12 months</SelectItem>
                      <SelectItem value="24">24 months</SelectItem>
                      <SelectItem value="36">36 months</SelectItem>
                      <SelectItem value="48">48 months</SelectItem>
                      <SelectItem value="60">60 months</SelectItem>
                      <SelectItem value="84">84 months</SelectItem>
                      <SelectItem value="120">120 months</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="loanPurpose">Loan Purpose</Label>
                  <Textarea
                    id="loanPurpose"
                    placeholder="Describe the purpose of your loan..."
                    value={formData.loanPurpose}
                    onChange={(e) => handleInputChange('loanPurpose', e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Employment Information Section */}
            <div className="space-y-4 border-b pb-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-primary" />
                Employment Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="employmentStatus">Employment Status</Label>
                  <Select value={formData.employmentStatus} onValueChange={(value) => handleInputChange('employmentStatus', value)}>
                    <SelectTrigger id="employmentStatus">
                      <SelectValue placeholder="Select employment status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Salaried">Salaried</SelectItem>
                      <SelectItem value="Self-Employed">Self-Employed</SelectItem>
                      <SelectItem value="Business Owner">Business Owner</SelectItem>
                      <SelectItem value="Freelancer">Freelancer</SelectItem>
                      <SelectItem value="Retired">Retired</SelectItem>
                      <SelectItem value="Unemployed">Unemployed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="companyName">Company/Business Name</Label>
                  <Input
                    id="companyName"
                    placeholder="Company name"
                    value={formData.companyName}
                    onChange={(e) => handleInputChange('companyName', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="designation">Designation/Job Title</Label>
                  <Input
                    id="designation"
                    placeholder="Your designation"
                    value={formData.designation}
                    onChange={(e) => handleInputChange('designation', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="monthlyIncome">Monthly Income (₹)</Label>
                  <Input
                    id="monthlyIncome"
                    type="number"
                    placeholder="Monthly income"
                    value={formData.monthlyIncome}
                    onChange={(e) => handleInputChange('monthlyIncome', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="workExperience">Work Experience (Years)</Label>
                  <Input
                    id="workExperience"
                    type="number"
                    placeholder="Years of experience"
                    value={formData.workExperience}
                    onChange={(e) => handleInputChange('workExperience', e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Financial Information Section */}
            <div className="space-y-4 border-b pb-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Financial Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="existingLoans">Existing Loans (Yes/No)</Label>
                  <Select value={formData.existingLoans} onValueChange={(value) => handleInputChange('existingLoans', value)}>
                    <SelectTrigger id="existingLoans">
                      <SelectValue placeholder="Do you have existing loans?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Yes">Yes</SelectItem>
                      <SelectItem value="No">No</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="monthlyEMI">Monthly EMI on Existing Loans (₹)</Label>
                  <Input
                    id="monthlyEMI"
                    type="number"
                    placeholder="Monthly EMI amount"
                    value={formData.monthlyEMI}
                    onChange={(e) => handleInputChange('monthlyEMI', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bankName">Bank Name</Label>
                  <Input
                    id="bankName"
                    placeholder="Your bank name"
                    value={formData.bankName}
                    onChange={(e) => handleInputChange('bankName', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="accountNumber">Account Number</Label>
                  <Input
                    id="accountNumber"
                    placeholder="Bank account number"
                    value={formData.accountNumber}
                    onChange={(e) => handleInputChange('accountNumber', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ifscCode">IFSC Code</Label>
                  <Input
                    id="ifscCode"
                    placeholder="IFSC Code"
                    value={formData.ifscCode}
                    onChange={(e) => handleInputChange('ifscCode', e.target.value.toUpperCase())}
                  />
                </div>
              </div>
            </div>

            {/* Additional Information Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" />
                Additional Information
              </h3>
              <div className="space-y-2">
                <Label htmlFor="additionalInfo">Additional Comments or Information</Label>
                <Textarea
                  id="additionalInfo"
                  placeholder="Any additional information you would like to share..."
                  className="min-h-[100px]"
                  value={formData.additionalInfo}
                  onChange={(e) => handleInputChange('additionalInfo', e.target.value)}
                />
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button onClick={handleSubmitApplication} disabled={isSubmitting}>
              {isSubmitting ? "Submitting..." : "Submit Application"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Layout>
  );
}




