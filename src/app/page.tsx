'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from '@/hooks/use-toast';
import { Download, Sparkles, Loader2, Play, ExternalLink, Star, Zap, Rocket, Shield } from 'lucide-react';

interface TikTokData {
  video_url: string;
  title: string;
  author: string;
  thumbnail: string;
}

interface StarField {
  id: number;
  x: number;
  y: number;
  size: number;
  brightness: number;
  twinkleSpeed: number;
}

interface NebulaCloud {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  opacity: number;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  color: string;
  opacity: number;
}

export default function Home() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TikTokData | null>(null);
  const [typedText, setTypedText] = useState('');
  const [stars, setStars] = useState<StarField[]>([]);
  const [nebulae, setNebulae] = useState<NebulaCloud[]>([]);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const fullText = 'Jay TikTok Downloader';

  // Typing effect with futuristic style
  useEffect(() => {
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setTypedText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
      }
    }, 100);

    return () => clearInterval(typingInterval);
  }, []);

  // Mouse tracking for interactive effects
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Generate enhanced Bimasakti galaxy field
  useEffect(() => {
    const generateGalaxy = () => {
      const newStars: StarField[] = [];
      const newNebulae: NebulaCloud[] = [];
      const newParticles: Particle[] = [];

      // Generate dense star field for Bimasakti
      for (let i = 0; i < 800; i++) {
        // Create spiral arm pattern for Bimasakti
        const angle = Math.random() * Math.PI * 12;
        const distance = Math.random() * 50 + 5;
        const spread = Math.random() * 25 - 12.5;
        
        const x = 50 + Math.cos(angle) * distance + spread;
        const y = 50 + Math.sin(angle) * distance * 0.3 + (Math.random() - 0.5) * 35;

        newStars.push({
          id: i,
          x: Math.max(0, Math.min(100, x)),
          y: Math.max(0, Math.min(100, y)),
          size: Math.random() * 3 + 0.5,
          brightness: Math.random() * 0.9 + 0.1,
          twinkleSpeed: Math.random() * 4 + 0.5,
        });
      }

      // Generate colorful nebula clouds
      const nebulaColors = [
        'rgba(147, 51, 234, 0.2)',   // Purple
        'rgba(59, 130, 246, 0.2)',    // Blue
        'rgba(236, 72, 153, 0.15)',   // Pink
        'rgba(34, 197, 94, 0.12)',    // Emerald
        'rgba(251, 146, 60, 0.12)',   // Orange
        'rgba(168, 85, 247, 0.18)',   // Violet
        'rgba(6, 182, 212, 0.15)',    // Cyan
      ];

      for (let i = 0; i < 12; i++) {
        newNebulae.push({
          id: i,
          x: Math.random() * 80 + 10,
          y: Math.random() * 80 + 10,
          size: Math.random() * 300 + 150,
          color: nebulaColors[Math.floor(Math.random() * nebulaColors.length)],
          opacity: Math.random() * 0.4 + 0.1,
        });
      }

      // Generate floating particles
      const particleColors = ['#8b5cf6', '#3b82f6', '#ec4899', '#22c55e', '#f59e0b'];
      for (let i = 0; i < 50; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 2 + 0.5,
          speedX: (Math.random() - 0.5) * 0.5,
          speedY: (Math.random() - 0.5) * 0.5,
          color: particleColors[Math.floor(Math.random() * particleColors.length)],
          opacity: Math.random() * 0.6 + 0.2,
        });
      }

      setStars(newStars);
      setNebulae(newNebulae);
      setParticles(newParticles);
    };

    generateGalaxy();
  }, []);

  // Animate particles
  useEffect(() => {
    const interval = setInterval(() => {
      setParticles(prev => prev.map(particle => ({
        ...particle,
        x: (particle.x + particle.speedX + 100) % 100,
        y: (particle.y + particle.speedY + 100) % 100,
      })));
    }, 50);

    return () => clearInterval(interval);
  }, []);

  const handleDownload = async () => {
    if (!url.trim()) {
      toast({
        title: "Error",
        description: "Please enter a TikTok URL",
        variant: "destructive",
      });
      return;
    }

    // Validate URL format
    const urlPattern = /^(https?:\/\/)?(www\.)?(tiktok\.com|vt\.tiktok\.com|vm\.tiktok\.com)\/.+/;
    if (!urlPattern.test(url.trim())) {
      toast({
        title: "Error",
        description: "Please enter a valid TikTok URL (e.g., https://vt.tiktok.com/ZSfTNHxYV/)",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      console.log('Sending request with URL:', url);
      const response = await fetch(`/api/download?url=${encodeURIComponent(url)}`);
      const data = await response.json();

      console.log('Frontend Response:', data);

      if (data.success) {
        setResult(data.data);
        toast({
          title: "Success!",
          description: `Video processed using ${data.api || 'API'}`,
        });
      } else {
        // Show detailed error information
        const errorMessage = data.error || "Failed to download video";
        const reasons = data.reasons || [];
        const suggestions = data.suggestions || [];
        
        toast({
          title: "Error",
          description: errorMessage,
          variant: "destructive",
        });
        
        // Log additional details for debugging
        if (reasons.length > 0) {
          console.log('Possible reasons:', reasons);
        }
        if (suggestions.length > 0) {
          console.log('Suggestions:', suggestions);
        }
      }
    } catch (error) {
      console.error('Frontend Error:', error);
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadVideo = () => {
    if (result?.video_url) {
      // Create download link that bypasses browser confirmation
      const link = document.createElement('a');
      link.href = result.video_url;
      link.download = `tiktok-${Date.now()}.mp4`;
      link.style.display = 'none';
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      
      // Add to DOM, click, and remove immediately
      document.body.appendChild(link);
      link.click();
      
      // Force download by creating a blob if needed
      fetch(result.video_url)
        .then(response => response.blob())
        .then(blob => {
          const blobUrl = URL.createObjectURL(blob);
          const blobLink = document.createElement('a');
          blobLink.href = blobUrl;
          blobLink.download = `tiktok-${Date.now()}.mp4`;
          blobLink.style.display = 'none';
          document.body.appendChild(blobLink);
          blobLink.click();
          document.body.removeChild(blobLink);
          URL.revokeObjectURL(blobUrl);
        })
        .catch(() => {
          // Fallback to direct link if blob fails
          document.body.removeChild(link);
        });
      
      // Show success toast
      toast({
        title: "Download Started!",
        description: "Video is being downloaded...",
      });
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-black">
      {/* Deep space background with multiple gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-purple-950/30 to-blue-950/30" />
      <div className="absolute inset-0 bg-gradient-to-tl from-black via-indigo-950/20 to-pink-950/20" />
      <div className="absolute inset-0 bg-gradient-to-tr from-black via-cyan-950/15 to-violet-950/15" />
      
      {/* Interactive mouse-following light */}
      <div 
        className="pointer-events-none fixed w-96 h-96 rounded-full opacity-20 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.4) 0%, transparent 70%)',
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
          transition: 'all 0.3s ease-out',
        }}
      />

      {/* Enhanced Bimasakti spiral arms */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-gradient-to-r from-purple-600/15 to-pink-600/15 rounded-full blur-3xl transform rotate-45 animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[700px] h-[700px] bg-gradient-to-r from-blue-600/15 to-cyan-600/15 rounded-full blur-3xl transform -rotate-12 animate-pulse" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-gradient-to-r from-violet-600/10 via-purple-600/10 to-indigo-600/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/3 right-1/3 w-[400px] h-[400px] bg-gradient-to-r from-pink-600/12 to-purple-600/12 rounded-full blur-3xl transform rotate-12 animate-pulse" />
      </div>

      {/* Enhanced nebula clouds */}
      {nebulae.map((nebula) => (
        <div
          key={nebula.id}
          className="absolute rounded-full blur-3xl animate-pulse"
          style={{
            left: `${nebula.x}%`,
            top: `${nebula.y}%`,
            width: `${nebula.size}px`,
            height: `${nebula.size}px`,
            background: nebula.color,
            opacity: nebula.opacity,
            animationDelay: `${Math.random() * 8}s`,
            animationDuration: `${10 + Math.random() * 6}s`,
          }}
        />
      ))}

      {/* Enhanced star field */}
      <div className="absolute inset-0">
        {stars.map((star) => (
          <div
            key={star.id}
            className="absolute rounded-full bg-white"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.brightness,
              boxShadow: `0 0 ${star.size * 3}px rgba(255, 255, 255, ${star.brightness})`,
              animation: `twinkle ${star.twinkleSpeed}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute rounded-full"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              backgroundColor: particle.color,
              opacity: particle.opacity,
              boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`,
            }}
          />
        ))}
      </div>

      {/* Enhanced shooting stars */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-1 h-1 bg-white rounded-full animate-shooting-star-1" />
        <div className="absolute w-1 h-1 bg-white rounded-full animate-shooting-star-2" />
        <div className="absolute w-1 h-1 bg-white rounded-full animate-shooting-star-3" />
        <div className="absolute w-1 h-1 bg-gradient-to-r from-transparent via-white to-transparent rounded-full animate-shooting-star-4" />
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4">
        {/* Enhanced title with futuristic effects */}
        <div className="text-center mb-12 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20 blur-3xl animate-pulse" />
          <h1 className="relative text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 tracking-tight">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-2xl animate-gradient">
              {typedText}
              <span className="animate-pulse text-white">|</span>
            </span>
          </h1>
          <p className="relative text-xl md:text-2xl text-blue-200 flex items-center justify-center gap-3 font-light">
            <Zap className="w-6 h-6 text-yellow-400 animate-pulse" />
            <span className="bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">
              Download TikTok videos without watermark
            </span>
            <Zap className="w-6 h-6 text-yellow-400 animate-pulse" />
          </p>
        </div>

        {/* Enhanced main card with futuristic design */}
        <Card className="relative w-full max-w-3xl bg-white/5 backdrop-blur-2xl border-white/10 shadow-2xl overflow-hidden group">
          {/* Animated border effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 via-blue-600/20 to-pink-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="absolute inset-0 border-2 border-transparent bg-gradient-to-r from-purple-600/50 via-blue-600/50 to-pink-600/50 bg-clip-border opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <CardHeader className="text-center relative z-10 pb-6">
            <CardTitle className="text-3xl text-white font-bold mb-2 flex items-center justify-center gap-3">
              <Rocket className="w-8 h-8 text-purple-400" />
              <span className="bg-gradient-to-r from-purple-300 to-blue-300 bg-clip-text text-transparent">
                Enter TikTok URL
              </span>
              <Rocket className="w-8 h-8 text-blue-400" />
            </CardTitle>
            <CardDescription className="text-blue-200 text-lg">
              Paste the TikTok video link below to download without watermark
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-8 relative z-10 px-8 pb-8">
            {/* Enhanced input section */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Input
                  type="url"
                  placeholder="Masukkan Url Tiktok"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="flex-1 h-14 bg-white/10 border-white/20 text-white placeholder-blue-200/70 focus:border-purple-400 focus:ring-purple-400 focus:ring-opacity-50 rounded-xl text-base px-4 backdrop-blur-sm transition-all duration-300 hover:bg-white/15"
                  onKeyPress={(e) => e.key === 'Enter' && handleDownload()}
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                />
                {isHovered && (
                  <div className="absolute -top-2 -right-2 w-4 h-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-pulse" />
                )}
              </div>
              <Button
                onClick={handleDownload}
                disabled={loading}
                className="h-14 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 hover:from-purple-700 hover:via-pink-700 hover:to-blue-700 text-white font-bold px-8 rounded-xl transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-105 transform text-lg relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-3 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Download className="w-5 h-5 mr-3" />
                    Download
                  </>
                )}
              </Button>
            </div>

            {/* Enhanced result section */}
            {result && (
              <div className="mt-8 p-8 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm relative overflow-hidden group">
                {/* Background glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 via-pink-600/10 to-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10 flex flex-col items-center space-y-6">
                  {/* Enhanced video thumbnail */}
                  <div className="relative group/video">
                    <img
                      src={result.thumbnail}
                      alt={result.title}
                      className="w-full max-w-md rounded-2xl shadow-2xl transform transition-all duration-300 group-hover/video:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent rounded-2xl flex items-center justify-center opacity-0 group-hover/video:opacity-100 transition-all duration-300">
                      <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center transform transition-all duration-300 group-hover/video:scale-110">
                        <Play className="w-10 h-10 text-white drop-shadow-lg" />
                      </div>
                    </div>
                  </div>

                  {/* Enhanced video info */}
                  <div className="text-center space-y-3">
                    <h3 className="text-2xl font-bold text-white bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">
                      {result.title}
                    </h3>
                    <p className="text-lg text-blue-200 flex items-center justify-center gap-2">
                      <Star className="w-5 h-5 text-yellow-400" />
                      by {result.author}
                      <Star className="w-5 h-5 text-yellow-400" />
                    </p>
                  </div>

                  {/* Enhanced download button */}
                  <Button
                    onClick={handleDownloadVideo}
                    className="w-full sm:w-auto h-14 bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 hover:from-green-600 hover:via-emerald-600 hover:to-teal-600 text-white font-bold px-10 rounded-xl transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-105 transform text-lg relative overflow-hidden group"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <Shield className="w-6 h-6 mr-3" />
                    Download Video (No Watermark)
                  </Button>

                  {/* Enhanced preview link */}
                  <a
                    href={result.video_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 text-blue-300 hover:text-blue-200 transition-all duration-300 hover:scale-105 text-lg"
                  >
                    <ExternalLink className="w-5 h-5" />
                    Preview video
                  </a>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Enhanced footer */}
        <div className="mt-16 text-center text-blue-200">
          <p className="flex items-center justify-center gap-3 text-lg mb-3">
            <Sparkles className="w-6 h-6 text-purple-400 animate-pulse" />
            <span className="bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent font-medium">
              Download TikTok videos in high quality without watermark
            </span>
            <Sparkles className="w-6 h-6 text-purple-400 animate-pulse" />
          </p>
          <p className="text-base opacity-75">
            Fast, free, and easy to use • Powered by Bimasakti Galaxy Technology
          </p>
        </div>
      </div>

      {/* Enhanced custom styles */}
      <style jsx>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.3); }
        }
        
        @keyframes shooting-star-1 {
          0% { transform: translateX(-100px) translateY(-100px) rotate(45deg); opacity: 1; }
          100% { transform: translateX(1200px) translateY(1200px) rotate(45deg); opacity: 0; }
        }
        
        @keyframes shooting-star-2 {
          0% { transform: translateX(200px) translateY(-200px) rotate(45deg); opacity: 1; }
          100% { transform: translateX(1400px) translateY(1000px) rotate(45deg); opacity: 0; }
        }
        
        @keyframes shooting-star-3 {
          0% { transform: translateX(-50px) translateY(50px) rotate(45deg); opacity: 1; }
          100% { transform: translateX(1000px) translateY(1100px) rotate(45deg); opacity: 0; }
        }
        
        @keyframes shooting-star-4 {
          0% { transform: translateX(100px) translateY(-150px) rotate(45deg); opacity: 1; width: 100px; }
          100% { transform: translateX(1100px) translateY(850px) rotate(45deg); opacity: 0; width: 100px; }
        }
        
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        .animate-shooting-star-1 {
          animation: shooting-star-1 3s linear infinite;
          animation-delay: 0s;
          width: 2px !important;
          height: 2px !important;
          box-shadow: 0 0 15px 3px rgba(255, 255, 255, 0.9);
        }
        
        .animate-shooting-star-2 {
          animation: shooting-star-2 4s linear infinite;
          animation-delay: 2s;
          width: 1px !important;
          height: 1px !important;
          box-shadow: 0 0 10px 2px rgba(255, 255, 255, 0.7);
        }
        
        .animate-shooting-star-3 {
          animation: shooting-star-3 3.5s linear infinite;
          animation-delay: 1s;
          width: 1.5px !important;
          height: 1.5px !important;
          box-shadow: 0 0 8px 1px rgba(255, 255, 255, 0.8);
        }
        
        .animate-shooting-star-4 {
          animation: shooting-star-4 5s linear infinite;
          animation-delay: 3s;
          height: 1px !important;
          box-shadow: 0 0 20px 2px rgba(255, 255, 255, 0.6);
        }
        
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 6s ease infinite;
        }
      `}</style>
    </div>
  );
}