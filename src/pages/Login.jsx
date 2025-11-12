import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { authService } from "@/services/authService";
import { toast } from "react-toastify";
import { useAuth } from "@/context/AuthContext";

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const { login: setAuth } = useAuth();

  const navigate = useNavigate();

  const handleSubmit = async(e) => {
    e.preventDefault();

    try {
        const response = await authService.login({ email, password})
        if (response?.data?.success) {
            const userData = {
                id: response.data.data.user.id,
                fullname: response.data.data.user.fullname,
                email: response.data.data.user.email,
                role: response.data.data.user.role,
            };
            setAuth(response.data.data.jwt, userData);
            toast.success("Login successful!");
            navigate('/');
            return;
        }
        toast.error(response?.data?.message || "Login failed.");
        setErrors(response.data.errors || {});
    }catch(error){
        const res = error.response?.data;
        if (res) {
            toast.error(res.message || "Login failed.");
            setErrors(res.errors || {});
        }
        else{
            toast.error("An unexpected error occurred. Please try again.");
        }
    }
  };

  return (
    <div className="min-h-[calc(100vh-73px)] flex items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md p-8">
        <div className="mb-8 text-center">
          <h1 className="mb-2">Welcome Back</h1>
          <p className="text-muted-foreground">Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            { errors.email && errors.email.map((err, idx) => <p key={idx} className="text-red-500">{err}</p>)}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <Button type="submit" className="w-full">
            Sign In
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-muted-foreground">
            Don't have an account?{' '}
            <button
              onClick={() => navigate('/register')}
              className="underline hover:opacity-70 transition-opacity"
            >
              Sign up
            </button>
          </p>
        </div>
      </Card>
    </div>
  );
}