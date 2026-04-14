import { Link } from "react-router-dom";
import { Info, Home, Upload, TrendingUp, FileText, Settings, BarChart3, HelpCircle, Mail, Phone } from "lucide-react";

interface FooterProps {
  onAboutClick: () => void;
}

const footerNavigation = [
  { name: "Home", href: "/", icon: Home },
  { name: "Dashboard", href: "/dashboard", icon: BarChart3 },
  { name: "Compare X", href: "/banks", icon: TrendingUp },
  { name: "Predict", href: "/predict", icon: TrendingUp },
  { name: "All Loan", href: "/AllLoan", icon: FileText },
  { name: "Contact Us", href: "/contact", icon: Mail },
  { name: "FAQ", href: "/faq", icon: HelpCircle },
];

export function Footer({ onAboutClick }: FooterProps) {
  return (
    <footer className="border-t border-border bg-card/50 mt-auto py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link to="/" className="flex items-center" aria-label="Go to home page">
              <img
                src="/favicon copy.ico"
                alt="Loan Matrix logo"
                className="w-8 h-8 rounded-lg mr-2 object-cover"
              />
              <span className="text-xl font-bold text-foreground">Credit Guard</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Empowering financial institutions with AI-powered loan default prediction.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {footerNavigation.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className="text-muted-foreground hover:text-foreground text-sm flex items-center transition-colors"
                  >
                    <item.icon className="w-4 h-4 mr-2" aria-hidden="true" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={onAboutClick}
                  className="text-muted-foreground hover:text-foreground text-sm flex items-center transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                >
                  <Info className="w-4 h-4 mr-2" aria-hidden="true" />
                  About Us
                </button>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-muted-foreground hover:text-foreground text-sm flex items-center transition-colors"
                >
                  <Mail className="w-4 h-4 mr-2" aria-hidden="true" />
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/faq"
                  className="text-muted-foreground hover:text-foreground text-sm flex items-center transition-colors"
                >
                  <HelpCircle className="w-4 h-4 mr-2" aria-hidden="true" />
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Contact</h3>
            <div className="space-y-2 text-muted-foreground text-sm">
              <p className="flex items-center">
                <Mail className="w-4 h-4 mr-2" /> loanmatrix90@gmail.com
              </p>
              <p className="flex items-center">
                <Phone className="w-4 h-4 mr-2" /> +91 90999 51160
              </p>
              <p> Survey No. 30, Sidsar Road, Bhavnagar Gujarat(India),364060</p>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Credit Guard. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
