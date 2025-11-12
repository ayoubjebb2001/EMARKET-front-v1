import { ShoppingBag, User, LogOut } from "lucide-react";
import { Button } from "./ui/button";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const path = location.pathname;
  const { user, authenticated, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="border-b">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 cursor-pointer"
        >
          <ShoppingBag className="h-6 w-6" />
          <span className="tracking-wide">MINIMAL</span>
        </button>

        <nav className="flex items-center gap-4">
          {authenticated ? (
            <>
              <button
                onClick={() => navigate('/')}
                className="hover:opacity-70 transition-opacity"
              >
                Products
              </button>
              <button className="hover:opacity-70 transition-opacity"
                onClick={() => navigate('/profile')}
              >
                {user.fullname}
              </button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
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