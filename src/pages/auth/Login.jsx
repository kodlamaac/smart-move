import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bus, Mail, Lock, User, Globe, Code } from 'lucide-react';
import { Button, Input, Card } from '../../components/ui';
import useAppStore from '../../store/useAppStore';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { setUser } = useAppStore();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API delay
    setTimeout(() => {
      const isAdmin = email.includes('admin');
      setUser({
        id: 'U1',
        name: isAdmin ? 'Admin User' : 'John Doe',
        email: email,
        role: isAdmin ? 'admin' : 'user',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John'
      });
      setIsLoading(false);
      navigate(isAdmin ? '/admin/dashboard' : '/dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6 relative overflow-hidden bg-[radial-gradient(circle_at_50%_0%,rgba(147,51,234,0.1),transparent_50%)]">
      {/* Decorative Orbs */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-[120px] animate-pulse delay-700" />
      
      <Card className="w-full max-w-md p-10 z-10 border-white/5 shadow-2xl relative">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-primary p-3 rounded-2xl text-white shadow-xl shadow-primary/30 mb-4 animate-bounce">
            <Bus size={32} />
          </div>
          <h2 className="text-2xl font-black tracking-tight">Welcome Back</h2>
          <p className="text-sm text-muted-foreground mt-1">Sign in to book your next trip</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <Input 
            label="Email Address" 
            placeholder="name@email.com" 
            type="email" 
            icon={Mail}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="group-hover:ring-primary/10 transition-all duration-300"
          />
          <Input 
            label="Password" 
            placeholder="••••••••" 
            type="password" 
            icon={Lock}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="group-hover:ring-primary/10 transition-all duration-300"
          />
          
          <div className="flex items-center justify-between text-xs px-1">
            <label className="flex items-center gap-2 cursor-pointer text-muted-foreground hover:text-white transition-colors">
              <input type="checkbox" className="w-3.5 h-3.5 rounded border-white/10 bg-white/5 accent-primary" />
              <span>Remember me</span>
            </label>
            <a href="#" className="font-bold text-primary hover:underline">Forgot password?</a>
          </div>

          <Button 
            className="w-full h-12 text-sm uppercase tracking-widest font-black" 
            type="submit"
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full border-2 border-white/20 border-t-white animate-spin" />
                <span>Authenticating...</span>
              </div>
            ) : 'Sign In Now'}
          </Button>
        </form>

        <div className="mt-8 relative h-10 flex items-center justify-center">
            <div className="absolute inset-0 flex items-center py-5"><div className="w-full border-t border-white/10"></div></div>
            <div className="relative z-10 bg-card px-4 text-[10px] uppercase font-bold text-muted-foreground">Or Continue With</div>
        </div>

        <div className="flex gap-4 mt-2">
            <button className="flex-1 h-12 flex items-center justify-center gap-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-sm font-bold">
                <Globe size={18} /> Global
            </button>
            <button className="flex-1 h-12 flex items-center justify-center gap-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-sm font-bold">
                <Code size={18} /> Terminal
            </button>
        </div>

        <p className="text-center mt-10 text-sm text-muted-foreground">
          Don't have an account? {' '}
          <Link to="/register" className="text-primary font-bold hover:underline">Create account</Link>
        </p>

        <div className="mt-6 flex justify-center opacity-40">
           <span className="text-[10px] uppercase tracking-tighter">Tip: Use "admin@smartmove.com" to see admin panel</span>
        </div>
      </Card>
    </div>
  );
};

export default Login;
