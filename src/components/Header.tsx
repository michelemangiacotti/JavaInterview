import React from "react";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";
import { Menu, User, Settings, LogOut } from "lucide-react";
import { useAuth } from "../hooks/useSupabase";

interface HeaderProps {
  username?: string;
  isLoggedIn?: boolean;
  onSettingsClick?: () => void;
  onLogoutClick?: () => void;
}

const Header = ({
  username = "Utente Ospite",
  isLoggedIn: propIsLoggedIn,
  onSettingsClick = () => {},
  onLogoutClick = () => {},
}: HeaderProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const { user, logout } = useAuth();
  const isLoggedIn = propIsLoggedIn !== undefined ? propIsLoggedIn : !!user;

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleLogout = async () => {
    await logout();
    onLogoutClick();
  };

  return (
    <header className="w-full bg-background border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo and Title */}
        <div className="flex items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-primary text-primary-foreground p-2 rounded-md">
              <code className="font-mono font-bold">J</code>
            </div>
            <h1 className="text-xl font-bold hidden sm:block">
              Simulatore Colloquio Java
            </h1>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link
            to="/"
            className="text-foreground hover:text-primary transition-colors"
          >
            Home
          </Link>
          <Link
            to="/practice"
            className="text-foreground hover:text-primary transition-colors"
          >
            Pratica
          </Link>
          <Link
            to="/progress"
            className="text-foreground hover:text-primary transition-colors"
          >
            Progressi
          </Link>
          <Link
            to="/resources"
            className="text-foreground hover:text-primary transition-colors"
          >
            Risorse
          </Link>
        </nav>

        {/* User Actions */}
        <div className="hidden md:flex items-center gap-4">
          {isLoggedIn ? (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                  <User size={16} className="text-muted-foreground" />
                </div>
                <span className="text-sm font-medium">
                  {user?.user_metadata?.nome || username}
                </span>
              </div>
              <Button variant="ghost" size="icon" onClick={onSettingsClick}>
                <Settings size={18} />
              </Button>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut size={16} className="mr-2" />
                Esci
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/interview">
                <Button variant="outline" size="sm">
                  Inizia Colloquio
                </Button>
              </Link>
              <Link to="/progress">
                <Button size="sm">Visualizza Progressi</Button>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          <Menu size={24} />
        </Button>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "md:hidden bg-background border-t border-border",
          isMobileMenuOpen ? "block" : "hidden",
        )}
      >
        <div className="container mx-auto px-4 py-3 flex flex-col space-y-4">
          <Link
            to="/"
            className="text-foreground hover:text-primary transition-colors py-2"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/practice"
            className="text-foreground hover:text-primary transition-colors py-2"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Pratica
          </Link>
          <Link
            to="/progress"
            className="text-foreground hover:text-primary transition-colors py-2"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Progressi
          </Link>
          <Link
            to="/resources"
            className="text-foreground hover:text-primary transition-colors py-2"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Risorse
          </Link>

          {/* Mobile User Actions */}
          <div className="pt-2 border-t border-border">
            {isLoggedIn ? (
              <div className="flex flex-col space-y-3">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                    <User size={16} className="text-muted-foreground" />
                  </div>
                  <span className="text-sm font-medium">
                    {user?.user_metadata?.nome || username}
                  </span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onSettingsClick}
                  className="justify-start"
                >
                  <Settings size={16} className="mr-2" />
                  Impostazioni
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleLogout}
                  className="justify-start"
                >
                  <LogOut size={16} className="mr-2" />
                  Esci
                </Button>
              </div>
            ) : (
              <div className="flex flex-col space-y-2">
                <Link to="/interview" className="w-full">
                  <Button variant="outline" size="sm" className="w-full">
                    Inizia Colloquio
                  </Button>
                </Link>
                <Link to="/progress" className="w-full">
                  <Button size="sm" className="w-full">
                    Visualizza Progressi
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
