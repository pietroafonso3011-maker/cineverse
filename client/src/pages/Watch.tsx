import { useParams, useLocation } from "wouter";
import { X, Volume2, VolumeX, Settings } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useMobile } from "@/hooks/useMobile";

export default function Watch() {
  const params = useParams();
  const [, setLocation] = useLocation();
  const isMobile = useMobile();
  const movieId = params.id as string;
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const [showControls, setShowControls] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("pt-BR");
  const [selectedQuality, setSelectedQuality] = useState("auto");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [controlsTimeout, setControlsTimeout] = useState<NodeJS.Timeout | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const streamUrl = `https://vidsrc.to/embed/movie/${movieId}`;

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeout) clearTimeout(controlsTimeout);
    if (!isMobile) {
      const timeout = setTimeout(() => {
        setShowControls(false);
      }, 3000);
      setControlsTimeout(timeout);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (isFullscreen) {
          document.exitFullscreen().catch(() => {});
          setIsFullscreen(false);
        } else {
          setLocation(-1 as any);
        }
      }
      if (e.key === "m" || e.key === "M") setIsMuted(!isMuted);
      if (e.key === "f" || e.key === "F") toggleFullscreen();
      if (e.key === "s" || e.key === "S") setShowSettings(!showSettings);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [setLocation, isFullscreen, isMuted, showSettings]);

  const toggleFullscreen = async () => {
    try {
      if (!isFullscreen) {
        if (containerRef.current?.requestFullscreen) {
          await containerRef.current.requestFullscreen();
          setIsFullscreen(true);
        }
      } else {
        if (document.fullscreenElement) {
          await document.exitFullscreen();
          setIsFullscreen(false);
        }
      }
    } catch (error) {
      console.error("Erro ao alternar fullscreen:", error);
    }
  };

  useEffect(() => {
    return () => {
      if (controlsTimeout) clearTimeout(controlsTimeout);
    };
  }, [controlsTimeout]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 bg-black flex flex-col overflow-hidden"
      onMouseMove={handleMouseMove}
      onTouchMove={handleMouseMove}
    >
      <div
        className={`absolute top-0 left-0 right-0 z-20 flex items-center justify-between p-4 bg-gradient-to-b from-black/80 to-transparent transition-opacity duration-300 ${
          showControls ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <button
          onClick={() => setLocation(-1 as any)}
          className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 backdrop-blur hover:bg-white/20 transition"
          title="Voltar (ESC)"
        >
          <X size={24} className="text-white" />
        </button>
        <div className="text-white text-xs md:text-sm font-medium">
          {isMobile ? "Toque para controles" : "Pressione ESC para sair"}
        </div>
        <div className="w-10" />
      </div>

      <div className="flex-1 flex items-center justify-center relative w-full h-full">
        <iframe
          ref={iframeRef}
          src={streamUrl}
          width="100%"
          height="100%"
          frameBorder="0"
          allowFullScreen
          allow="fullscreen; accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          className="w-full h-full"
          title="Movie Player"
        />
      </div>

      <div
        className={`absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-black/90 to-transparent p-4 transition-opacity duration-300 ${
          showControls ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col gap-4">
          <div className="w-full h-1 bg-white/20 rounded-full hover:h-2 transition-all cursor-pointer">
            <div className="h-full w-1/3 bg-cineverse-purple rounded-full" />
          </div>

          <div className="flex items-center justify-between gap-2 md:gap-4 flex-wrap">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 backdrop-blur hover:bg-white/20 transition"
              >
                {isMuted ? (
                  <VolumeX size={20} className="text-white" />
                ) : (
                  <Volume2 size={20} className="text-white" />
                )}
              </button>
              {!isMobile && (
                <input
                  type="range"
                  min="0"
                  max="100"
                  defaultValue="100"
                  className="w-20 h-1 bg-white/20 rounded-full cursor-pointer accent-cineverse-purple"
                />
              )}
            </div>

            <div className="flex items-center gap-2 text-white text-xs md:text-sm">
              <span className="px-2 py-1 bg-white/10 rounded">
                {selectedQuality === "auto" ? "Auto" : selectedQuality}
              </span>
              <span className="px-2 py-1 bg-white/10 rounded">
                {selectedLanguage === "pt-BR" ? "PT-BR" : selectedLanguage}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowSettings(!showSettings)}
                className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 backdrop-blur hover:bg-white/20 transition relative"
              >
                <Settings size={20} className="text-white" />
              </button>

              <button
                onClick={toggleFullscreen}
                className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 backdrop-blur hover:bg-white/20 transition"
              >
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 8V4m0 0h4M4 4l5 5m11-5v4m0-4h-4m4 0l-5 5M4 20v-4m0 4h4m-4 0l5-5m11 5v-4m0 4h-4m4 0l-5-5"
                  />
                </svg>
              </button>
            </div>
          </div>

          {showSettings && (
            <div className="bg-black/80 backdrop-blur rounded-lg p-4 border border-white/10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-white text-sm font-semibold block mb-2">
                    Qualidade
                  </label>
                  <select
                    value={selectedQuality}
                    onChange={(e) => setSelectedQuality(e.target.value)}
                    className="w-full bg-white/10 text-white rounded px-3 py-2 border border-white/20"
                  >
                    <option value="auto">Automática</option>
                    <option value="1080p">1080p</option>
                    <option value="720p">720p</option>
                    <option value="480p">480p</option>
                  </select>
                </div>
                <div>
                  <label className="text-white text-sm font-semibold block mb-2">
                    Idioma/Legenda
                  </label>
                  <select
                    value={selectedLanguage}
                    onChange={(e) => setSelectedLanguage(e.target.value)}
                    className="w-full bg-white/10 text-white rounded px-3 py-2 border border-white/20"
                  >
                    <option value="pt-BR">Português (BR)</option>
                    <option value="en">Inglês</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
