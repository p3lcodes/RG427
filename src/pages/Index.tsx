import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import startupBg from '../../album/1.png';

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
    <div className="flex min-h-screen items-center justify-center bg-primary px-2 sm:px-4 md:px-8 lg:px-16">
      <div className={`text-center transition-all duration-700 ${showContent ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
        <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-primary-foreground/10 flex items-center justify-center animate-pulse">
          <img 
            src={startupBg} 
            alt="Dido Raso 2027 Campaign" 
            className="w-24 h-24 object-contain rounded-full"
          />
        </div>
        <h1 className="text-4xl font-extrabold leading-tight tracking-tight flex justify-center items-center" style={{fontFamily: 'sans-serif'}}>
          <span style={{color: '#111'}}>
            R
          </span>
          <span style={{color: '#16a34a'}}>
            4
          </span>
          <span style={{color: '#111'}}>
            G27
          </span>
        </h1>
        <div className="mt-2 text-lg text-primary-foreground" style={{fontFamily: 'cursive', fontWeight: 500}}>
          Dido Ali Rasso Governor Marsabit
        </div>
        <p className="text-primary-foreground/70 text-sm mt-1 leading-snug">Campaign Operations</p>
      </div>
    </div>
  );
};

export default Index;
