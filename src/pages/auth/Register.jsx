import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bus, Mail, Lock, User, ShieldCheck } from 'lucide-react';
import { Button, Input, Card } from '../../components/ui';
import useAppStore from '../../store/useAppStore';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { setUser } = useAppStore();
    const navigate = useNavigate();

    const handleRegister = (e) => {
        e.preventDefault();
        setIsLoading(true);
        setTimeout(() => {
            setUser({
                id: 'U1',
                name: name,
                email: email,
                role: 'user',
                avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + name
            });
            setIsLoading(false);
            navigate('/dashboard');
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-background flex items-center justify-center p-6 relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] bg-primary/20 rounded-full blur-[160px] animate-pulse" />
            
            <Card className="w-full max-w-md p-10 z-10 border-white/5 shadow-2xl">
                <div className="flex flex-col items-center mb-10">
                    <div className="bg-primary p-3 rounded-2xl text-white shadow-xl shadow-primary/30 mb-4 animate-bounce">
                        <Bus size={32} />
                    </div>
                    <h2 className="text-2xl font-black tracking-tight">Create Account</h2>
                    <p className="text-sm text-muted-foreground mt-1 text-center">Join 1,000+ commuters using Smart Move</p>
                </div>

                <form onSubmit={handleRegister} className="space-y-4">
                    <Input 
                        label="Full Name" 
                        placeholder="John Doe" 
                        icon={User}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                    <Input 
                        label="Email" 
                        placeholder="john@example.com" 
                        type="email" 
                        icon={Mail}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <Input 
                        label="Password" 
                        placeholder="••••••••" 
                        type="password" 
                        icon={Lock}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    
                    <div className="flex flex-col gap-4 pt-2">
                        <div className="flex items-center gap-2 p-3 rounded-xl bg-white/5 text-[10px] text-muted-foreground">
                            <ShieldCheck size={16} className="text-primary" />
                            By continuing, you agree to our <span className="text-white hover:underline cursor-pointer">Terms & Conditions</span>.
                        </div>

                        <Button 
                            className="w-full h-12 text-sm uppercase tracking-widest font-black" 
                            type="submit"
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <div className="flex items-center gap-2">
                                    <span className="w-4 h-4 rounded-full border-2 border-white/20 border-t-white animate-spin" />
                                    <span>Processing...</span>
                                </div>
                            ) : 'Join Now'}
                        </Button>
                    </div>
                </form>

                <p className="text-center mt-10 text-sm text-muted-foreground">
                    Already have an account? {' '}
                    <Link to="/login" className="text-primary font-bold hover:underline">Log in</Link>
                </p>
            </Card>
        </div>
    );
};

export default Register;
