import { useState, useEffect } from 'react';
import LoadingScreen from './components/LoadingScreen';
import LandingPage from './pages/LandingPage';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading - in a real app, this would wait for data/resources
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen">
      {isLoading ? (
        <LoadingScreen />
      ) : (
        <LandingPage onShowLoading={() => setIsLoading(true)} />
      )}
    </div>
  );
}

export default App;
