import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { UserRole } from '@/types';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';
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
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: `url(${campaignLogo})`, backgroundSize: '200px', backgroundRepeat: 'repeat' }} />
      
      {/* Logo section */}
      <div className="mb-8 text-center animate-fade-in relative z-10">
        <img 
          src={campaignLogo} 
          alt="Dido Raso 2027" 
          className="w-24 h-24 mx-auto mb-4"
        />
        <h1 className="text-2xl font-bold text-foreground">Dido Raso</h1>
        <p className="text-muted-foreground text-sm mt-1">Campaign Operations</p>
      </div>

      {/* Login form */}
      <div className="w-full max-w-sm bg-card rounded-xl border border-border shadow-card p-6 animate-slide-up relative z-10">
        <h2 className="text-lg font-semibold text-foreground mb-6">Sign in to continue</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Role selection */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Select your role</Label>
            <div className="grid grid-cols-2 gap-2">
              {roles.map((role) => (
                <button
                  key={role.value}
                  type="button"
                  onClick={() => setSelectedRole(role.value)}
                  className={cn(
                    "p-3 rounded-lg border text-left transition-all",
                    selectedRole === role.value
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/30"
                  )}
                >
                  <p className={cn(
                    "font-medium text-sm",
                    selectedRole === role.value ? "text-primary" : "text-foreground"
                  )}>
                    {role.label}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">{role.description}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-11"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-11"
            />
          </div>

          {error && (
            <p className="text-sm text-destructive">{error}</p>
          )}

          <Button 
            type="submit" 
            className="w-full h-11" 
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

        <p className="text-xs text-muted-foreground text-center mt-4">
          Demo: Select any role and click sign in
        </p>
      </div>
    </div>
  );
}
