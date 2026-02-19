import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Zap, Layers } from 'lucide-react';

interface LandingPageProps {
  onShowLoading: () => void;
}

const LandingPage = ({ onShowLoading }: LandingPageProps) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[oklch(0.12_0.02_280)] via-[oklch(0.15_0.03_285)] to-[oklch(0.10_0.02_290)]">
      {/* Header */}
      <header className="border-b border-purple-500/20 backdrop-blur-sm bg-[oklch(0.12_0.02_280)]/80 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center shadow-lg shadow-purple-500/50">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-purple-100">
              Energy Ring
            </h1>
          </div>
          <Button 
            onClick={onShowLoading}
            className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white shadow-lg shadow-purple-500/30"
          >
            Show Loading
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="inline-block mb-6">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center shadow-2xl shadow-purple-500/50 animate-pulse">
                <Zap className="w-12 h-12 text-white" />
              </div>
              <div className="absolute inset-0 rounded-full bg-purple-500/30 blur-xl animate-pulse"></div>
            </div>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-purple-300 to-purple-200">
            Purple Energy Ring
          </h2>
          <p className="text-xl text-purple-300/80 max-w-2xl mx-auto mb-8">
            Experience a mesmerizing animated loading screen with pulsing energy rings, 
            rotating light streaks, and luminous wave effects powered by HTML5 Canvas.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button 
              size="lg"
              onClick={onShowLoading}
              className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white shadow-lg shadow-purple-500/30"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              View Animation
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-purple-500/50 text-purple-300 hover:bg-purple-500/10 hover:text-purple-200"
            >
              Learn More
            </Button>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <Card className="bg-[oklch(0.18_0.03_285)]/50 border-purple-500/30 backdrop-blur-sm hover:border-purple-500/50 transition-all">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-600 to-purple-700 flex items-center justify-center mb-4 shadow-lg shadow-purple-500/30">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <CardTitle className="text-purple-200">Pulsing Energy Ring</CardTitle>
              <CardDescription className="text-purple-400/70">
                Rhythmic expanding and contracting animation with layered gradients and radial blur effects
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-[oklch(0.18_0.03_285)]/50 border-purple-500/30 backdrop-blur-sm hover:border-purple-500/50 transition-all">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-600 to-purple-700 flex items-center justify-center mb-4 shadow-lg shadow-purple-500/30">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <CardTitle className="text-purple-200">Rotating Light Streaks</CardTitle>
              <CardDescription className="text-purple-400/70">
                Continuous lens flare-like rotation around the central axis for enhanced realism
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-[oklch(0.18_0.03_285)]/50 border-purple-500/30 backdrop-blur-sm hover:border-purple-500/50 transition-all">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-600 to-purple-700 flex items-center justify-center mb-4 shadow-lg shadow-purple-500/30">
                <Layers className="w-6 h-6 text-white" />
              </div>
              <CardTitle className="text-purple-200">Wave-like Glow Effects</CardTitle>
              <CardDescription className="text-purple-400/70">
                Dynamic wave patterns with fade-in and fade-out glow effects on a dark background
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Technical Details */}
        <Card className="bg-[oklch(0.18_0.03_285)]/50 border-purple-500/30 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-2xl text-purple-200">Technical Implementation</CardTitle>
            <CardDescription className="text-purple-400/70">
              Built with modern web technologies for smooth performance
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-purple-300 mb-3">Features</h3>
                <ul className="space-y-2 text-purple-400/80">
                  <li className="flex items-start gap-2">
                    <span className="text-purple-500 mt-1">•</span>
                    <span>HTML5 Canvas-based rendering for high performance</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-500 mt-1">•</span>
                    <span>Smooth 60fps animation with requestAnimationFrame</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-500 mt-1">•</span>
                    <span>Responsive design that scales across all devices</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-500 mt-1">•</span>
                    <span>Fallback "Loading…" text for unsupported browsers</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-purple-300 mb-3">Visual Effects</h3>
                <ul className="space-y-2 text-purple-400/80">
                  <li className="flex items-start gap-2">
                    <span className="text-purple-500 mt-1">•</span>
                    <span>Multiple layered rings for depth perception</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-500 mt-1">•</span>
                    <span>Radial gradients with purple neon glow</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-500 mt-1">•</span>
                    <span>Dynamic shadow and blur effects</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-500 mt-1">•</span>
                    <span>Synchronized pulsing and rotation animations</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Footer */}
      <footer className="border-t border-purple-500/20 mt-16 py-8 bg-[oklch(0.12_0.02_280)]/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 text-center">
          <p className="text-purple-400/70">
            © 2025. Built with love using{' '}
            <a 
              href="https://caffeine.ai" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-purple-400 hover:text-purple-300 underline underline-offset-4"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
