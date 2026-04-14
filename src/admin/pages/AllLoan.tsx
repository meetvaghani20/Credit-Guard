import Layout from "@/admin/components1/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/admin/components1/ui/card";
import { Button } from "@/admin/components1/ui/button";
import { Badge } from "@/admin/components1/ui/badge";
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
  CheckCircle2
} from "lucide-react";

const loans = [
  {
    id: 1,
    name: "Personal Loan",
    description: "Fulfill your personal needs with quick and easy personal loans. Get instant approval and flexible repayment options.",
    interestRate: "10.99% - 23% p.a.",
    features: ["Quick approval", "No collateral required", "Flexible tenure", "Competitive rates"],
    icon: User,
    image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=400&h=300&fit=crop",
    color: "bg-blue-500",
  },
  {
    id: 2,
    name: "Home Loan",
    description: "Make your dream home a reality with our home loan solutions. Attractive interest rates and flexible repayment options.",
    interestRate: "8.3% - 9.7% p.a.",
    features: ["Long tenure up to 30 years", "Tax benefits", "Low interest rates", "Quick processing"],
    icon: Home,
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop",
    color: "bg-green-500",
  },
  {
    id: 3,
    name: "Car Loan",
    description: "Drive home your favorite car with our hassle-free car loan. Competitive rates and quick processing.",
    interestRate: "8.7% - 12% p.a.",
    features: ["Up to 100% financing", "Quick approval", "Flexible EMI options", "New & used cars"],
    icon: Car,
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&h=300&fit=crop",
    color: "bg-red-500",
  },
  {
    id: 4,
    name: "Education Loan",
    description: "Invest in your future with education loans for higher studies in India and abroad. Special rates for students.",
    interestRate: "8.6% - 13% p.a.",
    features: ["Study in India & abroad", "Moratorium period", "Tax benefits", "No collateral for smaller amounts"],
    icon: GraduationCap,
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=300&fit=crop",
    color: "bg-purple-500",
  },
  {
    id: 5,
    name: "Business Loan",
    description: "Fuel your business growth with flexible business loans. Quick approval and competitive interest rates.",
    interestRate: "10.9% - 21.5% p.a.",
    features: ["Quick disbursement", "Flexible repayment", "No collateral for smaller amounts", "Working capital support"],
    icon: Building2,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
    color: "bg-orange-500",
  },
  {
    id: 6,
    name: "Gold Loan",
    description: "Unlock the value of your gold with instant gold loans. Get funds against your gold jewelry at attractive rates.",
    interestRate: "8.25% - 14.4% p.a.",
    features: ["Instant approval", "High loan-to-value", "Flexible tenure", "Safe custody"],
    icon: Gem,
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=300&fit=crop",
    color: "bg-yellow-500",
  },
  {
    id: 7,
    name: "Loan Against Property",
    description: "Leverage your property to get funds for your business or personal needs. Higher loan amounts at competitive rates.",
    interestRate: "8.75% - 13.1% p.a.",
    features: ["High loan amount", "Long repayment tenure", "Competitive rates", "Residential & commercial property"],
    icon: Key,
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop",
    color: "bg-indigo-500",
  },
  {
    id: 8,
    name: "Two Wheeler Loan",
    description: "Ride your dream two-wheeler home with our easy two-wheeler loans. Quick processing and minimal documentation.",
    interestRate: "9.15% - 16.85% p.a.",
    features: ["Quick approval", "Minimal documentation", "Flexible EMI", "New & used bikes"],
    icon: Bike,
    image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=400&h=300&fit=crop",
    color: "bg-pink-500",
  },
  {
    id: 9,
    name: "24x7 Loans",
    description: "Get instant loans 24x7 through our digital platform. Apply anytime, anywhere with minimal documentation.",
    interestRate: "10.99% - 23% p.a.",
    features: ["24/7 availability", "Instant approval", "Digital process", "Quick disbursement"],
    icon: Clock,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
    color: "bg-teal-500",
  },
  {
    id: 10,
    name: "24x7 Loan Against Securities",
    description: "Get instant funds against your securities 24x7. Quick processing and competitive rates for your investments.",
    interestRate: "8.5% - 13% p.a.",
    features: ["24/7 availability", "Against shares/MFs", "Quick processing", "Flexible repayment"],
    icon: TrendingUp,
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=300&fit=crop",
    color: "bg-cyan-500",
  },
];

export default function AllLoan() {
  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">All Loan</h1>
          <p className="text-muted-foreground">
            Explore our comprehensive range of loan products designed to meet all your financial needs
          </p>
        </div>

        {/* Loan Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loans.map((loan) => {
            const IconComponent = loan.icon;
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
                        {loan.interestRate}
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
                        {loan.features.map((feature, index) => (
                          <li key={index} className="flex items-start gap-2 text-sm text-foreground">
                            <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Action Button */}
                    <Button className="w-full mt-4" variant="default">
                      Apply Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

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
    </Layout>
  );
}




