import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { UserRole } from '@/types';
import { cn } from '@/lib/utils';
import { Loader2, Check } from 'lucide-react';
import campaignLogo from '@/assets/campaign-logo.png';

const roles: { value: UserRole; label: string; description: string }[] = [
  { value: 'candidate', label: 'Candidate', description: 'Full access to all features' },
  { value: 'secretary', label: 'Secretary / PA', description: 'Manage events and tasks' },
  { value: 'field_officer', label: 'Field Officer', description: 'Ward coordination' },
  { value: 'volunteer', label: 'Volunteer', description: 'Attendance and feedback' },
];

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('candidate');
  const [error, setError] = useState('');
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    const success = await login(email, password, selectedRole);
    if (success) {
      navigate('/dashboard');
    } else {
      setError('Login failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden safe-top safe-bottom">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5 pointer-events-none" />
      
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none" style={{ backgroundImage: `url(${campaignLogo})`, backgroundSize: '150px', backgroundRepeat: 'repeat' }} />
      
      {/* Logo section */}
      <div className="mb-8 text-center animate-fade-in relative z-10">
        <div className="w-24 h-24 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center shadow-lg">
          <img 
            src={campaignLogo} 
            alt="Dido Raso 2027" 
            className="w-20 h-20"
          />
        </div>
        <h1 className="text-xl font-bold text-foreground leading-tight tracking-tight">Dido Raso</h1>
        <p className="text-muted-foreground text-sm mt-1 leading-snug">Campaign Operations</p>
      </div>

      {/* Login form */}
      <div className="w-full max-w-sm glass-card rounded-2xl p-6 animate-slide-up relative z-10">
        <h2 className="text-lg font-bold text-foreground mb-6 leading-tight tracking-tight">Sign in to continue</h2>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Role selection */}
          <div className="space-y-2.5">
            <Label className="text-sm font-semibold leading-tight">Select your role</Label>
            <div className="grid grid-cols-2 gap-2.5">
              {roles.map((role) => (
                <button
                  key={role.value}
                  type="button"
                  onClick={() => setSelectedRole(role.value)}
                  className={cn(
                    "p-3 rounded-xl border text-left transition-all duration-200 press-effect relative",
                    selectedRole === role.value
                      ? "border-primary bg-primary/5 ring-1 ring-primary/20"
                      : "border-border hover:border-primary/30 hover:bg-accent/50"
                  )}
                >
                  {selectedRole === role.value && (
                    <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                      <Check className="w-3 h-3 text-primary-foreground" />
                    </div>
                  )}
                  <p className={cn(
                    "font-semibold text-sm leading-tight",
                    selectedRole === role.value ? "text-primary" : "text-foreground"
                  )}>
                    {role.label}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1 leading-snug">{role.description}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="font-semibold">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="font-semibold">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-destructive/10 border border-destructive/20">
              <p className="text-sm text-destructive font-medium leading-tight">{error}</p>
            </div>
          )}

          <Button 
            type="submit" 
            className="w-full" 
            variant="premium"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Signing in...
              </>
            ) : (
              'Sign in'
            )}
          </Button>
        </form>

        <p className="text-xs text-muted-foreground text-center mt-5 py-2 px-3 bg-muted/50 rounded-lg leading-snug">
          Demo: Select any role and click sign in
        </p>
      </div>
    </div>
  );
}