import { Link, useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useState, Suspense, lazy } from "react";
import {
  Home,
  Upload,
  TrendingUp,
  FileText,
  Settings,
  BarChart3,
  HelpCircle,
  Info,
  LogIn,
  UserPlus,
  LogOut,
  User,
  Moon,
  Sun
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import { useTheme } from "next-themes";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";

import { Footer } from "./Footer";

// Lazy load chatbot
const Chatbot = lazy(() => import("./Chatbot"));

const navigation = [
  { name: "Home", href: "/", icon: Home },
  { name: "Dashboard", href: "/dashboard", icon: BarChart3 },
  // { name: "Banks", href: "/banks", icon: TrendingUp },
  // { name: "Predict", href: "/predict", icon: TrendingUp },
  { name: "Upload Loan Data", href: "/upload", icon: Upload },
  // { name: "All Loan", href: "/topics", icon: FileText },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [isAboutUsOpen, setIsAboutUsOpen] = useState(false);
  const { user, signOut } = useAuth();
  const { toast } = useToast();
  const { theme, setTheme } = useTheme();

  const handleLogout = async () => {
    try {
      await signOut();
      toast({
        title: "Logged out",
        description: "You have been logged out of the admin panel.",
      });
      navigate("/login");
    } catch (error) {
      console.error(error);
      toast({
        title: "Logout failed",
        description: "Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col relative" role="application" aria-label="Loan Matrix Application">
      {/* Background Graphic */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={{
          backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
          maskImage: 'linear-gradient(to bottom, black 40%, transparent 100%)'
        }}></div>
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[100px] animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[40%] rounded-full bg-accent/10 blur-[100px] animate-pulse" style={{ animationDuration: '10s' }} />
      </div>

      <header role="banner" className="fixed top-0 left-0 right-0 z-50">
        <nav className="border-b border-border bg-card/50 backdrop-blur-sm w-full" role="navigation" aria-label="Main navigation">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex">
                <Link to="/" className="flex items-center" aria-label="Go to home page">
                  <img
                    src="/favicon copy.ico"
                    alt="Loan Matrix logo"
                    className="w-7 h-7 rounded-lg mr-3 object-cover"
                  />
                  <span className="text-xl font-bold text-foreground">Credit Duard</span>
                </Link>
              </div>
              <div className="hidden sm:flex sm:items-center sm:space-x-1">
                {navigation.map((item) => {
                  const isActive = location.pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={cn(
                        "inline-flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-smooth",
                        isActive
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground hover:bg-accent"
                      )}
                      aria-current={isActive ? "page" : undefined}
                      aria-label={`Navigate to ${item.name}`}
                    >
                      <item.icon className="w-4 h-4 mr-2" aria-hidden="true" />
                      {item.name}
                    </Link>
                  );
                })}

                {window.location.pathname.startsWith('/admin') && (
                  <a
                    href="/"
                    className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-smooth"
                    aria-label="Go to Customer Panel"
                  >
                    <Home className="w-4 h-4 mr-2" aria-hidden="true" />
                    Customer Panel
                  </a>
                )}

                {/* Settings Dropdown */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-smooth"
                      aria-label="Open settings menu"
                    >
                      <Settings className="w-4 h-4 mr-2" />

                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <Link to="/faq" onClick={() => { }} className="block">
                      <DropdownMenuItem>FAQ</DropdownMenuItem>
                    </Link>


                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsAboutUsOpen(true)}
                      className="text-muted-foreground hover:text-foreground"
                    >About Us </Button>

                    <Link to="/contact" className="block">
                      <DropdownMenuItem>Contact</DropdownMenuItem>
                    </Link>
                    <Link to="/settings" className="block">
                      <DropdownMenuItem>Account Settings</DropdownMenuItem>
                    </Link>
                  </DropdownMenuContent>
                </DropdownMenu>

                {/* Theme Toggle */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  className="text-muted-foreground hover:text-foreground"
                  aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                >
                  <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                  <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                  <span className="sr-only">Toggle theme</span>
                </Button>

                {/* Auth Buttons */}
                <div className="ml-4 flex items-center gap-2 border-l border-border pl-4">
                  {user ? (
                    <>
                      <Link
                        to="/settings"
                        className="inline-flex items-center px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-smooth"
                      >
                        <User className="w-4 h-4 mr-2" />
                        {user.email?.split("@")[0] || "Profile"}
                      </Link>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleLogout}
                        className="text-muted-foreground hover:text-foreground"
                      >
                        <LogOut className="w-4 h-4 mr-2" />
                        Logout
                      </Button>
                    </>
                  ) : (
                    <>
                      {!window.location.pathname.startsWith('/admin') && (
                        <>
                          <Link to="/login">
                            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                              <LogIn className="w-4 h-4 mr-2" />
                              Login
                            </Button>
                          </Link>
                          {/* <Link to="/register">
                            <Button size="sm">
                              <UserPlus className="w-4 h-4 mr-2" />
                              Register
                            </Button>
                          </Link> */}
                        </>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </nav>
      </header>
      <main className="flex-1 relative z-10 pt-16">{children}</main>

      {/* Footer */}
      <Footer onAboutClick={() => setIsAboutUsOpen(true)} />

      {/* About Us Dialog */}
      <Dialog open={isAboutUsOpen} onOpenChange={setIsAboutUsOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center gap-2">
              <div className="p-2 bg-primary/10 rounded-lg">
                <TrendingUp className="w-5 h-5 text-primary" />
              </div>
              About Credit Duard
            </DialogTitle>
            <DialogDescription className="text-base pt-2">
              Learn more about our mission, technology, and commitment to transforming lending decisions.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-4">
            <section>
              <h3 className="text-lg font-semibold text-foreground mb-2">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                Loan Matrix is dedicated to revolutionizing the lending industry by providing
                financial institutions with cutting-edge AI-powered tools for loan default prediction
                and risk analysis. Our mission is to empower lenders with data-driven insights that
                enable smarter, more informed lending decisions while reducing financial risks.
              </p>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-foreground mb-2">What We Do</h3>
              <p className="text-muted-foreground leading-relaxed mb-3">
                We leverage advanced machine learning algorithms and topic modeling techniques to:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Analyze loan applications and identify potential default risks</li>
                <li>Discover hidden patterns in loan portfolios using Latent Dirichlet Allocation (LDA)</li>
                <li>Provide real-time predictions for new loan applications</li>
                <li>Generate comprehensive analytics and visualizations</li>
                <li>Help financial institutions make informed lending decisions</li>
              </ul>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-foreground mb-2">Our Technology</h3>
              <p className="text-muted-foreground leading-relaxed">
                Our platform combines state-of-the-art machine learning models with sophisticated
                topic modeling algorithms. We use Latent Dirichlet Allocation (LDA) to uncover
                hidden themes and patterns in loan data, enabling a deeper understanding of risk
                factors beyond traditional metrics. Our AI models are continuously trained and
                refined to provide accurate and reliable predictions.
              </p>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-foreground mb-2">Key Features</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 bg-muted/50 rounded-lg">
                  <h4 className="font-medium text-foreground mb-1">Advanced Analytics</h4>
                  <p className="text-sm text-muted-foreground">
                    Comprehensive dashboards with interactive visualizations
                  </p>
                </div>
                <div className="p-3 bg-muted/50 rounded-lg">
                  <h4 className="font-medium text-foreground mb-1">Real-time Predictions</h4>
                  <p className="text-sm text-muted-foreground">
                    Instant default risk assessments for loan applications
                  </p>
                </div>
                <div className="p-3 bg-muted/50 rounded-lg">
                  <h4 className="font-medium text-foreground mb-1">Topic Modeling</h4>
                  <p className="text-sm text-muted-foreground">
                    Discover hidden patterns and risk factors in loan data
                  </p>
                </div>
                <div className="p-3 bg-muted/50 rounded-lg">
                  <h4 className="font-medium text-foreground mb-1">Secure & Compliant</h4>
                  <p className="text-sm text-muted-foreground">
                    Bank-grade security with regulatory compliance
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-foreground mb-2">Our Commitment</h3>
              <p className="text-muted-foreground leading-relaxed">
                We are committed to providing financial institutions with reliable, accurate, and
                actionable insights. Our platform is designed with security, privacy, and
                compliance at its core. We continuously improve our models and features to ensure
                our clients have access to the most advanced tools for loan risk assessment.
              </p>
            </section>

            <section className="pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground text-center">
                For more information or support, please visit our{" "}
                <Link to="/faq" className="text-primary hover:underline" onClick={() => setIsAboutUsOpen(false)}>
                  FAQ page
                </Link>
                {" "}or contact our support team through the Settings page.
              </p>
            </section>
          </div>
        </DialogContent>
      </Dialog>
      <Suspense fallback={null}>
        <Chatbot />
      </Suspense>
    </div>
  );
}
