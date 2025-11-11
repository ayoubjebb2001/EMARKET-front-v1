import { ShoppingBag, User, LogOut } from "lucide-react";
import { Button } from "./ui/button";
import { useNavigate } from "react-router-dom";

export default function Header({ isAuthenticated, onNavigate, onLogout }) {
    const navigate = useNavigate();
  return (
    <header className="border-b">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <button 
          onClick={() => onNavigate('products')}
          className="flex items-center gap-2 cursor-pointer"
        >
          <ShoppingBag className="h-6 w-6" />
          <span className="tracking-wide">MINIMAL</span>
        </button>
        
        <nav className="flex items-center gap-4">
          {isAuthenticated ? (
            <>
              <button 
                onClick={() => navigate('/products')}
                className="hover:opacity-70 transition-opacity"
              >
                Products
              </button>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={onLogout}
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => navigate('/login')}
              >
                <User className="h-4 w-4 mr-2" />
                Login
              </Button>
              <Button 
                size="sm"
                onClick={() => navigate('/register')}
              >
                Register
              </Button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}