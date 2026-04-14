import { Link, useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useState, useEffect, Suspense, lazy } from "react";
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
  Sun,
  ArrowUp,
  Menu,
  X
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
  { name: "Compare X", href: "/banks", icon: TrendingUp },
  { name: "Predict", href: "/predict", icon: TrendingUp },
  { name: "All Loan", href: "/AllLoan", icon: FileText },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [isAboutUsOpen, setIsAboutUsOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, signOut, loading } = useAuth();
  const { toast } = useToast();
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 200);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = async () => {
    try {
      await signOut();
      toast({
        title: "Signed out",
        description: "You have been logged out successfully.",
      });
      navigate("/login");
    } catch (error) {
      toast({
        title: "Logout failed",
        description: "Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div
      className="min-h-screen bg-background flex flex-col relative overflow-x-hidden"
      role="application"
      aria-label="Loan Matrix Application"
    >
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

      <header role="banner" className="relative z-50">
        <nav className="border-b border-border bg-card/60 backdrop-blur-sm fixed top-0 left-0 right-0 z-50" role="navigation" aria-label="Main navigation">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex">
                <Link to="/" className="flex items-center" aria-label="Go to home page">
                  <img
                    src="/favicon copy.ico"
                    alt="Loan Matrix logo"
                    className="w-7 h-7 rounded-lg mr-3 object-cover"
                  />
                  <span className="text-xl font-bold text-foreground">Credit Guard</span>
                </Link>
              </div>
              {/* Desktop navigation */}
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
                        to="/profile"
                        className="inline-flex items-center px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-smooth"
                      >
                        <User className="w-4 h-4 mr-2" />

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
              {/* Mobile menu button */}
              <div className="flex items-center sm:hidden">
                <Button
                  variant="ghost"
                  size="icon"
                  className="inline-flex items-center justify-center"
                  onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                  aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                >
                  {isMobileMenuOpen ? (
                    <X className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <Menu className="h-5 w-5" aria-hidden="true" />
                  )}
                </Button>
              </div>
            </div>
          </div>
        </nav>
        {/* Mobile navigation panel */}
        {isMobileMenuOpen && (
          <div className="sm:hidden fixed top-16 left-0 right-0 z-40 border-b border-border bg-card/95 backdrop-blur-md">
            <div className="px-4 pb-4 space-y-3">
              <div className="flex flex-col gap-2">
                {navigation.map((item) => {
                  const isActive = location.pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={cn(
                        "inline-flex items-center px-3 py-2 text-sm font-medium rounded-lg justify-start",
                        isActive
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground hover:bg-accent"
                      )}
                      aria-current={isActive ? "page" : undefined}
                    >
                      <item.icon className="w-4 h-4 mr-2" aria-hidden="true" />
                      {item.name}
                    </Link>
                  );
                })}
              </div>

              {/* Theme + auth in mobile */}
              <div className="flex items-center justify-between gap-3 pt-3 border-t border-border">
                <div className="flex items-center gap-2">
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
                </div>

                <div className="flex items-center gap-2">
                  {user ? (
                    <>
                      <Link to="/profile" onClick={() => setIsMobileMenuOpen(false)}>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="inline-flex items-center text-muted-foreground hover:text-foreground"
                        >
                          <User className="w-4 h-4 mr-1" />
                          <span className="text-sm">Profile</span>
                        </Button>
                      </Link>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setIsMobileMenuOpen(false);
                          handleLogout();
                        }}
                        className="inline-flex items-center text-muted-foreground hover:text-foreground"
                      >
                        <LogOut className="w-4 h-4 mr-1" />
                        <span className="text-sm">Logout</span>
                      </Button>
                    </>
                  ) : (
                    !window.location.pathname.startsWith('/admin') && (
                      <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="inline-flex items-center text-muted-foreground hover:text-foreground"
                        >
                          <LogIn className="w-4 h-4 mr-1" />
                          <span className="text-sm">Login</span>
                        </Button>
                      </Link>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
      <main className="flex-1 relative z-10 pt-16">{children}</main>

      {/* Scroll to top button (shows after scrolling) */}
      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-4 py-2 shadow-lg shadow-primary/40 hover:shadow-primary/60 hover:bg-primary/90 transition-all"
          aria-label="Scroll back to top"
        >
          <ArrowUp className="w-4 h-4" />
          Top
        </button>
      )}

      {/* Footer */}
      <div className="relative z-40">
        <Footer onAboutClick={() => setIsAboutUsOpen(true)} />
      </div>

      {/* About Us Dialog */}
      <Dialog open={isAboutUsOpen} onOpenChange={setIsAboutUsOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center gap-2">
              <div className="p-2 bg-primary/10 rounded-lg">
                <TrendingUp className="w-5 h-5 text-primary" />
              </div>
              About Credit Guard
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
