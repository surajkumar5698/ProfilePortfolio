import React from "react";
import { Outlet } from "react-router-dom"; // ✅ Import Outlet
import { Code2, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navigationItems = [
    { name: "Home", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <div className="min-h-screen bg-slate-950">
      <style>{`
        :root {
          --primary-navy: #0F172A;
          --accent-cyan: #06B6D4;
          --bright-cyan: #22D3EE;
          --text-gray: #94A3B8;
        }
        
        html {
          scroll-behavior: smooth;
        }
        
        .gradient-text {
          background: linear-gradient(135deg, #22D3EE, #06B6D4);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .glass-effect {
          background: rgba(15, 23, 42, 0.8);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(34, 211, 238, 0.1);
        }
        
        .tech-glow {
          box-shadow: 0 0 20px rgba(34, 211, 238, 0.3);
        }
      `}</style>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-effect border-b border-cyan-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <Code2 className="w-8 h-8 text-cyan-400" />
              <span className="text-xl font-bold gradient-text">
                Suraj Kumar
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navigationItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-slate-300 hover:text-cyan-400 transition-colors duration-200 font-medium">
                  {item.name}
                </a>
              ))}
              <Button className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600">
                Download CV
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                {mobileMenuOpen ? (
                  <X className="w-6 h-6 text-white" />
                ) : (
                  <Menu className="w-6 h-6 text-white" />
                )}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden">
              <div className="px-2 pt-2 pb-3 space-y-1 bg-slate-900/50">
                {navigationItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="block px-3 py-2 text-slate-300 hover:text-cyan-400 transition-colors"
                    onClick={() => setMobileMenuOpen(false)}>
                    {item.name}
                  </a>
                ))}
                <div className="px-3 py-2">
                  <Button className="w-full bg-gradient-to-r from-cyan-500 to-blue-500">
                    Download CV
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-16">
        <Outlet /> {/* ✅ This is where your Portfolio page loads */}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-slate-400">
              © 2025 Suraj Kumar. Built with React & Tailwind CSS
            </p>
            <p className="text-sm text-slate-500 mt-2">
              Ready to contribute to your next project
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
