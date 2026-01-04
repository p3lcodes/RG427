import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import campaignLogo from '@/assets/campaign-logo.png';

const Index = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Animate in after mount
    const timer = setTimeout(() => setShowContent(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      const redirectTimer = setTimeout(() => {
        if (isAuthenticated) {
          navigate('/dashboard');
        } else {
          navigate('/login');
        }
      }, 1500);
      return () => clearTimeout(redirectTimer);
    }
  }, [isAuthenticated, isLoading, navigate]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-primary">
      <div className={`text-center transition-all duration-700 ${showContent ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
        <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-primary-foreground/10 flex items-center justify-center animate-pulse">
          <img 
            src={campaignLogo} 
            alt="Dido Raso 2027 Campaign" 
            className="w-24 h-24 object-contain"
          />
        </div>
        <h1 className="text-2xl font-bold text-primary-foreground">Dido Raso</h1>
        <p className="text-primary-foreground/70 text-sm mt-1">Campaign Operations</p>
      </div>
    </div>
  );
};

export default Index;
