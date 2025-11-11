import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useNavigate,Link } from "react-router-dom";
import { toast } from "react-toastify";
import { useState } from "react";
import { authService } from "@/services/authService";



export function Register() {
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async(e) => {
    e.preventDefault();
    try {
      if (password !== confirmPassword) {
        setErrors({ confirmPassword: "Passwords do not match" });
        return;
      }
      setIsSubmitting(true);
      const userData = { fullname, email, password };
      const response = await authService.register(userData);
      if (response?.data?.success) {
        toast.success(response.data.success + " Please log in.");
        navigate('/login');
        return;
      }
      toast.error(response?.data?.message);
      setErrors(response.data.errors);
    }catch(error){
      const res = error.response?.data;
      if (res) {
        toast.error(res.message || "Registration failed.");
        setErrors(res.errors || {});
      }else{
        toast.error("An unexpected error occurred. Please try again.");
      }
    }finally{
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-[calc(100vh-73px)] flex items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md p-8">
        <div className="mb-8 text-center">
          <h1 className="mb-2">Create Account</h1>
          <p className="text-muted-foreground">Join us today</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="fullname">Full Name</Label>
            <Input
              id="fullname"
              type="text"
              placeholder="John Doe"
              value={fullname}
              onChange={(e) => setFullname(e.target.value)}
            />
            {errors.fullname && errors.fullname.map((err, idx) => <p key={idx} className="text-red-500">{err}</p>)}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {errors.email && errors.email.map((err, idx) => <p key={idx} className="text-red-500">{err}</p>)}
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
            {errors.password && errors.password.map((err, idx) => <p key={idx} className="text-red-500">{err}</p>)}
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <Input
              id="confirmPassword"
              type="password"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
            {errors.confirmPassword && <p className="text-red-500">{errors.confirmPassword}</p>}
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Creating Account..." : "Create Account"}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-muted-foreground">
            Already have an account?{' '}
            <Link
              to="/login"
              className="underline hover:opacity-70 transition-opacity"
            >
              Sign in
            </Link>
          </p>
        </div>
      </Card>
    </div>
  );
}